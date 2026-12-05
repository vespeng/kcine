# KCINE CSS 样式书写规范

> 本文档定义样式代码的书写约束；Token 取值与间距档位见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)，组件视觉规范见 [COMPONENT_STYLE_GUIDE.md](./COMPONENT_STYLE_GUIDE.md)。
> 项目使用 Tailwind v4 CSS-first，Token 统一定义在 [globals.css](../app/globals.css) 的 `@theme inline` 块中。

---

## 1. 样式书写优先级（从高到低）

1. **Tailwind Token 类 / 标准类**（如 `bg-primary`、`p-4`、`rounded-container`、`text-md`、`shadow-card`）——首选。
2. **CSS 变量类**（如 `bg-[var(--glass-bg)]`、CSS 文件中的 `var(--glass-border)`）——仅用于 Token 未覆盖的场景：玻璃表面、`color-mix` 派生色、过渡时长 `--transition-fluid`。
3. **内联 style**——禁止；唯一例外是动态计算值，如 [SegmentedControl.tsx](../components/ui/SegmentedControl.tsx) 指示器 `left/width`、Navbar 的 GPU 合成提示 `transform: translate3d(0,0,0)`。

---

## 2. 禁止事项

| # | 禁止 | 正确做法 |
|---|------|---------|
| 1 | 硬编码颜色值（hex/rgb/named，如 `bg-[#34c759]`、CSS 里的 `color: #666`）；状态色使用 Tailwind 调色板类（`text-red-500`、`text-amber-500` 等） | 用语义 Token 类：`text-danger`、`bg-success`、`text-text-secondary`（主题色类内部引用变量，自动切换主题）。例外：Token 派生色 `color-mix(...)` 与 Toast 固定深色玻璃 |
| 2 | `!important` | 用选择器优先级或调整书写顺序解决 |
| 3 | 小数像素值（`9.6px`、`0.6rem`、`1.5px`） | 归入最近 Token 档位 |
| 4 | 表外间距档位（14/20/28/36/40/44px…） | 见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) 的间距规范 |
| 5 | 组件内写死宽度（`w-[200px]`、`min-w-[200px]`、`max-w-[60px]`） | 内容自适应 + `flex/grid` 约束。例外：固定尺寸组件（按钮 `min-h-[44px]`、图标按钮 `w-8 h-8`、弹窗 `max-w-md`、Logo 容器） |
| 6 | Tailwind 任意值（`text-[15px]`、`pt-[13px]`、`rounded-[0.6rem]`） | 用 Token 类替代（如 `rounded-control`、`shadow-card`、`text-text`） |
| 7 | CSS 文件中硬编码颜色/间距（`app/styles/*.css` 中新写 `padding: 13px`、`color: #eee`） | 用 `var(...)` 引用变量：设计 Token 定义在 [globals.css](../app/globals.css) 的 `@theme inline`，主题运行变量（亮暗切换）定义在 `variables.css` |
| 8 | 同一组件混用 Tailwind 与原生 CSS 设置同一属性（如 Tailwind `rounded-*` + CSS `border-radius`） | 一个属性只有一个来源；容器类用 Tailwind，皮肤级复用样式放 CSS 文件 |
| 9 | 新写 `@media` 查询与 `z-index` 随手取值 | 响应式用 Tailwind 前缀（见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) 的响应式断点）；层级一律用 Token 类（见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) 的层级 Token），组件内部相对层级（`z-10`/`z-20`）除外 |
| 10 | `tailwind.config.js` / `@config` / `@apply` 等 v3 写法；把 `@theme inline` 改成普通 `@theme` | Token 一律写在 [globals.css](../app/globals.css) 的 `@theme inline`；复用样式写成 CSS 类或组件 |

---

## 3. 补充约束

- Tailwind 任意值（`text-[15px]`、`pt-[13px]`）按第 2 节 #6 处理。
- CSS 文件中硬编码颜色或间距按第 2 节 #7 处理。
- 同一组件混用 Tailwind 与原生 CSS 设置同一属性按第 2 节 #8 处理。
- 新增全局样式优先归入 `app/styles/` 对应主题文件，组件专属样式保持就近放置。
