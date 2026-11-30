# 24002060402-管忠煜

- **学号**：24002060402
- **姓名**：管忠煜

## 项目简介

Web 全栈课程项目，前后端分离结构（规则见 `AGENTS.md`）：

- `frontend/`：原生 HTML/CSS/JS 页面（无第三方库/CDN），`index.html` 为项目首页与导航入口（含 canvas 背景动画）。
- `backend/`：Node.js + Express，RESTful + MVC，接口统一 `/api/` 前缀，端口 **402**，`express.static` 托管 `frontend/`，支持跨域；数据库 MySQL，凭据在 `backend/.env`。

## 快速开始

```bash
cd backend
npm install
npm start
# 浏览器访问 http://localhost:402
```

也可以直接用浏览器打开 `frontend/index.html`。

## 已完成页面

- `frontend/index.html` — 项目首页 / 导航

## 记录文件

- `guanzhongyu_prompt.md` — 开发指令记录
- `backend/guan_interface.md` — 接口记录
- `backend/guan_database.md` — 数据库操作记录
