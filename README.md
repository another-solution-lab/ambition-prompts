<p align="center">
  <img src="assets/logo.svg" alt="Ambition Logo" width="88" height="88" />
</p>

<h1 align="center">Ambition Prompts · 野心提示词</h1>

<p align="center">
  <strong>输入 <code>/ambition</code>，把平庸保守的需求一键升维为高水位、<code>/goal</code> 就绪的 AI Agent 任务书。</strong>
</p>

<p align="center">
  原生支持 <strong>DeepSeek Harness (<code>dsh</code>) 插件 &amp; Skill</strong> · <strong>Antigravity 插件 &amp; Skill</strong> · <strong>Claude Code / 通用 Agent Skills</strong>
</p>

---

> **不是提示词技巧不够花哨，而是人在提需求的那一秒，先替 AI 把天花板设低了。**
>
> 灵感源自 Claude Code 桌面版负责人 Felix Rieseberg 的方法论 [*How to be more ambitious: a tutorial for humans with models*](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)，并补齐了 Agent 无人值守长跑最关键的**外部盲测裁判**、**防作弊护栏（Anti-Reward-Hacking）**与 **`/goal` 自动驾驶止损机制**。

---

## 一键安装与使用（直接输入 `/ambition`）

### 1. DeepSeek Harness（`dsh` 插件 + 内置 Skill + 自定义 Logo）

**方式 A：作为原生插件导入（推荐，一步获得 `/ambition` 斜杠命令 + `ambition` Skill + 侧边栏 Logo）**

- **Web / Desktop UI 导入**：打开左侧边栏 **Plugins（插件）→ Install（安装）**，输入：
  ```text
  github:hjr1391/ambition-prompts#main
  ```
- **命令行导入**：
  ```bash
  # Web profile
  dsh plugin --profile web add "github:hjr1391/ambition-prompts#main"

  # Desktop profile
  dsh plugin --profile desktop add "github:hjr1391/ambition-prompts#main"
  ```

安装启用后，直接在对话框输入：
```text
/ambition 帮我优化这个边缘盒子的文搜图准确率，目前小目标老漏检
```
（支持同时附带截图或文件；也支持通过 `ambition` 技能或 `/skill:ambition` 唤起。）

**方式 B：仅导入为轻量 Skill**
```bash
git clone https://github.com/hjr1391/ambition-prompts.git /tmp/ambition-prompts
mkdir -p ~/.dsh/skills && cp -R /tmp/ambition-prompts/skills/ambition ~/.dsh/skills/ambition
```

---

### 2. Antigravity（原生插件 + Logo + `/ambition` Skill）

将仓库作为插件安装到 `~/.gemini/config/plugins/ambition/`：

```bash
git clone https://github.com/hjr1391/ambition-prompts.git ~/.gemini/config/plugins/ambition
```

无需重启，下一轮对话即可在 Customizations 页面看到带自定义 Logo 的 **Ambition** 插件，输入 `/ambition <你的需求>` 直接生效。

---

### 3. Claude Code / Codex / OpenCode / 其他支持 Agent Skills 的工具

- **作为 Skill**：将 `skills/ambition/` 复制到 `~/.agents/skills/ambition/` 或项目 `.agents/skills/ambition/`。
- **作为 Claude Code 插件 / 命令**：仓库已包含 `.claude-plugin/plugin.json`、`commands/ambition.md` 与 `skills/ambition/SKILL.md`，直接安装即可使用 `/ambition`。
- **纯手工复制（任意网页聊天框）**：打开 [meta-prompt-ambition-upgrader.md](meta-prompt-ambition-upgrader.md) 复制模板，末尾贴上原始需求发送即可。

---

## 核心框架：六维升维

| 维度 | 核心动作 | 解决的痛点 |
|---|---|---|
| **高度（Height）** | 名词转动词，从“做交付物”跃迁到“达成业务结果 / 重构机制” | 防止 AI 只做填表执行手，交付后还得拉人开会消化 |
| **深度（Depth）** | 追问顶尖专家会看哪些**原始材料**、用什么**真实工具**、靠什么**外部裁判** | 打破“请扮演 XX 专家”的换壳话术幻觉，先查根因再动手 |
| **广度（Breadth）** | 移植相邻领域成熟工程方法（搜索 / 控制 / 审计 / 量化等） | 跳出单一学科天花板，同时严禁尴尬的角色扮演 |
| **激进靶心（Target）** | 设定“看似不合理”的高水位指标并拒绝保守退缩 | 逼出架构级解法，防止模型在局部最优提前交差 |
| **双边护栏（Guardrails）** | 强制外部盲测基准 + 不可突破的底线不变量 + 消融回滚 | 杜绝无验真幻觉与刷单边指标作弊（如降精度换速度） |
| **自动驾驶（`/goal` Ready）** | `PROGRESS.md` 断点续跑 + 三道止损退出线 + `≤3600` 字符零交互卡点 | 防止长跑模式上下文压缩失忆、触顶死循环空烧额度 |

---

## 什么时候开启「野心模式」？

| 场景特征 | 推荐策略 | 说明 |
|---|---|---|
| 高频、确定性、已有成熟 SOP 的日常任务 | **拼速度** | 追求稳定省 Token，直接执行，不必升维 |
| 做完之后还得拉人开会消化的任务 | **拉高度** | 把交付物（名词）改成最终决策或闭环机制（动词） |
| 怎么调参/改提示词都上不去的效果卡点 | **挖深度** | 强制先建外部评测集，查原始中间数据定位真凶 |
| 单一学科或传统做法已触顶的复杂难题 | **拓广度** | 移植相邻领域成熟工程方法做降维打击 |

> **黄金红线**：只要给 AI 设定「激进目标」，就必须同步锁死**外部自动验真裁判**、**防作弊护栏**与**止损退出线**；没有裁判会放大幻觉，没有止损会烧爆额度。

---

## 目录结构

```text
.
├── icon.svg                          # DeepSeek Harness 插件小图标（自包含几何 SVG）
├── assets/logo.svg                   # Antigravity 插件与 README 高清 Logo（128×128 SVG）
├── package.json                      # DeepSeek Harness Bundle 清单（dsh.bundle.patch + icon）
├── cordis.patch.yml                  # DeepSeek Harness Cordis 插件挂载配置
├── lib/index.js                      # DSH 零依赖插件入口（注册 /ambition 命令 + ambition 技能）
├── locale/{en,zh}.json               # DSH 插件管理页双语展示元信息
├── docs/DETAIL{.zh,}.md              # DSH 插件详情页双语说明
├── plugin.json                       # Antigravity 原生插件清单
├── .claude-plugin/plugin.json        # Claude Code 插件清单
├── commands/ambition.md              # 通用 Markdown /ambition 斜杠命令
├── skills/ambition/SKILL.md          # 统一标准 Agent Skill（单一事实源）
├── meta-prompt-ambition-upgrader.md  # 独立可复制版通用元提示词
├── test/plugin.test.mjs              # 插件/清单/SVG/Cordis 单元测试（npm test）
└── LICENSE                           # MIT License
```

---

## 开发与自测

```bash
npm test
```

## License

[MIT](LICENSE)
