# KCINE 项目协作约束

> 本文件是 AI 与开发者的共同入口，定义项目结构、改动边界与验收方式。具体规范见 [TYPESCRIPT_GUIDE.md](./TYPESCRIPT_GUIDE.md)、[CONTRIBUTING.md](./CONTRIBUTING.md)、[DESIGN_TOKENS.md](./DESIGN_TOKENS.md)、[COMPONENT_STYLE_GUIDE.md](./COMPONENT_STYLE_GUIDE.md) 与 [CSS_STYLE_GUIDE.md](./CSS_STYLE_GUIDE.md)。

---

## 1. 项目概览

- 技术栈：Next.js 16 App Router、React 19、TypeScript、Tailwind v4 CSS-first、Zustand。
- 部署方式：Docker standalone、Vercel、Cloudflare Pages；客户端资源需降级以兼容旧版 WebView。
- 运行模式：普通模式与高级模式（Premium）并存，同类逻辑优先通过参数区分，禁止复制整套实现。
- 项目数据：`.codebuddy/` 存储项目协作数据，不属于临时缓存，禁止删除。

---

## 2. 目录职责

| 目录 | 职责 |
|------|------|
| `app/` | 路由页面、布局、API Route 与全局样式 |
| `components/ui/` | 无业务语义的通用原子组件 |
| `components/<业务域>/` | 播放器、搜索、设置、IPTV 等业务组件 |
| `lib/api/` | 请求封装与第三方客户端 |
| `lib/hooks/` | 跨页面复用 Hook |
| `lib/store/` | 状态定义与持久化 |
| `lib/utils/` | 无副作用纯函数 |
| `lib/server/` | 服务端专用逻辑 |
| `lib/types/` | 跨模块共享类型 |
| `tests/` | Node 内置测试 |
| `scripts/` | 构建与开发辅助脚本 |

---

## 3. 改动约束

- 遵循最小改动原则，优先复用现有模块，避免引入多余依赖。
- 同一职责只保留一个实现入口；发现重复实现时优先合并，而非再加适配层。
- 新增状态前先确认归属；禁止在 Provider、store、组件中重复镜像同一份状态。
- 新增存储键必须登记并带类型校验；禁止在组件中直接散落读写 `localStorage`。
- 新增请求优先复用统一 HTTP 封装；默认保持 TLS 校验开启。
- 仅在自托管且源站证书无效时显式设置 `KCINE_ALLOW_INVALID_TLS=true`；Edge 环境不支持该开关。
- 所有样式通过 Token 表达；禁止硬编码颜色、表外间距和 Tailwind 任意值。
- 注释使用标准书面语，简洁表达，单条不超过三行。

---

## 4. 验收流程

每次改动结束后依次执行：

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm test
```

涉及样式或构建产物时补充执行：

```bash
pnpm build
```

前端功能验证由用户完成；AI 协作时禁止启动浏览器验证。若检查失败，需先修复再交付。

---

## 5. 提交约束

- 提交信息优先使用中文，格式为 `type(scope): 内容`，并列出具体改动项。
- 提交前确认无调试代码、无无关文件、无与实现不符的过时注释。
- 详细流程见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
