<p align="center">
  <img src="assets/logo.svg" alt="Ambition Prompts Logo" width="84" height="84" />
</p>

<p align="center">
  <code>ANOTHER SOLUTION LAB // LAB-01 · BY GARY</code>
</p>

<h1 align="center">Ambition Prompts · 野心提示词</h1>

<p align="center">
  <strong>让需求更有野心，释放 AI 最大潜能。</strong><br />
  <sub>Make your prompts more ambitious. Unlock AI's full potential.</sub>
</p>

<p align="center">
  输入 <code>/ambition</code>，把一句话想法升级为高标准、可直接交付 AI 自主跑完的行动任务书。<br />
  原生支持 <strong>DeepSeek Harness (<code>dsh</code>) 插件 &amp; Skill</strong> · <strong>Antigravity 插件 &amp; Skill</strong> · <strong>Claude Code / 通用 Agent Skills</strong>
</p>

---

> **不做概念玩具 · 把人还给灵感。**
>
> 很多时候不是 AI 做不到，而是我们提需求的那一秒，先替 AI 设了天花板。灵感源自 Claude Code 桌面版负责人 Felix Rieseberg 的 [*How to be more ambitious: a tutorial for humans with models*](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)；本工具外壳极简易用，内核完整保留**外部盲测裁判**、**防作弊护栏（Anti-Reward-Hacking）**与 **`/goal` 长跑自动驾驶机制**。

---

## 一键安装与使用（直接输入 `/ambition`）

### 1. DeepSeek Harness（`dsh` 插件 + 内置 Skill + 蓝章 Logo）

**方式 A：作为原生插件导入（推荐，一步获得 `/ambition` 斜杠命令 + `ambition` Skill + 侧边栏 Logo）**

- **Web / Desktop UI 导入**：打开左侧边栏 **Plugins（插件）→ Install（安装）**，输入：
  ```text
  github:another-solution-lab/ambition-prompts#main
  ```
- **命令行导入**：
  ```bash
  # Web profile
  dsh plugin --profile web add "github:another-solution-lab/ambition-prompts#main"

  # Desktop profile
  dsh plugin --profile desktop add "github:another-solution-lab/ambition-prompts#main"
  ```

安装启用后，直接在对话框输入：
```text
/ambition 帮我优化这个系统的检索准确率，目前小目标老漏检
```
（支持同时附带截图或文件；也支持通过 `ambition` 技能或 `/skill:ambition` 唤起。）

**方式 B：仅导入为轻量 Skill**
```bash
git clone https://github.com/another-solution-lab/ambition-prompts.git /tmp/ambition-prompts
mkdir -p ~/.dsh/skills && cp -R /tmp/ambition-prompts/skills/ambition ~/.dsh/skills/ambition
```

---

### 2. Antigravity（原生插件 + Logo + `/ambition` Skill）

将仓库作为插件安装到 `~/.gemini/config/plugins/ambition/`：

```bash
git clone https://github.com/another-solution-lab/ambition-prompts.git ~/.gemini/config/plugins/ambition
```

无需重启，下一轮对话即可在 Customizations 页面看到带克莱因蓝章 Logo 的 **Ambition** 插件，输入 `/ambition <你的想法或需求>` 直接生效。

---

### 3. Claude Code / Codex / OpenCode / 其他支持 Agent Skills 的工具

- **作为 Skill**：将 `skills/ambition/` 复制到 `~/.agents/skills/ambition/` 或项目 `.agents/skills/ambition/`。
- **作为 Claude Code 插件 / 命令**：仓库已包含 `.claude-plugin/plugin.json`、`commands/ambition.md` 与 `skills/ambition/SKILL.md`，直接安装即可使用 `/ambition`。
- **纯手工复制（任意网页聊天框）**：打开 [meta-prompt-ambition-upgrader.md](meta-prompt-ambition-upgrader.md) 复制模板，末尾贴上你的原始需求发送即可。

---

## 核心机制：外简内硬的六维升维引擎

你只需丢进一句普通需求，`/ambition` 会在底层自动完成 6 步升维，产出可直接粘进 `/goal` 自主跑到底的任务书：

| 维度 | 核心动作 | 解决什么瓶颈 |
| :--- | :--- | :--- |
| **高度（Height）** | 名词转动词，从“做交付物”跃迁到“达成业务结果 / 重构机制” | 让 AI 从填表执行手升级为机制设计者，交付即能拍板 |
| **深度（Depth）** | 追问顶尖专家会看哪些**原始材料**、用什么**真实工具**、靠什么**外部裁判** | 告别“请扮演 XX 专家”的换壳话术，直奔底层真因 |
| **广度（Breadth）** | 移植相邻领域成熟工程方法（搜索 / 控制 / 审计 / 量化等） | 跳出单一学科惯性，同时严禁尴尬的角色扮演 |
| **激进靶心（Target）** | 设定足够有挑战的高水位指标，拒绝模型过早妥协 | 逼出架构级突破，不再停留在局部小修小补 |
| **双边护栏（Guardrails）** | 强制外部盲测基准 + 不可突破的底线不变量 + 消融回滚 | 杜绝无验真幻觉与刷单边指标作弊（如降精度换速度） |
| **自动驾驶（`/goal` Ready）** | `PROGRESS.md` 断点续跑 + 三道止损退出线 + `≤3600` 字符零交互卡点 | 无人值守长跑不失忆、触及物理极限不死循环烧额度 |

---

## 什么时候开启「野心模式」？

| 场景特征 | 推荐策略 | 说明 |
| :--- | :--- | :--- |
| 高频、确定性、已有成熟 SOP 的日常任务 | **拼速度** | 追求稳定省 Token，直接执行，不必升维 |
| 做完之后还得拉人开会消化的任务 | **拉高度** | 把交付物（名词）改成最终决策或闭环机制（动词） |
| 怎么调参/改提示词都上不去的效果卡点 | **挖深度** | 强制先建外部评测集，查原始中间数据定位真凶 |
| 单一学科或传统做法已触顶的复杂难题 | **拓广度** | 移植相邻领域成熟工程方法做跨界突破 |

> **黄金红线**：只要给 AI 设定「高野心目标」，就必须同步锁死**外部自动验真裁判**、**防作弊护栏**与**止损退出线**；没有裁判会放大幻觉，没有止损会烧爆额度。

---

## 目录结构

```text
.
├── icon.svg                          # DeepSeek Harness 蓝章小图标（#002FA7 / #FAFAF8 / #67E8F9）
├── assets/logo.svg                   # Antigravity 插件与 README 高清蓝章 Logo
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
├── test/plugin.test.mjs              # 插件/清单/蓝章 SVG/Cordis 单元测试（npm test）
└── LICENSE                           # MIT License
```

---

## 开发与自测

```bash
npm test
```

## 许可证与归属（License & Attribution）

MIT License © 2026 [Gary Huang (@hjr1391)](https://github.com/hjr1391) · 本仓库与个人镜像 [hjr1391/ambition-prompts](https://github.com/hjr1391/ambition-prompts) 实时双推同步。

---

<p align="center">
  <sub><strong>世界不只有一种解法 · Beyond Default. Turn Sparks into Runnable Solutions.</strong></sub><br />
  <sub>An open engineering lab backed by <strong>另一种解 (Another Solution)</strong> · Code IP belongs to respective creators.</sub>
</p>
