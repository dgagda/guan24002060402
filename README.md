# 24002060402-管忠煜

- **学号**：24002060402
- **姓名**：管忠煜
- **项目名称**：淘宝网站的模仿与制作（PC 端 · 全宽布局）
- **课程**：高级网页设计 I · 三级项目
- **仓库地址**：https://github.com/dgagda/guan24002060402.git

## 项目简介

模仿淘宝购物链路的课程项目，前后端分离，资源全部本地化（无 CDN、无前端框架）：

- `frontend/`：原生 HTML/CSS/JS 页面，仿淘宝 App 界面（频道 Tab、双12 促销条、悬浮券条、底部 5 项 Tab），全宽布局、自适应多列
- `backend/`：Node.js + Express，RESTful + MVC，统一 `/api/` 前缀，端口 **402**，`express.static` 托管 `frontend/`；数据库 MySQL，凭据在 `backend/.env`（不入库）

## 页面清单

### 前台

| 页面 | 说明 |
|---|---|
| `frontend/index.html` | 项目首页 / 导航入口（canvas 粒子背景动画） |
| `frontend/pages/taobao.html` | 淘宝首页：频道 Tab + 搜索 + 双12 促销条 + 商品瀑布流 |
| `frontend/pages/taobao-detail.html` | 商品详情：价格 / 销量 / 库存 / 加入购物车 |
| `frontend/pages/taobao-cart.html` | 购物车：数量增减 / 删除 / 合计 |
| `frontend/pages/taobao-login.html` | 登录 / 注册 |
| `frontend/pages/taobao-my.html` | 我的：用户信息 + 管理端首页地址 |
| `frontend/pages/taobao-video.html` | 视频频道：仿淘宝视频流（封面 + 点赞） |
| `frontend/pages/taobao-message.html` | 消息中心：物流 / 售后 / 活动 / 服务提醒 |
| `frontend/pages/database.html` | 数据库连接测试 |

### 管理端

| 页面 | 说明 |
|---|---|
| `frontend/pages/admin.html` | 管理端首页：统计概览 + 商品管理列表（PC 全宽） |

## 技术栈

HTML5 / CSS3 / 原生 JavaScript（ES6+）/ Node.js / Express / MySQL 8 / 本地 iconfont / AI 生成商品图

## 快速开始

双击根目录 `guan_start.bat` 一键启动（安装依赖、启动服务、打开浏览器）。

手动启动：

```bash
cd backend
npm install
# 在 backend/.env 中配置 DB_HOST / DB_USER / DB_PASSWORD / DB_NAME
npm start
# 浏览器访问 http://localhost:402/index.html
```

测试账号：`guan_user01` / `123456`

## 目录结构

```
frontend/            页面、样式、脚本、字体、图片
backend/             服务器、控制器、路由、数据库连接
docs/                数据库文档、接口文档、提示词记录
guan_start.bat       一键启动脚本
guanzhongyu_prompt.md  开发指令完整记录
backend/guan_database.md  建表与测试数据 SQL
backend/guan_interface.md 接口追加记录
项目规划.md          项目规划（页面、功能、接口、阶段计划）
```

## 文档

- [数据库文档](docs/database-doc.md)
- [接口文档](docs/api-doc.md)
- [提示词记录](docs/prompt-log.md)
- [项目规划](项目规划.md)

## 记录文件

- `guanzhongyu_prompt.md` — 开发指令记录（追加写入）
- `backend/guan_interface.md` — 接口记录（追加写入）
- `backend/guan_database.md` — 数据库操作记录（追加写入）
