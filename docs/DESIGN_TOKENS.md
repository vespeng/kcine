# KCINE 设计 Token 规范

> 本文档定义 KCINE 全站的视觉基础：设计原则、Token、间距、响应式断点。
> Token 定义在 [globals.css](../app/globals.css) 的 `@theme inline` 块中（Tailwind v4 CSS-first），主题运行变量定义在 [variables.css](../app/styles/variables.css)。所有组件样式以 Token 为准；主题相关颜色引用 CSS 变量，自动跟随亮暗主题切换。
> 组件具体样式见 [COMPONENT_STYLE_GUIDE.md](./COMPONENT_STYLE_GUIDE.md)，书写约束见 [CSS_STYLE_GUIDE.md](./CSS_STYLE_GUIDE.md)。

---

## 1. 设计原则

| # | 原则 | 说明 |
|---|------|------|
| 1 | **Liquid Glass 玻璃拟态** | 表面一律使用半透明背景（`--glass-bg`）+ `backdrop-blur` + 1px 细边框（`--glass-border`），层次靠透明度与模糊，而非重阴影；顶栏与左侧导航为无边框平面，内容区同底色 |
| 2 | **Apple 系统级语义色** | 主色 `#0066cc`（亮）/`#1a86f2`（暗），状态色取自 iOS 系统色板（success/warning/danger），全站禁止出现调色板之外的彩色 |
| 3 | **中性灰文字层级** | 仅两级文字色：主文字、次级文字，靠字号与字重区分更多层级 |
| 4 | **三套圆角** | 媒体套 `rounded-media` 16px（海报封面、播放器画面、缩略图）；控件套 `rounded-control` 12px（按钮、输入框、选项、胶囊、选项卡、列表行）；容器套 `rounded-container` 20px（卡片、弹窗、面板、浮层）；角标等微件 4/8px，头像与圆形图标按钮用 `rounded-full` |
| 5 | **移动优先 + 触控友好** | 先写移动端样式，用 `sm:`/`md:` 前缀覆盖桌面端；主操作与移动端可点击目标最小 44px，紧凑桌面操作可为 32–36px，并保留 `touch-manipulation` |
| 6 | **深浅双主题** | 主题相关颜色一律通过 CSS 变量切换（Token 类内部已引用变量，自动跟随主题），组件内不允许出现只在单一主题下正确的字面颜色 |
| 7 | **高级模式例外** | 高级模式强制深色主题并隐藏主题切换器；播放器与设置按模式隔离存储，属于既定产品规则 |

---

## 2. 设计 Token 说明

Token 定义在 [globals.css](../app/globals.css) 的 `@theme inline` 块中，命名遵循 Tailwind v4 的 `--<命名空间>-<名称>` 规则（如 `--color-primary` → `bg-primary`、`--container-sidebar` → `max-w-sidebar`、`--z-index-modal` → `z-modal`）；新增 Token 只需在该块内按对应命名空间追加变量，即自动生成工具类。

`inline` 不可省略：它让 Token 值直接内联进工具类（`.bg-surface { background-color: var(--glass-bg) }`），使 `var()` 在元素自身解析，才能正确跟随亮暗主题。若写成普通 `@theme`，Token 会先落到 `:root` 变量再被引用，`var()` 将在 `:root` 处解析，而暗色变量定义在 `body` 上够不到，这些 Token 在暗色下会保持亮色值。

**颜色随主题切换的原理**：`primary` / `text` / `bg` / `border` 引用 CSS 变量（亮暗主题自动切换）；`success` / `warning` / `danger` / `primary.hover` 为固定值（双主题通用）。透明度修饰符可用（如 `bg-primary/10`，经 `color-mix` 实现）。

### 2.1 颜色

| Token | Tailwind 类 | 值 / 主题行为 | 使用场景 |
|-------|------------|--------------|---------|
| `primary` | `bg-primary` `text-primary` `border-primary` | `var(--accent-color)`：亮 `#0066cc` / 暗 `#1a86f2` | 主按钮背景、链接/强调文字、选中态指示器、焦点边框 |
| `primary.hover` | `bg-primary-hover` 等 | `#1a86f2` 固定 | 主色悬停感知基准；Logo 渐变 |
| `primary.light` / `primary.dark` | `bg-primary-light` / `bg-primary-dark` | `#7cc6ff` / `#004d99` 固定 | Logo 渐变亮端/深端 |
| `success` | `bg-success` `text-success` | `#34c759` 固定 | 成功 Toast 图标、「直播中」徽章 |
| `success.light` | `text-success-light` | `#30d158` 固定 | 延迟检测「良好」绿 |
| `success.dark` | `text-success-dark` | `#00a63e` 固定 | 导入成功等深绿成功文字 |
| `warning` | `bg-warning` `text-warning` | `#fe9a00` 固定 | 管理员提示、警示徽章 |
| `danger` | `bg-danger` `text-danger` `border-danger` | `#fb2c36` 固定 | 删除按钮/危险操作 hover、错误文字、错误边框 |
| `danger.light` | `text-danger-light` | `#ff6467` 固定 | 浅红错误文字（表单错误提示） |
| `danger.dark` | `bg-danger-dark` | `#e7000b` 固定 | LIVE 徽章等深红背景 |
| `panel` | `bg-panel`（可配 `/75` `/95`） | `#1c1c1e` 固定 | 播放器深色控制面板、Toast 底色（双主题固定深色） |
| `surface` | `bg-surface` `hover:bg-surface-hover` | `var(--glass-bg)` / `var(--glass-hover)`，随主题 | 玻璃表面背景及悬停态 |
| `text` | `text-text` | `var(--text-color)`：亮 `#1d1d1f` / 暗 `#f5f5f7` | 一级正文、标题 |
| `text.secondary` | `text-text-secondary` | `var(--text-color-secondary)`：亮 `#6e6e73` / 暗 `#8e8e93` | 次级说明文字、placeholder、未选中项 |
| `border` | `border-border` | `var(--glass-border)`：亮 `rgba(0,0,0,0.06)` / 暗 `rgba(255,255,255,0.12)` | 所有玻璃表面/卡片的 1px 边框、分隔线 |
| `bg` | `bg-bg` | `var(--bg-color)`：亮 `#f2f4f7` / 暗 `#121212` | 页面/非玻璃实底表面背景 |

> `surface` 即玻璃背景（`--glass-bg`）；与 `surface.hover`、`border-border` 搭配构成完整玻璃表面（背景 + 悬停 + 边框）。

### 2.1.1 深色面板专用颜色

播放器、IPTV 与图片浮层为固定深色场景，使用以下 Token 替代 `bg-white/*`、`border-white/*`、`bg-black/*`。

| Token | Tailwind 类 | 值 | 使用场景 |
|-------|------------|-----|---------|
| `control.subtle` | `bg-control-subtle` | `rgba(255,255,255,0.05)` | 深色面板弱控件底、禁用态 |
| `control` | `bg-control` | `rgba(255,255,255,0.1)` | 深色面板控件底 |
| `control.hover` | `bg-control-hover` | `rgba(255,255,255,0.2)` | 深色面板控件悬停或选中底 |
| `control.border.subtle` | `border-control-subtle` | `rgba(255,255,255,0.1)` | 深色面板弱分隔线 |
| `control.border` | `border-control` | `rgba(255,255,255,0.2)` | 深色面板控件边框 |
| `on.image` / `on.image.strong` | `bg-on-image` / `bg-on-image-strong` | `rgba(255,255,255,0.5)` / `0.8` | 轮播图指示器、图片徽章 |
| `inset` | `bg-inset` | `rgba(0,0,0,0.2)` | 代码块、Logo 占位底 |
| `veil.light` / `veil` / `veil.mid` / `veil.strong` / `veil.heavy` | `bg-veil-light` / `bg-veil` / `bg-veil-mid` / `bg-veil-strong` / `bg-veil-heavy` | `rgba(0,0,0,0.3)` / `0.4` / `0.5` / `0.6` / `0.8` | 遮罩层、播放器控制底与重遮罩 |

### 2.2 间距 / 圆角 / 字号 / 阴影

| 类别 | Tailwind 类 → 值 | 说明 |
|------|-----------------|------|
| 间距 | `p-1` 4px · `p-1.5` 6px · `p-2` 8px · `p-2.5` 10px · `p-3` 12px · `p-4` 16px · `p-6` 24px · `p-8` 32px · `p-12` 48px（含 `m-/gap-/w-/h-` 等所有间距前缀） | 除吸顶偏移专用的 `--spacing-navbar` 外，项目不定义命名 spacing token，统一用数字默认档（详见第 3 节） |
| 圆角 | `rounded-media` 16px · `rounded-control` 12px · `rounded-container` 20px · `rounded-control-inset` 8px · `rounded-sm` 4px · `rounded-md` 8px · `rounded-full` | 三套圆角见 2.2.1；`sm`/`md` 为微件档（角标、进度条、复选框、小图缩略图）；`full` 仅用于头像、圆形图标按钮与标签 |
| 字号 | `text-3xs` 9px · `text-2xs` 10px · `text-xs` 12px · `text-sm` 14px · `text-md` 16px · `text-lg` 18px · `text-xl` 20px · `text-xxl` 24px | `text-2xs`/`text-3xs` 用于徽章/角标小字（含行高配对）；`text-md`/`text-xxl` 分别等价 `text-base`/`text-2xl`；其余沿用 v4 默认值 |
| 阴影 | `shadow-card` · `shadow-overlay` · `shadow-dropdown` · `shadow-primary-glow` | `card`/`overlay` 随主题切换浓度；`dropdown` 用于深色浮层固定深投影；`primary-glow` 用于主色选中态 |

阴影使用场景：`card` → 导航图标按钮、徽章、静态卡片；`overlay` → 弹窗、下拉菜单、悬浮卡片；`dropdown` → 深色背景上的浮层（播放器桌面菜单）。

### 2.2.1 圆角三套方案

| 套系 | Token / Tailwind 类 | 值 | 适用元素 |
|------|-------------------|-----|---------|
| 媒体套 | `--radius-media` / `rounded-media` | 16px | 海报与视频封面、播放器画面及裁切容器、轮播图、独立海报预览（如播放页元信息） |
| 控件套 | `--radius-control` / `rounded-control` | 12px | 按钮、输入框、下拉行、选项卡与分段控件、胶囊筛选项、列表行、播放器控制按钮 |
| 容器套 | `--radius-container` / `rounded-container` | 20px | 卡片、弹窗、面板、下拉浮层、Toast 与状态卡片、播放器菜单面板 |

配套规则：

- 分段控件选中块内缩 4px，取值 `rounded-control-inset`（8px），与外框同心。
- 微件档：`rounded-sm`（4px）用于角标、进度条；`rounded-md`（8px）用于复选框与列表内嵌缩略图（选源/收藏/历史/选集，≤128px）。
- `rounded-full` 仅用于头像、圆形图标按钮、圆点与标签徽章；胶囊筛选项归入控件套，不再使用 `rounded-full`。
- 嵌套关系固定为「容器套 > 控件套 > 微件档」，内层圆角不大于外层。

### 2.3 尺寸 / 字体 / 动效 / 层级

| 类别 | Tailwind 类 → 值 | 说明 |
|------|-----------------|------|
| 最大宽度 | `max-w-sidebar` 420px · `max-w-content` 1152px · `max-w-page` 1920px | 侧滑抽屉/移动导航抽屉、单列内容页（收藏/历史/设置）统一页宽、页面内容与海报栅格；其余用默认档（`max-w-xl` 576px 顶栏搜索框、`max-w-md` 448px 弹窗） |
| 最大高度 | `max-h-list` 300px · `max-h-panel` 400px · `max-h-panel-lg` 600px · `max-h-sheet` 60vh · `max-h-modal` 85vh | 弹层内滚动列表（选源/选集）、面板滚动区（集数面板/搜索历史下拉）、集数面板桌面端、弹窗内滚动列表（导入/订阅）、弹窗整体 |
| 最小宽度 | `min-w-cta` 100px · `min-w-menu` 150px · `min-w-menu-md` 170px · `min-w-menu-lg` 200px · `min-w-menu-xl` 240px | 对话框/表单主按钮最小宽；下拉菜单最小宽（按内容长度选用） |
| 最小高度 | `min-h-touch` 44px · `min-h-11` 44px · `min-h-10` 40px · `min-h-9` 36px · `min-h-8` 32px | 主操作、表单控件与移动端使用 44px；页头操作使用 36–40px；密集设置操作使用 32–36px |
| 宽度 | `w-sidenav` 224px · `w-icon`/`h-icon` 18px | `w-sidenav` 桌面左侧导航栏宽度；`w-icon`/`h-icon` 菜单行内图标（16/20/24px 等走默认档 `w-4`/`w-5`/`w-6`） |
| 吸顶偏移 | `top-navbar` 82px | 左侧导航与播放页右侧栏的吸顶偏移，等于 sm 及以上顶栏总高度 |
| 宽高比 | `aspect-poster` = `2 / 3` · `aspect-banner` = `21 / 9` | 海报卡片（MovieCard/VideoCard 等）；首页轮播桌面端宽幅比例；16:9 视频用默认 `aspect-video` |
| 播放页栅格 | `grid-cols-player` | 播放器区 + 集数面板区双栏，lg 断点启用 |
| 字体 | `font-system` · `font-mono` | `font-system` 系统字体栈（body 默认应用，一般无需手动添加）；`font-mono` 等宽栈（延迟徽章、JSON 文本域） |
| 缓动 | `ease-fluid` = `cubic-bezier(0.2, 0.8, 0.2, 1)` | 全站标准缓动；时长走 v4 数字档 `duration-<number>`（150/200/250/300/400/500ms，如 `duration-250` 侧滑抽屉滑入、`duration-400` 播放器控件显隐） |
| 动画 | `animate-fade` 0.2s 纯透明度 · `animate-fade-in` 0.3s · `animate-slide-up` 0.3s · `animate-scale-in` 0.25s · `animate-scale-out` 0.25s · `animate-shake` 0.4s · `animate-spin-slow` 2s · `animate-shimmer` 1.5s · `animate-dropdown-in` 0.2s | keyframes 位于 transitions.css / effects.css / globals.css；`animate-fade` 用于遮罩层淡入；`animate-pulse`/`animate-spin` 使用 v4 内置 |
| z-index | `z-danmaku` 5 · `z-toast` 200 · `z-nav-backdrop` 1999 · `z-nav` 2000 · `z-backdrop` 9998 · `z-modal` 9999 · `z-max` 2147483647 | 层级唯一取值来源；组件内部相对层级（`z-10`/`z-20`）除外。`z-danmaku` 为播放器弹幕画布局部层级 |

---

## 3. 间距规范

所有间距（padding / margin / gap / 留白类尺寸）统一使用 Tailwind 数字档（`n × 4px`），允许以下档位：

| 档位 | 值 | Tailwind 类 | 典型场景 |
|------|-----|------------|---------|
| 最小 | 4px | `p-1` | 图标与文字间距、徽章垂直内边距 |
| 紧凑 | 6px | `p-1.5` | 紧凑控件的上下内边距（标签、小按钮） |
| 小 | 8px | `p-2` | 紧凑元素内边距、Label 与输入框间距 |
| 紧凑中 | 10px | `p-2.5` | 输入框/菜单项垂直内边距 |
| 中 | 12px | `p-3` | 小面板内边距、行内间距 |
| 标准 | 16px | `p-4` | 卡片移动端内边距、列表项间距、栅格 gap |
| 大 | 24px | `p-6` | 卡片桌面端/页面内边距、弹窗内边距 |
| 特大 | 32px | `p-8` | 页面区块垂直间距 |
| 页面级 | 48px | `p-12` | 页面级大留白（空状态、区块分隔） |

规则：

- 允许 `0` 和 `auto`；边框宽度（1px/2px）、图标/头像/媒体固定尺寸（16/20/32/40/128px 等）不属于间距，不受此限。
- 禁止使用命名间距类（`p-xs`/`p-sm`/`p-md`/`p-lg`/`p-xl`/`p-xxl` 及 `m-`/`gap-`/`px-`/`py-` 等同形变体）——项目未注册，不会生成样式。
- 禁止表外中间档：`p-3.5`(14) `p-5`(20) `p-7`(28) `p-9`(36) `p-10`(40) `p-11`(44) 及其 `-x/-y/-t/-r/-b/-l` 变体。
- 组合规则：需要非标准视觉间距时，就近取上表档位，不引入任意值（`p-[13px]`）。

---

## 4. 响应式断点

响应式全部通过 Tailwind 前缀实现；播放器组件内部使用容器查询。

标准断点（Tailwind v4 默认，不自定义覆盖）：

| 前缀 | 断点 | 用途约定 |
|------|------|---------|
| （无前缀） | < 640px | 移动端样式，先写这里 |
| `sm:` | ≥ 640px | 大屏手机/竖屏平板：放开隐藏内容、放大图标 |
| `md:` | ≥ 768px | 平板/小桌面：按钮与卡片升级尺寸 |
| `lg:` | ≥ 1024px | 桌面端栅格列数 |
| `xl:` `2xl:` | ≥ 1280 / 1536px | 海报栅格按需使用 8 列；其他场景暂不引入，需要时先评审 |

容器查询（仅播放器局部响应式使用，新组件不要模仿）：

- [video-player.css:95](../app/styles/video-player.css#L95) `@container (max-width: 36rem)` → 576px
- [video-player.css:126](../app/styles/video-player.css#L126) `@container (max-width: 24rem)` → 384px

原则：**移动优先**——默认写移动端，`sm:`/`md:` 逐级覆盖；桌面专属交互（悬停）不影响移动端。
