# KCINE 组件样式规范

> 本文档定义 KCINE 通用 UI 组件的视觉与结构规范；视觉 Token 的取值范围见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)，书写约束见 [CSS_STYLE_GUIDE.md](./CSS_STYLE_GUIDE.md)。
> 间距映射遵循就近归档、同距取大档原则（如 12px → `md 16px`）。

---

## 1. 按钮（Button） — [Button.tsx](../components/ui/Button.tsx)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 内边距（移动） | `px-4 py-2.5`（水平 `md 16px` / 垂直 `sm 10px`） | |
| 内边距（≥md） | `md:px-6 md:py-3`（水平 `lg 24px` / 垂直 `md 12px`） | |
| 紧凑尺寸 | `size="sm"` → `px-4 py-2 text-sm` | 状态卡片、错误页等内联操作，高度仍受 `min-h-touch` 约束 |
| 最小高度 | `min-h-touch`（44px 触控标准，固定尺寸例外） | |
| 字号 | 移动 `text-sm` / 桌面 `text-md`，`font-semibold` | |
| 圆角 | `rounded-control`（12px） | 按钮、输入框、选项卡统一控件圆角 |
| primary 背景 | `bg-primary` | |
| primary 文字色 | `text-white` | |
| primary 边框 | 无（`border-none`） | |
| primary 阴影 | 基于 `shadow-color` 的柔和投影（由 Token 派生） | |
| 悬停 | 亮度 +10%（感知为 `primary-hover`），阴影增强 | |
| 按下 | `scale(0.98)` + 亮度 95% | |
| 禁用 | `opacity 0.5` + `cursor-not-allowed`，背景不变 | |
| secondary | 背景 `--glass-bg` + blur、边框 `border-border`、文字 `text-text` | 玻璃按钮 |
| ghost | 背景透明，悬停背景 `border-border` | 弱操作 |

---

## 2. 卡片（Card） — [Card.tsx](../components/ui/Card.tsx)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 内边距 | `p-4 md:p-6`（移动 `md 16px` / 桌面 `lg 24px`） | |
| 圆角 | `rounded-container`（20px） | |
| 边框 | 1px `border-border` | |
| 阴影 | 默认无；悬停 `translate-y(-2px)` + `0 8px 24px var(--shadow-color)` | 层次靠 hover，不靠常驻阴影 |
| 背景 | 玻璃模式 `--glass-bg` + blur(16px)；实底模式 `bg-bg` 90% | 可点击卡片渲染为 `<button>` |

---

## 3. 弹窗（Modal） — [AddSourceModal.tsx](../components/settings/AddSourceModal.tsx)、[ConfirmDialog.tsx](../components/ui/ConfirmDialog.tsx)、[ModalBackdrop.tsx](../components/ui/ModalBackdrop.tsx)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 宽度 | 视口 90%，`max-width 448px`（`w-[90%] max-w-md`） | 弹窗属固定最大宽度组件，允许 |
| 内边距 | `p-6`（`lg 24px`） | |
| 圆角 | `rounded-container`（20px） | |
| 遮罩颜色 | `rgba(0,0,0,0.3)` + blur（`bg-veil-light backdrop-blur-md`） | |
| 阴影 | `shadow-overlay` | |
| 标题 | `text-xl`（20px）semibold，下边距 `mb-4`（`md 16px`） | |
| 层级 | 遮罩 `z-backdrop`，内容 `z-modal` | |
| 动画 | fade-in / slide-up，300ms | |
| 操作区按钮间距 | `gap-4`（`md 16px`） | |

---

## 4. 表格（Table）

> 当前项目暂无表格组件，以下为基于 Token 的建议规范，新建表格时遵循。

| 属性 | 规范值 |
|------|--------|
| 表头背景 | `color-mix(in srgb, var(--text-color) 4%, transparent)`，文字 `text-sm` semibold + `text-text-secondary` |
| 行高 | 最小 44px（对齐触控标准） |
| 单元格内边距 | 垂直 `sm 8px` / 水平 `md 16px` |
| 边框 | 仅行分隔线 1px `border-border`；容器圆角 `rounded-container`（20px） |
| 单元格文字 | 正文 `text-sm`；数字/次要信息 `text-text-secondary` |

---

## 5. 页面布局与导航 — [AppShell.tsx](../components/layout/AppShell.tsx)、[Navbar.tsx](../components/layout/Navbar.tsx)、[Sidebar.tsx](../components/layout/Sidebar.tsx)、[NavDrawer.tsx](../components/layout/NavDrawer.tsx)、[PageContainer.tsx](../components/layout/PageContainer.tsx)

> 全站统一「上下 + 左右」结构：顶部为全宽顶栏（Logo、常驻搜索框、功能图标），下方为左侧导航 + 右侧内容列；仅播放页通过 `showSidebar={false}` 隐藏左侧导航。

**顶栏（Navbar）**

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 布局 | `sticky top-0`、`z-nav`、`w-full px-6` | 全宽无内层胶囊，内容不再居中收窄 |
| 结构 | 左区（汉堡 + Logo + 站名）、中区搜索框、右区功能图标 | 左右两区 `flex-1` 等宽，保证搜索框居中 |
| 垂直内边距 | `pt-3 pb-1.5`；内层 `py-1.5 sm:py-2.5` | sm 及以上总高度 = `top-navbar`（82px，由搜索框 `h-11` 撑起） |
| 站名 | `text-lg`（移动）/ `md:text-xxl`，bold | |
| 图标按钮 | `w-8 h-8`（移动）/ `sm:w-10 sm:h-10`，`rounded-full`，`bg-surface` + 1px `border-border` | 固定尺寸例外 |
| 图标悬停态 | `hover:bg-primary/10` | |
| 搜索框 | `h-10 sm:h-11`、`max-w-xl`、`rounded-control`、`bg-surface` + 1px `border-border` | 全站常驻，左侧无图标，仅右侧提交按钮 |
| 汉堡按钮 | 仅移动端（`md:hidden`）显示，点击打开 [NavDrawer.tsx](../components/layout/NavDrawer.tsx) | |

**左侧导航（Sidebar / NavDrawer）**

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 桌面侧栏 | `hidden md:flex`、`md:w-sidenav`（224px）、`md:self-start md:sticky md:top-navbar` | 无背景、无垂直分割线，与内容区同底色；`self-start` 是吸顶生效的前提 |
| 高级模式侧栏 | 由 `PremiumSourcesProvider` 提供订阅源列表（「今日推荐」+ 各启用源） | 选源驱动右侧内容筛选；无 Provider 的页面回退普通菜单 |
| 移动抽屉 | `w-drawer sm:w-drawer-sm max-w-sidebar`、`z-nav`、玻璃背景 + 右侧圆角 | 遮罩 `z-nav-backdrop` + `animate-fade` |
| 菜单项 | `px-4 min-h-touch rounded-control text-sm`，图标 `size={20}` | 桌面与抽屉共用 `SidebarMenu` |
| 选中态 | `bg-primary text-white shadow-primary-glow-sm`；未选中 `text-text hover:bg-primary/10` | 全站导航选中统一模式 |
| 选中态（SegmentedControl） | 背景 `bg-primary` + 白色文字；未选中 `text-text-secondary`，悬停 → `text-text` | |

**内容容器（PageContainer）**

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 宽度 | `max-w-page`（1920px）居中 | 栅格页（首页/搜索）铺满；收藏、历史、设置页在内部统一收窄为 `max-w-content`（1152px） |
| 内边距 | `px-6` + 页面级 `py-8` / `pt-4 pb-20` | 左右内边距与顶栏 `px-6` 对齐 |

---

## 6. 标签（Tag / Badge） — [Badge.tsx](../components/ui/Badge.tsx)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 内边距 | `px-2 py-1`（水平 `sm 8px` / 垂直 `xs 4px`） | |
| 字号 | `text-xs`（12px），`font-semibold` | |
| 圆角 | `rounded-full` | |
| primary 背景 | `bg-primary` + 白字 + `shadow-card` | |
| secondary 背景 | `--glass-bg` + 1px `border-border` + `text-text` | |
| 图标 | 与文字同色，尺寸 `0.875em`，与文字间距 `xs 4px` | |

---

## 7. 提示（Toast / Alert）

**Toast（操作反馈浮层）** — 参考实现：[DesktopOverlay.tsx:222-230](../components/player/desktop/DesktopOverlay.tsx#L222-L230)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 背景 | `bg-panel/95` + blur(25px)（双主题固定深色） | |
| 文字 | `text-white`，`text-sm` medium | |
| 图标 | `text-success`，尺寸 18px | |
| 内边距 | `px-6 py-4`（水平 `lg 24px` / 垂直 `md 16px`） | |
| 图标文字间距 | `gap-4`（`md 16px`） | |
| 圆角 | `rounded-container`（20px） | |
| 阴影 | `0 8px 32px rgba(0,0,0,0.6)` | 深色浮层用深投影 |
| 最小宽度 | 无（内容自适应） | |

**Alert / 错误提示**（表单错误、确认弹窗）— 参考实现：[AddSourceModal.tsx:102-106](../components/settings/AddSourceModal.tsx#L102-L106)

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 文字色 | `text-danger`，`text-sm` | |
| 背景色 | `color-mix(in srgb, #fb2c36 8%, transparent)`（Token 派生色，双主题一套写法） | |
| 圆角 | `rounded-control`（12px） | |
| 内边距 | `px-4 py-2`（水平 `md 16px` / 垂直 `sm 8px`） | |
| ConfirmDialog 危险按钮 | 背景 `bg-danger`，悬停加深 | |

**状态卡片（StatusCard）** — [StatusCard.tsx](../components/ui/StatusCard.tsx)

页面级告警、失败、权限拦截与登录门统一使用该组件，禁止再单独拼装卡片样式。

| 属性 | 规范值 | 说明 |
|------|--------|------|
| 卡片 | `bg-surface` + blur(25px)、1px `border-border`、`rounded-container`、`p-6`、`shadow-overlay` | 与弹窗同一视觉层级；页面内联状态用 `surface={false}` 仅保留文本内容 |
| 图标徽章 | `w-10 h-10 rounded-full` + `border-border` + `shadow-card`，图标 20px | 色彩由 `tone` 决定 |
| tone | `primary` / `warning`（权限）/ `danger`（失败）/ `success` | 背景为对应色的 10% 透明度 |
| 标题 / 描述 | `text-xl font-bold text-text` / `text-sm text-text-secondary` | 居中排布 |
| 全屏模式 | `fullscreen`：`fixed inset-0 z-modal` + `bg-bg bg-page` + `-translate-y-gate-shift` | 登录门、权限门、路由拦截 |
| 宽度 | `md` 448px · `lg` 512px · `xl` 576px · `2xl` 672px | 默认 `md` |
| 操作按钮 | 使用 [Button](../components/ui/Button.tsx)；链接按钮沿用同一套 primary 类 | |

---

## 8. 通用模式约定

新增代码遵循以下约定，存量实现按阶段收敛：

| 模式 | 组件 | 约定 |
|------|------|------|
| 空状态 | [EmptyState.tsx](../components/ui/EmptyState.tsx) | `size` 取 `sm`/`md`/`lg`；默认图标 40px、标题 `text-md`，操作按钮使用 `Button` 的 `size="sm"` |
| 加载态 | [Spinner.tsx](../components/ui/Spinner.tsx) | `size` 取 `sm`/`md`/`lgSm`/`lg`/`xl`，默认 20px；禁止各页面自定义旋转动画 |
| Toast | [Toast.tsx](../components/ui/Toast.tsx) | 当前实现为成功提示；新增 tone 时映射 `success`/`warning`/`danger` Token |
