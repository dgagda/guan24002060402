<!-- 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-14 | 大模型：DeepSeek-V4.1-Flash -->
# 24002060402-管忠煜 · 淘宝网站的模仿与制作

仿淘宝购物链路的全栈课程项目：原生 HTML/CSS/JS 前端 + Node.js/Express 后端 + MySQL 8 数据库，前后端分离，所有资源本地化（无 CDN、无前端框架）。

## 快速开始

| 入口 | 地址 / 文件 |
|---|---|
| 一键启动（推荐） | [guan_start.bat](guan_start.bat)（自动装依赖、启动后端、打开浏览器） |
| 本地首页 | http://localhost:402/index.html （需先启动后端，端口固定 402） |
| 在线静态预览 | https://dgagda.github.io/guan24002060402/ （GitHub Pages 仅静态托管，无法连接本地 MySQL） |
| 测试账号 | `guan_user01` / `123456` |

手动启动：

```bash
cd backend
npm install        # 首次运行
npm start          # 等价于 node server.js
```

数据库凭据在 [backend/.env](backend/.env)，建库与测试数据 SQL 见 [backend/guan_database.md](backend/guan_database.md)。

---

## 一、页面速查（一键跳转）

| 页面 | HTML | 样式 | 脚本 |
|---|---|---|---|
| 项目首页 / 导航 | [frontend/index.html](frontend/index.html) | [css/style.css](frontend/css/style.css) | [js/main.js](frontend/js/main.js) |
| 淘宝首页（商品列表） | [pages/taobao.html](frontend/pages/taobao.html) | [css/taobao.css](frontend/css/taobao.css)、[css/taobao-mobile.css](frontend/css/taobao-mobile.css) | [js/taobao-common.js](frontend/js/taobao-common.js)、[js/taobao.js](frontend/js/taobao.js) |
| 商品详情 | [pages/taobao-detail.html](frontend/pages/taobao-detail.html) | [css/taobao-detail.css](frontend/css/taobao-detail.css) | [js/taobao-common.js](frontend/js/taobao-common.js)、[js/taobao-detail.js](frontend/js/taobao-detail.js) |
| 购物车 | [pages/taobao-cart.html](frontend/pages/taobao-cart.html) | [css/taobao-cart.css](frontend/css/taobao-cart.css) | [js/taobao-common.js](frontend/js/taobao-common.js)、[js/taobao-cart.js](frontend/js/taobao-cart.js) |
| 登录 / 注册 | [pages/taobao-login.html](frontend/pages/taobao-login.html) | [css/taobao-login.css](frontend/css/taobao-login.css) | [js/taobao-common.js](frontend/js/taobao-common.js)、[js/taobao-login.js](frontend/js/taobao-login.js) |
| 我的淘宝 | [pages/taobao-my.html](frontend/pages/taobao-my.html) | [css/taobao-my.css](frontend/css/taobao-my.css) | [js/taobao-common.js](frontend/js/taobao-common.js)、[js/taobao-my.js](frontend/js/taobao-my.js) |
| 视频频道 | [pages/taobao-video.html](frontend/pages/taobao-video.html) | [css/taobao-community.css](frontend/css/taobao-community.css) | 页面内联脚本 |
| 消息中心 | [pages/taobao-message.html](frontend/pages/taobao-message.html) | [css/taobao-community.css](frontend/css/taobao-community.css) | 页面内联脚本 |
| 管理端首页 | [pages/admin.html](frontend/pages/admin.html) | [css/admin.css](frontend/css/admin.css) | [js/admin.js](frontend/js/admin.js) |
| 数据库连接测试 | [pages/database.html](frontend/pages/database.html) | [css/database.css](frontend/css/database.css) | [js/database.js](frontend/js/database.js) |

静态资源：[frontend/images/](frontend/images/)（AI 生成商品图）、[frontend/fonts/](frontend/fonts/)（iconfont 图标字体）。

---

## 二、接口速查（一键跳转）

统一前缀 `/api`，统一返回 `{ code, msg, data }`。挂载与托管逻辑见 [backend/server.js#L11-L28](backend/server.js#L11-L28)，路由总表见 [backend/routes/guan_routes.js](backend/routes/guan_routes.js)。

| 方法 | 路径 | 功能 | 路由定义 | 控制器实现 |
|---|---|---|---|---|
| GET | `/api/hello` | 连通性测试 | [guan_routes.js#L14](backend/routes/guan_routes.js#L14) | [guan_helloController.js](backend/controllers/guan_helloController.js) |
| POST | `/api/db/connect` | 数据库连接测试 | [guan_routes.js#L17](backend/routes/guan_routes.js#L17) | [guan_dbController.js#L9](backend/controllers/guan_dbController.js#L9) |
| GET | `/api/products` | 商品列表（keyword / category） | [guan_routes.js#L20](backend/routes/guan_routes.js#L20) | [guan_productController.js#L8](backend/controllers/guan_productController.js#L8) |
| GET | `/api/products/:id` | 商品详情 | [guan_routes.js#L21](backend/routes/guan_routes.js#L21) | [guan_productController.js#L38](backend/controllers/guan_productController.js#L38) |
| POST | `/api/register` | 用户注册 | [guan_routes.js#L24](backend/routes/guan_routes.js#L24) | [guan_userController.js#L13](backend/controllers/guan_userController.js#L13) |
| POST | `/api/login` | 用户登录 | [guan_routes.js#L25](backend/routes/guan_routes.js#L25) | [guan_userController.js#L52](backend/controllers/guan_userController.js#L52) |
| GET | `/api/user/profile` | 查询用户信息 | [guan_routes.js#L26](backend/routes/guan_routes.js#L26) | [guan_userController.js#L82](backend/controllers/guan_userController.js#L82) |
| GET | `/api/cart` | 购物车列表 | [guan_routes.js#L29](backend/routes/guan_routes.js#L29) | [guan_cartController.js#L8](backend/controllers/guan_cartController.js#L8) |
| POST | `/api/cart` | 加入购物车 | [guan_routes.js#L30](backend/routes/guan_routes.js#L30) | [guan_cartController.js#L32](backend/controllers/guan_cartController.js#L32) |
| PUT | `/api/cart/:id` | 修改数量 | [guan_routes.js#L31](backend/routes/guan_routes.js#L31) | [guan_cartController.js#L74](backend/controllers/guan_cartController.js#L74) |
| DELETE | `/api/cart/:id` | 删除条目 | [guan_routes.js#L32](backend/routes/guan_routes.js#L32) | [guan_cartController.js#L102](backend/controllers/guan_cartController.js#L102) |
| GET | `/api/admin/stats` | 管理端统计概览 | [guan_routes.js#L35](backend/routes/guan_routes.js#L35) | [guan_adminController.js#L7](backend/controllers/guan_adminController.js#L7) |

接口文档：[docs/api-doc.md](docs/api-doc.md)；接口追加记录：[backend/guan_interface.md](backend/guan_interface.md)。

---

## 三、动画与交互代码位置

| 效果 | 代码位置 | 说明 |
|---|---|---|
| canvas 粒子背景动画 | [frontend/js/main.js#L5-L115](frontend/js/main.js#L5-L115) | 首页全屏粒子 + 连线 + 鼠标交互，`requestAnimationFrame` 驱动 |
| 粒子生成与参数 | [main.js#L21-L32](frontend/js/main.js#L21-L32) | 70 个粒子，速度/半径随机 |
| 粒子间连线 | [main.js#L58-L75](frontend/js/main.js#L58-L75) | 距离 130px 内按距离衰减透明度 |
| 鼠标高亮与连线 | [main.js#L51-L56](frontend/js/main.js#L51-L56)、[main.js#L102-L110](frontend/js/main.js#L102-L110) | 鼠标位置圆点 + 180px 内连线 |
| 商品卡片悬停上浮 | [frontend/css/taobao.css#L162-L170](frontend/css/taobao.css#L162-L170) | `translateY(-3px)` + 橙色阴影过渡 |
| 分类胶囊按钮过渡 | [frontend/css/taobao.css#L135](frontend/css/taobao.css#L135) | 边框、文字色 0.15s 过渡 |
| 底部 5 项 Tab 固定 | [frontend/css/taobao-mobile.css#L8](frontend/css/taobao-mobile.css#L8) | `position: fixed` 贴底 |
| 悬浮消费券条 | [frontend/css/taobao.css#L322](frontend/css/taobao.css#L322) | 固定定位、居中限宽，可关闭（[taobao.js#L98-L104](frontend/js/taobao.js#L98-L104)） |
| 首页毛玻璃卡片 / 导航悬停 | [frontend/css/style.css#L119](frontend/css/style.css#L119)、[style.css#L143-L160](frontend/css/style.css#L143-L160) | `backdrop-filter: blur`、hover 位移与描边 |
| 按钮渐变与悬停 | [frontend/css/database.css#L113-L131](frontend/css/database.css#L113-L131) | 连接测试按钮位移、阴影、禁用态 |
| 商品异步搜索 / 分类筛选 | [frontend/js/taobao.js#L50-L95](frontend/js/taobao.js#L50-L95) | fetch 接口后重渲染，结果打印控制台 |
| 登录态保存与页头渲染 | [frontend/js/taobao-common.js#L7-L62](frontend/js/taobao-common.js#L7-L62) | localStorage + 公共页头登录区 |
| 加入购物车交互 | [frontend/js/taobao-detail.js](frontend/js/taobao-detail.js) | 未登录跳登录页，登录后写库 |
| 购物车增删改与合计 | [frontend/js/taobao-cart.js](frontend/js/taobao-cart.js) | 数量增减、删除、小计/合计实时计算 |
| 消息中心清除未读 | [frontend/pages/taobao-message.html](frontend/pages/taobao-message.html) | 清除角标并同步底部 Tab 角标 |
| 管理端统计与表格 | [frontend/js/admin.js](frontend/js/admin.js) | 统计卡片 + 20 条商品表格渲染 |
| 数据库连接测试交互 | [frontend/js/database.js](frontend/js/database.js) | 表单提交、成功/失败提示、控制台输出 |

---

## 四、项目结构与技术栈

```
frontend/            页面（pages/）、样式（css/）、脚本（js/）、图片（images/）、图标字体（fonts/）
backend/             server.js、routes/、controllers/、config/、.env、package.json
docs/                数据库文档、接口文档、提示词记录
font/                iconfont 原始下载文件
guan_start.bat       一键启动脚本
guanzhongyu_prompt.md  开发指令完整记录（追加写入）
项目规划.md          项目规划（页面、功能、接口、阶段计划）
```

- 前端：HTML5 / CSS3 / 原生 JavaScript（ES6），fetch 调接口，不使用框架
- 后端：Node.js + Express，RESTful + MVC，`express.static` 托管 `frontend/`，端口 **402**
- 数据库：MySQL 8，库名 `guan_24002060402`，mysql2 连接池（[backend/config/guan_db.js#L7-L15](backend/config/guan_db.js#L7-L15)）
- 图标：iconfont 本地字体；图片：AI 生成并本地存放

### 数据表（每表 20 条模拟数据）

| 表名 | 说明 | 字段要点 |
|---|---|---|
| `guan_products` | 商品表 | 名称、分类、价格、销量、库存、图片、描述 |
| `guan_users` | 用户表 | 用户名、sha256 密码、昵称、注册时间 |
| `guan_cart_items` | 购物车表 | 用户 ID、商品 ID、数量、加入时间 |

建表与测试数据：[backend/guan_database.md](backend/guan_database.md)；数据库文档：[docs/database-doc.md](docs/database-doc.md)。

---

## 五、文档与记录

| 文档 | 说明 |
|---|---|
| [README.md](README.md) | 本文件，项目总览与代码跳转 |
| [项目规划.md](项目规划.md) | 页面结构、功能模块、接口设计、阶段计划 |
| [docs/database-doc.md](docs/database-doc.md) | 数据库设计文档 |
| [docs/api-doc.md](docs/api-doc.md) | 接口文档 |
| [docs/prompt-log.md](docs/prompt-log.md) | 提示词记录（整理版） |
| [guanzhongyu_prompt.md](guanzhongyu_prompt.md) | 开发指令完整记录（每次追加） |
| [backend/guan_database.md](backend/guan_database.md) | 建表 / 改表 / 测试数据 SQL（追加） |
| [backend/guan_interface.md](backend/guan_interface.md) | 接口追加记录 |
| [AGENTS.md](AGENTS.md) | 项目开发规则（命名、注释、记录约定） |
