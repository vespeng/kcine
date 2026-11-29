# KCINE TypeScript / React 编码规范

> 本文档定义 TypeScript、React 组件、Hook、异步与状态存储的编码约定。样式相关内容见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)、[COMPONENT_STYLE_GUIDE.md](./COMPONENT_STYLE_GUIDE.md) 与 [CSS_STYLE_GUIDE.md](./CSS_STYLE_GUIDE.md)。

---

## 1. 命名规范

| 对象 | 规则 | 示例 |
|------|------|------|
| 组件文件 | 大驼峰 | `VideoPlayer.tsx` |
| 工具 / Hook / 页面辅助文件 | 短横线或大驼峰 Hook 名 | `format-utils.ts`、`useHomePage.ts` |
| 组件名 | 多单词大驼峰，避免与 HTML 标签同名 | `StatusCard`、`PlayerToolbar` |
| 变量 / 函数 | 小驼峰，函数以动词开头 | `userList`、`getUserInfo()` |
| 布尔值 | `is` / `has` / `should` 开头 | `isVisible`、`hasPermission` |
| 常量 | 全大写下划线 | `MAX_RETRY_COUNT` |
| 事件处理函数 | `handle` 开头 | `handleSourceChange()` |
| CSS 类名 | 短横线，优先 Tailwind Token 类 | `bg-primary`、`user-card` |

---

## 2. TypeScript 规范

- 新增代码必须定义参数与返回值类型；导出函数、Hook、store action 不允许隐式 `any`。
- 新增代码禁止 `any`；无法确定类型时使用 `unknown`，并通过类型守卫收窄。存量 `any` 按阶段清理。
- 跨模块复用的领域类型统一放在 `lib/types/`；组件私有类型就近定义，禁止在多个文件重复声明同一结构。
- 优先使用 `interface` 描述对象结构，`type` 描述联合、交叉与映射类型。
- 禁止用类型断言绕过校验；必要时先校验再收窄，参考 `lib/store/auth-store.ts` 中的 `isValidSession`。
- 常量集中管理，禁止散落魔法数字与魔法字符串；存储键统一登记到 `STORAGE_KEYS`。
- 布尔判断使用严格比较；禁止依赖隐式类型转换。

---

## 3. React 与 Hook 规范

- 组件使用函数式写法；禁止新增 class 组件。
- Props 必须有明确类型；可选属性需明确默认值或空值行为。
- Hook 只能在组件或自定义 Hook 顶层调用，禁止在条件、循环、嵌套函数中调用。
- `useEffect` 只处理副作用；可由现有状态派生的值优先使用直接计算或 `useMemo`。
- `useMemo` / `useCallback` 仅在确有性能收益时使用，禁止无意义包裹。
- 事件处理函数以 `handle` 开头；传给子组件的回调以 `on` 开头。
- 列表渲染 key 使用稳定且唯一的业务标识，禁止使用数组下标作为长期 key。
- 页面组件负责编排，不承载可复用业务逻辑；复杂逻辑下沉到 Hook 或 `lib/`。

---

## 4. 异步与错误处理

- 异步流程优先使用 `async/await`，禁止混合使用回调与 Promise 链造成控制流分裂。
- 新增请求优先复用统一 HTTP 封装；新增裸 `fetch` 需说明原因。
- 禁止在模块初始化阶段执行带副作用的异步请求或全局环境改写。
- 错误需显式处理，禁止静默吞掉异常；统一错误结构应包含可读信息与可重试标记。
- 重试策略统一由 HTTP 封装管理，组件内不自行实现重试循环。
- 默认保持 TLS 校验开启；仅通过 `KCINE_ALLOW_INVALID_TLS=true` 显式开启兼容性模式。

---

## 5. 状态与存储规范

- 同一份状态只允许一个数据来源；禁止在 Provider、store、组件 `useState` 中重复镜像。
- 新增 store 前先确认现有 store 是否可扩展；普通模式与高级模式的同类状态优先通过参数区分，而非复制 store。
- `localStorage` / `sessionStorage` 的读写统一走类型化封装；键名集中在 `STORAGE_KEYS` 管理。
- 持久化数据必须有类型校验和版本迁移策略；禁止直接断言反序列化的结果。
- 用户维度数据必须使用统一的 profile 键生成方式，禁止自行拼接键名。
- 清理逻辑需同步覆盖相关键，避免残留脏数据影响下次登录。

---

## 6. 目录边界

| 目录 | 职责 | 禁止事项 |
|------|------|---------|
| `app/` | 路由、布局、页面编排、API Route | 页面内堆砌业务逻辑；API Route 内复用 UI 层代码 |
| `components/ui/` | 无业务语义的原子组件 | 引入具体业务接口或 store |
| `components/<业务域>/` | 业务组件与页面局部组件 | 在多个业务域之间互相引用实现细节 |
| `lib/hooks/` | 跨页面复用 Hook | 直接定义领域常量或写死存储键 |
| `lib/utils/` | 无副作用的纯函数 | 引入 React、浏览器 API 或网络请求 |
| `lib/server/` | 服务端专用逻辑 | 被客户端组件直接导入 |
| `lib/types/` | 跨模块共享类型 | 存放仅单文件使用的局部类型 |

---

## 7. 注释规范

- 注释使用标准书面语，表达简洁，说明“为什么”而非复述代码。
- 注释优先一行完成；一行不足时最多两行，禁止超过三行。
- 删除与实现不符的过时注释；禁止保留大段被注释掉的代码。

---

## 8. 提交前校验

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

前端功能由提交者自行验证；AI 协作时不启动浏览器验证，详见 [CODEBUDDY.md](./CODEBUDDY.md)。
