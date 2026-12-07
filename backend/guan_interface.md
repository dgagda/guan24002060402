# guan_interface.md — 接口记录（追加写入，禁止覆盖）

## 2026-11-30

- 接口路径：`/api/hello`
- HTTP 方法：GET
- 请求参数：无
- 响应格式（JSON 示例）：
```json
{
  "code": 0,
  "msg": "success",
  "data": {
    "studentId": "24002060402",
    "name": "管忠煜"
  }
}
```
- 修改时间：2026-11-30

## 2026-12-03（淘宝购物网页接口）

| 接口 | 方法 | 参数 | 响应 data |
|---|---|---|---|
| /api/products | GET | query: keyword（名称模糊）、category（分类筛选） | 商品数组，按 guan_sales DESC |
| /api/products/:id | GET | 路径参数商品 ID | 单个商品对象 |
| /api/register | POST | body: username、password | {userId, userName}；重名 code:1 |
| /api/login | POST | body: username、password | {userId, userName}；密码 sha256 比对 |
| /api/cart | GET | query: userId | 购物车数组（JOIN 商品名/价/图/库存） |
| /api/cart | POST | body: userId、productId、quantity | {cartId}；重复加购数量累加 |
| /api/cart/:id | PUT | body: quantity | {cartId, quantity} |
| /api/cart/:id | DELETE | 路径参数 | {deleteId} |

统一响应格式 { code: 0 成功 / 非 0 失败, msg, data }；控制器：guan_productController.js、guan_userController.js、guan_cartController.js。
接口实测：搜索"耳机"返回 1 条；分类"食品零食"返回 4 条；guan_user01/123456 登录成功；错误密码返回"用户名或密码错误"；购物车增/改/删均通过。

## 2026-12-03（管理端接口）

| 接口 | 方法 | 参数 | 响应 data |
|---|---|---|---|
| /api/admin/stats | GET | 无 | { guan_productCount, guan_userCount, guan_cartCount, guan_cartQuantity, guan_categoryCount } |

控制器：guan_adminController.js。实测返回：商品 20 / 用户 20 / 购物车条目 20 / 商品件数 32 / 分类 5。

## 2026-12-07（用户信息同步接口）

| 接口 | 方法 | 参数 | 响应 data |
|---|---|---|---|
| /api/user/profile | GET | query: userId | { userId, userName }（userName 优先取昵称） |

实测：userId=1 返回 userName=管忠煜；「我的」页加载时调用该接口并更新 localStorage 与页头显示。
