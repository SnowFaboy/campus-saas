# CampusOps · 校园服务管理后台 Demo

面向学校及机构客户的 SaaS 管理平台 Demo，技术栈与业务场景：管理后台、预约流程、用户管理、数据看板、列表筛选、表单流程，并覆盖空状态、加载状态、错误状态等细节。

## 技术栈

- Next.js 14（App Router）+ TypeScript
- Tailwind CSS
- Recharts（数据可视化）
- lucide-react（图标）
- 轻量自实现的中英文 i18n（点击右上角地球图标切换）

## 功能页面

| 路径 | 说明 |
|---|---|
| `/` | 工作台概览：统计卡片、本周预约趋势图、最近预约列表 |
| `/appointments` | 预约管理：搜索 + 状态/类型筛选 + 表格 + 空状态/加载骨架屏 |
| `/appointments/new` | 新建预约表单：手机号/必填项校验、提交成功状态 |
| `/students` | 用户管理：学生列表 + 搜索 |
| 404 / 全局错误页 | 覆盖错误状态处理 |

所有数据为本地 mock 数据（`lib/mockData.ts`），未连接真实数据库，方便直接运行和部署展示。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000

## 后续可以继续完善的方向（如果想让项目更扎实）

- 接入真实数据库（如 Prisma + PostgreSQL）
- 加上登录鉴权（NextAuth/Auth.js）
- 把 mock 数据换成真实 REST API 请求
- 补充弹窗（Modal）交互，比如点击预约行查看详情
