# 数据库文档（阶段二）

- 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash
- 数据库：MySQL 8.0（库名 `guan_24002060402`，字符集 utf8mb4）
- 连接配置：`backend/.env`（DB_HOST / DB_USER / DB_PASSWORD / DB_NAME），连接池 `backend/config/guan_db.js`
- 完整建表与测试数据 SQL：`backend/guan_database.md`（本文件仅描述结构与关系）

## 一、实体关系

```
guan_users (1) ────< guan_cart_items >──── (1) guan_products
   用户                     购物车条目                  商品
```

- 一个用户可有多条购物车记录；一个商品可出现在多个用户的购物车中
- `guan_cart_items` 对 (guan_user_id, guan_product_id) 建唯一键，重复加购时累加数量

## 二、表结构

### 2.1 用户表 guan_users

| 字段 | 类型 | 约束 | 说明 |
|---|---|---|---|
| guan_id | INT | PK, AUTO_INCREMENT | 用户 ID |
| guan_username | VARCHAR(50) | NOT NULL, UNIQUE | 登录用户名 |
| guan_password | VARCHAR(64) | NOT NULL | 密码 SHA-256 摘要 |
| guan_nickname | VARCHAR(50) | NOT NULL, DEFAULT '' | 昵称 |
| guan_created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 注册时间 |

数据量：20 条（guan_user01 ~ guan_user20，密码均为 123456）

### 2.2 商品表 guan_products

| 字段 | 类型 | 约束 | 说明 |
|---|---|---|---|
| guan_id | INT | PK, AUTO_INCREMENT | 商品 ID |
| guan_name | VARCHAR(100) | NOT NULL | 商品名称 |
| guan_category | VARCHAR(20) | NOT NULL | 分类（5 类） |
| guan_price | DECIMAL(10,2) | NOT NULL, DEFAULT 0.00 | 售价 |
| guan_sales | INT | NOT NULL, DEFAULT 0 | 销量 |
| guan_stock | INT | NOT NULL, DEFAULT 0 | 库存 |
| guan_image | VARCHAR(100) | NOT NULL, DEFAULT '' | 本地图片文件名 |
| guan_desc | VARCHAR(255) | NOT NULL, DEFAULT '' | 商品描述 |
| guan_created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 上架时间 |

数据量：20 条；分类：数码电子 / 服饰鞋包 / 家居日用 / 美妆个护 / 食品零食（各 4 条）

### 2.3 购物车表 guan_cart_items

| 字段 | 类型 | 约束 | 说明 |
|---|---|---|---|
| guan_id | INT | PK, AUTO_INCREMENT | 条目 ID |
| guan_user_id | INT | NOT NULL, FK → guan_users.guan_id | 所属用户 |
| guan_product_id | INT | NOT NULL, FK → guan_products.guan_id | 商品 |
| guan_quantity | INT | NOT NULL, DEFAULT 1 | 数量 |
| guan_created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 加入时间 |

唯一键：`guan_uk_user_product (guan_user_id, guan_product_id)`
数据量：20 条（user01 7 条 / user02 7 条 / user03 6 条）

## 三、建库与验证

```sql
CREATE DATABASE IF NOT EXISTS `guan_24002060402` DEFAULT CHARACTER SET utf8mb4;
```

验证结果（2026-12-03 实测）：`SHOW TABLES` 返回 3 张表；商品 20 条、用户 20 条、购物车 20 条；
管理端统计接口返回 `guan_productCount=20, guan_userCount=20, guan_cartCount=20, guan_cartQuantity=32, guan_categoryCount=5`。

## 四、说明

- 本项目按课程"路径A"以 MySQL 实现（此前已按用户要求选定 MySQL，非 SQLite）
- 密码统一存储 SHA-256 摘要，不存明文
- 所有表名、字段名以 `guan_` 开头，符合命名规范
