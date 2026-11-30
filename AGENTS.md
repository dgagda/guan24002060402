# AGENTS.md — 项目结构与开发规则

学生：管忠煜　学号：24002060402

## 目录结构

```
24002060402-管忠煜/
├── frontend/          # 前端静态页面
│   ├── index.html     # 项目首页（导航入口）
│   ├── css/           # 样式文件
│   ├── js/            # 脚本文件
│   └── pages/         # 其他完成的 HTML 页面
├── backend/           # 后端服务（Node.js + Express）
│   ├── server.js      # 入口：静态托管 frontend 并提供 API
│   └── package.json
├── .gitignore
├── README.md
└── AGENTS.md
```

## 规则

1. 所有 HTML 页面放在 `frontend/` 下，新增页面后必须在 `frontend/index.html` 的导航中加入链接。
2. 前端不依赖构建工具，纯静态 HTML/CSS/JS，可直接打开或由后端托管。
3. 后端仅负责托管前端静态文件与提供简单 API，不引入数据库以外的重量级依赖。
4. 依赖只写在各自目录的 `package.json` 中，`node_modules` 与 `.env` 不入库。
5. 提交信息使用简洁中文描述。
