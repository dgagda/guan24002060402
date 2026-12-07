# guan_database.md — 数据库操作记录（按执行顺序追加，仅凭此文件可完整重建数据库）

## 2026-11-30

```sql
-- 创建数据库（utf8mb4）
CREATE DATABASE IF NOT EXISTS `guan_24002060402` DEFAULT CHARACTER SET utf8mb4;
```

说明：数据库连接测试通过（MySQL 8.0.30）。业务数据表尚未创建，建表及测试数据 INSERT 将在本文件按执行顺序追加。

## 2026-11-30（淘宝购物网页）

```sql
-- 创建 3 张业务表
CREATE TABLE IF NOT EXISTS `guan_users` (
  `guan_id` INT NOT NULL AUTO_INCREMENT,
  `guan_username` VARCHAR(50) NOT NULL,
  `guan_password` VARCHAR(64) NOT NULL COMMENT 'sha256',
  `guan_nickname` VARCHAR(50) NOT NULL DEFAULT '',
  `guan_created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`guan_id`),
  UNIQUE KEY `guan_uk_username` (`guan_username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `guan_products` (
  `guan_id` INT NOT NULL AUTO_INCREMENT,
  `guan_name` VARCHAR(100) NOT NULL,
  `guan_category` VARCHAR(20) NOT NULL,
  `guan_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `guan_sales` INT NOT NULL DEFAULT 0,
  `guan_stock` INT NOT NULL DEFAULT 0,
  `guan_image` VARCHAR(100) NOT NULL DEFAULT '',
  `guan_desc` VARCHAR(255) NOT NULL DEFAULT '',
  `guan_created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`guan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `guan_cart_items` (
  `guan_id` INT NOT NULL AUTO_INCREMENT,
  `guan_user_id` INT NOT NULL,
  `guan_product_id` INT NOT NULL,
  `guan_quantity` INT NOT NULL DEFAULT 1,
  `guan_created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`guan_id`),
  UNIQUE KEY `guan_uk_user_product` (`guan_user_id`,`guan_product_id`),
  CONSTRAINT `guan_fk_cart_user` FOREIGN KEY (`guan_user_id`) REFERENCES `guan_users`(`guan_id`),
  CONSTRAINT `guan_fk_cart_product` FOREIGN KEY (`guan_product_id`) REFERENCES `guan_products`(`guan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

```sql
-- 用户模拟数据 20 条（密码统一 123456 的 sha256：8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92）
INSERT INTO `guan_users` (`guan_username`,`guan_password`,`guan_nickname`) VALUES
('guan_user01','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','煜小宝'),
('guan_user02','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','小明同学'),
('guan_user03','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','桃子酱'),
('guan_user04','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','阿哲爱购物'),
('guan_user05','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','楠楠日记'),
('guan_user06','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','大海航行'),
('guan_user07','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','糖糖妈妈'),
('guan_user08','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','程序猿老王'),
('guan_user09','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','柠檬不酸'),
('guan_user10','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','追风少年'),
('guan_user11','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','小鹿乱撞'),
('guan_user12','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','咖啡不加糖'),
('guan_user13','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','喵呜小姐'),
('guan_user14','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','大熊折扣店'),
('guan_user15','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','橙子汽水'),
('guan_user16','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','夜跑达人'),
('guan_user17','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','书虫小谢'),
('guan_user18','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','萌新小白'),
('guan_user19','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','深巷买酒'),
('guan_user20','8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92','早安元气');

-- 商品模拟数据 20 条（5 类各 4 条：数码电子/服饰鞋包/家居日用/美妆个护/食品零食）
INSERT INTO `guan_products` (`guan_name`,`guan_category`,`guan_price`,`guan_sales`,`guan_stock`,`guan_image`,`guan_desc`) VALUES
('无线蓝牙耳机 Pro 半入耳降噪版','数码电子',299.00,15200,500,'guan_img_digital_01.jpg','主动降噪，36 小时长续航，蓝牙 5.3 稳定连接'),
('智能手表运动版 血氧心率监测','数码电子',599.00,8300,300,'guan_img_digital_02.jpg','1.8 英寸大屏，100+ 运动模式，14 天超长续航'),
('65W 氮化镓快充充电器 三口输出','数码电子',89.00,23000,1000,'guan_img_digital_02.jpg','笔记本手机两用，体积小发热低，出门一个就够'),
('便携重低音蓝牙音箱 防水户外款','数码电子',159.00,6700,400,'guan_img_digital_01.jpg','IPX7 防水，24 小时续航，低音澎湃适合露营'),
('男士连帽休闲卫衣 纯棉加绒','服饰鞋包',129.00,11500,800,'guan_img_clothes_01.jpg','320g 加绒面料，百搭版型，秋冬保暖首选'),
('女士宽松针织开衫 慵懒风','服饰鞋包',149.00,9800,600,'guan_img_clothes_01.jpg','软糯亲肤，通勤居家两相宜，多色可选'),
('轻便透气运动跑步鞋 缓震回弹','服饰鞋包',219.00,14000,700,'guan_img_clothes_02.jpg','网面透气鞋身，高弹中底，夜跑晨练都舒适'),
('简约大容量双肩包 15.6 英寸','服饰鞋包',99.00,18600,900,'guan_img_clothes_02.jpg','防泼水面料，独立电脑仓，学生党通勤款'),
('天然香薰蜡烛礼盒 大豆蜡','家居日用',69.00,5400,350,'guan_img_home_01.jpg','三款香味组合，燃烧约 40 小时，助眠氛围感'),
('316 不锈钢保温杯 500ml','家居日用',59.00,21000,1200,'guan_img_home_01.jpg','6 小时长效保温，一键开合，办公室必备'),
('可折叠塑料收纳箱 带滑轮','家居日用',39.00,16800,1500,'guan_img_home_02.jpg','承重 60kg，折叠不占地，换季衣物好帮手'),
('慢回弹记忆棉枕头 护颈款','家居日用',89.00,7600,500,'guan_img_home_02.jpg','人体工学曲线，透气面料，缓解颈椎压力'),
('玻尿酸保湿面霜 50g','美妆个护',159.00,12400,600,'guan_img_beauty_01.jpg','三层玻尿酸配方，上脸不黏腻，干皮亲妈'),
('氨基酸温和洁面乳 120ml','美妆个护',49.00,19700,1100,'guan_img_beauty_01.jpg','弱酸性配方，绵密泡沫，敏感肌也能用'),
('丝绒哑光口红三件套 礼盒装','美妆个护',129.00,8900,450,'guan_img_beauty_02.jpg','显白不挑皮，滋润不拔干，送人自用皆可'),
('声波电动牙刷套装 5 档模式','美妆个护',199.00,10600,550,'guan_img_beauty_02.jpg','42000 次/分钟声波震动，30 天续航含 4 刷头'),
('每日坚果大礼包 30 包混合装','食品零食',99.00,25600,2000,'guan_img_food_01.jpg','六种坚果果干科学配比，独立小包锁鲜'),
('无添加芒果干 500g 大袋装','食品零食',29.90,18300,1600,'guan_img_food_01.jpg','整果切片，酸甜软糯，办公室解馋零食'),
('中度烘焙手冲咖啡豆 454g','食品零食',79.00,4200,300,'guan_img_food_02.jpg','云南阿拉比卡，坚果可可风味，新鲜现烘'),
('芝士海苔脆片 8 袋装','食品零食',45.00,9200,800,'guan_img_food_02.jpg','夹心更浓郁，非油炸低卡，追剧必备小零食');

-- 购物车模拟数据 20 条（挂在 guan_user01/02/03 名下）
INSERT INTO `guan_cart_items` (`guan_user_id`,`guan_product_id`,`guan_quantity`) VALUES
(1,1,1),(1,3,2),(1,5,1),(1,7,3),(1,10,1),(1,13,2),(1,17,1),
(2,2,2),(2,6,1),(2,8,1),(2,11,4),(2,14,1),(2,16,2),(2,19,1),
(3,4,1),(3,9,2),(3,12,1),(3,15,1),(3,18,3),(3,20,1);
```

执行结果：3 张表创建成功，guan_users/guan_products/guan_cart_items 各 20 条数据。

## 2026-12-07（昵称修改）

```sql
-- 将测试账号 guan_user01 的昵称改为本人姓名
UPDATE `guan_users` SET `guan_nickname` = '管忠煜' WHERE `guan_username` = 'guan_user01';
```

执行结果：affectedRows = 1；查询确认 guan_user01 昵称为「管忠煜」。
