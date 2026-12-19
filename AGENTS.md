# AGENTS.md

像素风打字速度游戏（Type Runner）：单页 React 19 + TypeScript + Vite 8（Rolldown），
Bun 作为包管理器。无后端、无测试。

## 命令

```bash
bun install
bun run dev      # vite dev（脚本内部用 bunx vite dev）
bun run lint     # oxfmt --check + oxlint --type-aware --type-check
bun run fix      # oxlint --fix + oxfmt（写入）
bun run build    # 先 lint，再 vite build；提交前必须通过
```

- **没有测试框架**：不存在 test script 或测试文件。验证靠 `bun run lint`、`bun run build`
  和浏览器手测，不要凭空添加 vitest/jest。
- **没有独立 typecheck 脚本**：类型检查由 oxlint 的 `--type-aware --type-check`（tsgolint）
  承担，不要用 `bun_fmt` / `bun_check`（bun 内置）替代 oxfmt/oxlint。
- `lint` 脚本是 `concurrently ... bun:lint:*`，会自动执行所有 `lint:*` 脚本；新增检查项
  必须命名为 `lint:<name>` 才会被纳入。

## 结构

- `src/main.tsx` 懒加载 `src/App.tsx`；`App.tsx` 持有游戏状态（每轮 10 词、120 秒倒计时），
  输入/计时/词库/主题分别由 `src/hooks/` 下的 hook 驱动。
- 样式是手写 CSS：`src/styles/tokens.css`（设计 token、色板）、`src/styles/components.css`
  （组件原语与布局）、`src/index.css`（字体、精灵帧动画）。Tailwind v4 虽已接入，但除
  `@import 'tailwindcss'` 外基本不用——继续写像素 CSS，不要混入 utility class。
- 像素精灵都是内联 SVG 组件（`src/components/Pixel*.tsx`、`PixelIcon` 的 8×8 字符网格），
  整数倍缩放（`size={4}` → 图标 32px / 精灵 64px），必须保留
  `shape-rendering="crispEdges"`。
- `PixelKeyboard` 用全局 `keydown` + `KeyboardEvent.code` 映射键帽；碎裂/重组靠
  `key={strikes}` 强制重挂载配合 `steps()/step-end` 离散动画，不要改成 transition 或补间。

## 约定与陷阱

- 色板上限 32 色：日间 22 色定义在 `tokens.css`；夜间主题只通过 `.night` 重绑语义变量，
  **不新增色阶**。新颜色优先复用现有色阶。
- 动画只用离散帧，并让 `prefers-reduced-motion` 下停用循环动画。
- oxfmt 规则：无分号、单引号、80 列、自动排序 Tailwind 类；`vite.config.mts` 被格式化忽略。
- `@/*` 别名只在 tsconfig 中声明，`vite-tsconfig-paths` 虽已安装但**未注册**到
  `vite.config.mts`——源码一律用相对路径导入，不要用 `@/`。
- `@faker-js/faker` 位于 devDependencies，却被运行时源码 `src/hooks/userWords.ts` 引用，
  会打进生产包（当前最大 chunk，约 416 kB）。不要以为它只在开发期可用。
- 提交信息用中文 Conventional Commits（`feat:` / `fix:` / `style:` / `chore:` / `build:` /
  `refactor:`），与 `git log` 保持一致。
- 历史提交显示部署在 Vercel 且构建走 Bun：改依赖时必须同时提交 `bun.lock`（曾因缺少
  oxfmt 平台绑定导致 Vercel 构建失败）。
- 当前 `src/App.tsx` 存在一条 `consistent-return` lint warning（不阻塞构建）；改动时保持
  零新增 warning。
