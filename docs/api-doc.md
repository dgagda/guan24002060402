# 接口文档（阶段二）

- 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash
- 服务地址：`http://localhost:402`，统一前缀 `/api`
- 实测工具：浏览器 fetch / PowerShell Invoke-RestMethod

## 一、统一响应格式

```json
{ "code": 0, "msg": "ok", "data": {} }
```

- `code = 0` 成功，非 0 失败（1 业务失败 / 500 服务器错误）
- 所有响应与错误同时输出到后端控制台，前端 console 打印返回数据

## 二、接口清单

| # | 接口 | 方法 | 说明 |
|---|---|---|---|
| 1 | /api/hello | GET | 服务连通性测试 |
| 2 | /api/db/connect | POST | 数据库连接测试 |
| 3 | /api/products | GET | 商品列表（搜索 + 分类筛选） |
| 4 | /api/products/:id | GET | 商品详情 |
| 5 | /api/register | POST | 用户注册 |
| 6 | /api/login | POST | 用户登录 |
| 7 | /api/cart | GET | 购物车列表 |
| 8 | /api/cart | POST | 加入购物车 |
| 9 | /api/cart/:id | PUT | 修改购物车数量 |
| 10 | /api/cart/:id | DELETE | 删除购物车条目 |
| 11 | /api/admin/stats | GET | 管理端统计概览 |
| 12 | /api/user/profile | GET | 查询用户最新昵称（我的页同步） |

## 三、详细定义与实测结果

### 3.1 GET /api/products

- Query：`keyword`（可选，名称模糊）、`category`（可选，精确分类）
- 响应示例：

```json
{ "code": 0, "msg": "ok", "data": [ { "guan_id": 1, "guan_name": "无线蓝牙耳机 Pro 半入耳降噪版", "guan_category": "数码电子", "guan_price": "299.00", "guan_sales": 15200, "guan_stock": 500, "guan_image": "guan_img_digital_01.jpg" } ] }
```

- 排序：`guan_sales DESC`
- 实测：无参 20 条；`category=食品零食` 4 条；`keyword=耳机` 1 条

### 3.2 GET /api/products/:id

- 路径参数：商品 ID
- 响应：单个商品完整字段（含 guan_desc）；不存在时 `code=1`
- 实测：id=1 返回耳机商品，`code=0`

### 3.3 POST /api/register

- Body：`{ "username": "guan_user21", "password": "123456", "nickname": "新用户" }`
- 成功：`{ "code": 0, "msg": "注册成功", "data": { "userId": 21, "userName": "guan_user21" } }`
- 用户名重复：`code=1, msg="用户名已存在"`；密码入库前做 SHA-256

### 3.4 POST /api/login

- Body：`{ "username": "guan_user01", "password": "123456" }`
- 成功：`{ "code": 0, "msg": "登录成功", "data": { "userId": 1, "userName": "煜小宝" } }`
- 失败：`code=1, msg="用户名或密码错误"`
- 实测：guan_user01/123456 登录成功；错误密码被拒

### 3.5 GET /api/cart?userId=1

- 联表返回商品名称、价格、图片、库存
- 响应示例：

```json
{ "code": 0, "msg": "ok", "data": [ { "guan_id": 1, "guan_product_id": 1, "guan_name": "无线蓝牙耳机 Pro 半入耳降噪版", "guan_price": "299.00", "guan_image": "guan_img_digital_01.jpg", "guan_quantity": 1 } ] }
```

- 实测：userId=1 返回 7 条

### 3.6 POST /api/cart

- Body：`{ "userId": 1, "productId": 1, "quantity": 1 }`
- 已存在则数量累加；成功返回 `{ "code": 0, "msg": "已加入购物车", "data": { "cartId": 1 } }`

### 3.7 PUT /api/cart/:id

- Body：`{ "quantity": 3 }`
- 成功：`{ "code": 0, "msg": "数量已更新", "data": { "cartId": 1, "quantity": 3 } }`
- 实测：数量 1→3 成功

### 3.8 DELETE /api/cart/:id

- 成功：`{ "code": 0, "msg": "已删除", "data": { "deleteId": 1 } }`
- 实测：删除后列表条数减 1

### 3.9 POST /api/db/connect

- Body：`{ "host": "localhost", "user": "root", "password": "060502" }`
- 成功：`{ "code": 0, "msg": "数据库连接成功", "data": { "host": "localhost", "user": "root", "database": "guan_24002060402", "tables": [...] } }`
- 失败：`code=1`，含 MySQL 错误码中文翻译（如 ER_ACCESS_DENIED_ERROR → 用户名或密码错误）

### 3.10 GET /api/admin/stats

- 响应示例：

```json
{ "code": 0, "msg": "统计成功", "data": { "guan_productCount": 20, "guan_userCount": 20, "guan_cartCount": 20, "guan_cartQuantity": 32, "guan_categoryCount": 5 } }
```

- 实测：与数据库实际数据一致

### 3.11 GET /api/user/profile?userId=1

- 响应：`{ "code": 0, "msg": "ok", "data": { "userId": 1, "userName": "管忠煜" } }`
- 用途：「我的」页加载时同步数据库中的最新昵称，避免 localStorage 缓存旧名字
- 实测：userId=1 返回昵称「管忠煜」

## 四、测试记录

- 2026-12-03：商品列表/搜索/分类、详情、登录、购物车增改删全部实测通过
- 2026-12-03：管理端统计接口实测通过
- 2026-12-07：接口文档整理，字段与实际响应核对完成
