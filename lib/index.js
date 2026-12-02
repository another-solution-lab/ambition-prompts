/**
 * DeepSeek Harness plugin for Ambition Prompts:
 * 1. Registers the bundled `ambition` skill on `ctx.skills` (when mounted).
 * 2. Registers the `/ambition` slash command on `ctx.commands` (when mounted),
 *    injecting the Ambition Upgrader instructions + user input + attachments
 *    as a user turn via `agent.followup()`.
 *
 * Zero runtime npm dependencies; single source of truth is `skills/ambition/SKILL.md`.
 *
 * @module dsh-plugin-ambition
 */

import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const PROVIDER_NAME = 'dsh-plugin-ambition'
const SKILL_NAME = 'ambition'
const COMMAND_NAME = 'ambition'
const FALLBACK_COMMAND_NAME = 'ambition-prompt'
const COMMAND_DEFINITION_ID = 'dsh-plugin-ambition/ambition'
const BUNDLED_SKILL_RANK = 600

const SKILL_FILE_URL = new URL('../skills/ambition/SKILL.md', import.meta.url)
const RESOURCE_BASE = Object.freeze({
  kind: 'directory',
  path: fileURLToPath(new URL('../skills/ambition/', import.meta.url)),
})
const INVOCATION = Object.freeze({ modelInvocable: true, userInvocable: true })

const FALLBACK_DESCRIPTION =
  '将保守或模糊的原始需求升维为高水位、/goal 就绪的 AI Agent 任务书（高度×深度×广度×外部盲测裁判×防作弊护栏×长跑自动驾驶）。输入 /ambition 即可调用。'

/** Cordis plugin identity. */
export const name = 'ambition'

/** Deep-freeze a plain value so constructed messages match dsh-llm's immutable contract. */
function deepFreeze(value) {
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) {
    return value
  }
  for (const key of Object.keys(value)) {
    deepFreeze(value[key])
  }
  return Object.freeze(value)
}

/** Parse YAML frontmatter `name`/`description` and markdown body from SKILL.md. */
export function parseSkillMarkdown(raw) {
  const text = String(raw || '').replace(/^\uFEFF/, '')
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(text)
  if (!match) {
    return {
      name: SKILL_NAME,
      description: FALLBACK_DESCRIPTION,
      content: text.trim(),
    }
  }
  const frontmatter = match[1]
  const body = text.slice(match[0].length).trim()
  const nameMatch = /^name:\s*(.+)$/mu.exec(frontmatter)
  const descMatch = /^description:\s*(.+)$/mu.exec(frontmatter)
  const unquote = s => s.trim().replace(/^(['"])([\s\S]*)\1$/, '$2')
  return {
    name: nameMatch ? unquote(nameMatch[1]) : SKILL_NAME,
    description: descMatch ? unquote(descMatch[1]) : FALLBACK_DESCRIPTION,
    content: body,
  }
}

/** Load and parse `skills/ambition/SKILL.md`. */
export async function loadAmbitionSkill(signal) {
  const raw = await readFile(SKILL_FILE_URL, { encoding: 'utf8', signal })
  return parseSkillMarkdown(raw)
}

/** Render the model-facing `<skill name="ambition">` invocation prompt. */
export function renderAmbitionInvocation(skillContent, rawInput) {
  const trimmed = String(rawInput ?? '').trim()
  const trailing = trimmed.length > 0
    ? `用户的原始需求与背景：\n${trimmed}`
    : '用户已直接输入 /ambition 激活野心升维模式。若当前对话前文已给出具体任务，请立即对该任务执行六维升维并产出 /goal 就绪任务书；若暂无任务上下文，请用 1 句精炼提问邀请用户输入原始需求、环境上下文与痛点。'
  return `<skill name="${SKILL_NAME}">\n${skillContent}\n</skill>\n\n${trailing}`
}

/** Build an immutable UserMessage matching `@deepseek-ai/dsh-llm`'s schema. */
export function buildUserMessage(text, attachments = []) {
  const blocks = [...attachments, { type: 'text', text }]
  return deepFreeze({
    id: randomUUID(),
    role: 'user',
    content: blocks,
    source: { kind: 'user' },
  })
}

/** Register a command without crashing startup if another plugin already owns the name. */
export function registerCommandSafe(commands, definition, fallbackName, warn = console.warn) {
  const isDuplicate = (error, cmdName) =>
    String(error?.message || error).startsWith(`command "${cmdName}" is already registered`)
  try {
    commands.register(definition)
    return { registered: definition.name, state: 'registered' }
  } catch (error) {
    if (!isDuplicate(error, definition.name)) throw error
    warn(`[dsh-plugin-ambition] /${definition.name} is already registered; trying /${fallbackName}`)
  }
  try {
    commands.register({ ...definition, name: fallbackName })
    return { registered: fallbackName, state: 'fallback' }
  } catch (error) {
    if (!isDuplicate(error, fallbackName)) throw error
    warn(`[dsh-plugin-ambition] /${fallbackName} is also occupied; command skipped`)
    return { registered: null, state: 'conflict' }
  }
}

/** Register the bundled `ambition` skill provider on `ctx.skills`. */
function mountSkillProvider(subCtx) {
  const provider = {
    name: PROVIDER_NAME,
    async list(options) {
      const parsed = await loadAmbitionSkill(options?.signal)
      return [
        {
          name: parsed.name,
          description: parsed.description,
          invocation: INVOCATION,
          provider: PROVIDER_NAME,
          source: 'bundled',
          resourceBase: RESOURCE_BASE,
          rank: BUNDLED_SKILL_RANK,
          locator: SKILL_FILE_URL,
        },
      ]
    },
    async get(_candidate, options) {
      const parsed = await loadAmbitionSkill(options?.signal)
      return {
        name: parsed.name,
        description: parsed.description,
        invocation: INVOCATION,
        provider: PROVIDER_NAME,
        source: 'bundled',
        resourceBase: RESOURCE_BASE,
        content: parsed.content,
      }
    },
  }
  subCtx.skills.registerProvider(() => provider)
}

/** Register the `/ambition` slash command on `ctx.commands`. */
function mountSlashCommand(subCtx) {
  const warn = message => {
    if (subCtx.logger && typeof subCtx.logger.warn === 'function') {
      subCtx.logger.warn(message)
    } else {
      console.warn(message)
    }
  }
  const definition = {
    definitionId: COMMAND_DEFINITION_ID,
    name: COMMAND_NAME,
    description: '将保守需求升维为高水位 /goal 任务书（高度×深度×广度×盲测裁判×防作弊）',
    input: {
      hint: '<原始需求或背景，留空则升维当前会话任务>',
      attachments: true,
    },
    async handler(invocation) {
      const parsed = await loadAmbitionSkill(invocation.signal)
      const prompt = renderAmbitionInvocation(parsed.content, invocation.rawInput)
      const attachments = Array.isArray(invocation.attachments) ? invocation.attachments : []
      const message = buildUserMessage(prompt, attachments)
      if (invocation.agent && typeof invocation.agent.followup === 'function') {
        invocation.agent.followup(message)
      } else if (invocation.agent && typeof invocation.agent.send === 'function') {
        invocation.agent.send(message, 'followup', true)
      } else {
        return {
          kind: 'error',
          text: 'Ambition command could not submit prompt: active agent does not support followup().',
        }
      }
      const preview = String(invocation.rawInput ?? '').trim()
      return {
        kind: 'success',
        text: preview
          ? 'Ambition 升维模式已启动，正在按六维框架重构高水位 /goal 任务书…'
          : 'Ambition 升维模式已激活。',
      }
    },
  }
  registerCommandSafe(subCtx.commands, definition, FALLBACK_COMMAND_NAME, warn)
}

/**
 * Cordis plugin entry point.
 * Independently attaches to `skills` and `commands` so deployments with only one
 * of those services still mount cleanly.
 */
export function apply(ctx) {
  if (typeof ctx.inject === 'function') {
    ctx.inject(['skills'], mountSkillProvider)
    ctx.inject(['commands'], mountSlashCommand)
    return
  }
  if (ctx.skills) mountSkillProvider(ctx)
  if (ctx.commands) mountSlashCommand(ctx)
}

export default { name, apply }
