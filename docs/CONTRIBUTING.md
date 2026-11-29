# KCINE 贡献指南

> 本文件定义本地开发、测试、提交与评审流程。项目结构约束见 [CODEBUDDY.md](./CODEBUDDY.md)，编码规范见 [TYPESCRIPT_GUIDE.md](./TYPESCRIPT_GUIDE.md)，样式规范见 [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)、[COMPONENT_STYLE_GUIDE.md](./COMPONENT_STYLE_GUIDE.md) 与 [CSS_STYLE_GUIDE.md](./CSS_STYLE_GUIDE.md)。

---

## 1. 本地开发

项目使用 pnpm 管理依赖。

```bash
pnpm install
pnpm dev
```

常用命令：

| 命令 | 用途 |
|------|------|
| `pnpm dev` | 启动开发服务器，支持局域网访问配置 |
| `pnpm lint` | 运行 ESLint 检查 |
| `pnpm test` | 运行 Node 内置测试 |
| `pnpm exec tsc --noEmit` | 运行 TypeScript 类型检查 |
| `pnpm build` | 构建生产产物并降级客户端资源 |
| `pnpm pages:build` | 构建 Cloudflare Pages 产物 |

---

## 2. 测试规范

- 测试使用 `node:test` 与 `node:assert/strict`，测试文件放在 `tests/` 下，命名为 `<模块>.test.ts`。
- 新增或修改纯函数、解析逻辑、状态迁移逻辑时，必须同步补充或更新测试。
- 禁止依赖源码文本匹配作为主要测试手段；测试应验证行为而非实现细节。
- 禁止在测试中复制生产实现；如需复用，应导出并导入真实实现。
- 涉及 UI 变更时，由提交者自行完成页面验证；AI 协作不启动浏览器验证。

---

## 3. Git 提交规范

提交信息格式为 `type(scope): 内容`，内容优先使用中文，并说明具体改动项。

| type | 用途 |
|------|------|
| `feat` | 新功能 |
| `fix` | 缺陷修复 |
| `docs` | 文档变更 |
| `style` | 格式调整，不改变逻辑 |
| `refactor` | 重构，不改变外部行为 |
| `perf` | 性能优化 |
| `test` | 测试补充或修改 |
| `chore` | 构建、配置、工具链变更 |

示例：

```text
fix(搜索): 修复高级模式首次搜索未使用已启用源的问题
refactor(播放器): 合并重复的时间格式化实现
docs(规范): 拆分样式指南为独立约束文件
```

---

## 4. 改动原则

- 遵循最小改动原则，避免引入与诉求无关的改动和依赖。
- 新增抽象前确认已有实现是否可复用；同一逻辑禁止维护两份实现。
- 跨模块类型统一放入 `lib/types/`；存储键统一登记管理。
- 样式改动遵循 Token 优先原则，禁止硬编码颜色、间距与任意值。
- 注释使用标准书面语，简洁表达，单条不超过三行。

---

## 5. 提交前检查清单

- [ ] `pnpm lint` 通过
- [ ] `pnpm exec tsc --noEmit` 通过
- [ ] `pnpm test` 通过
- [ ] 涉及样式或构建时，`pnpm build` 通过
- [ ] 无新增 `any`、硬编码颜色、裸存储键读写
- [ ] 无与实现不符的过时注释
- [ ] 提交信息符合 `type(scope): 内容` 格式
