# CampusOps · 校园服务管理后台 Demo

面向学校及机构客户的 SaaS 管理平台 Demo，对齐「前端实习生」岗位 JD 中提到的技术栈与业务场景：管理后台、预约流程、用户管理、数据看板、列表筛选、表单流程，并覆盖空状态、加载状态、错误状态等细节。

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

## 部署到 Vercel（免费，几分钟搞定）

1. 在 GitHub 新建一个仓库（例如 `campus-saas-demo`），把这个项目文件夹的内容推上去：
   ```bash
   git init
   git add .
   git commit -m "init: campus saas demo"
   git branch -M main
   git remote add origin https://github.com/你的用户名/campus-saas-demo.git
   git push -u origin main
   ```
2. 打开 https://vercel.com ，用 GitHub 账号登录
3. 点击 "Add New Project"，选择刚才推上去的仓库
4. 其他配置保持默认（Vercel 会自动识别 Next.js 项目），点击 Deploy
5. 部署完成后会得到一个形如 `https://campus-saas-demo-xxx.vercel.app` 的线上链接，这个链接就可以放进简历和投递材料里

## 后续可以继续完善的方向（如果想让项目更扎实）

- 接入真实数据库（如 Prisma + PostgreSQL，和 JD 里提到的技术栈一致）
- 加上登录鉴权（NextAuth/Auth.js）
- 把 mock 数据换成真实 REST API 请求
- 补充弹窗（Modal）交互，比如点击预约行查看详情
