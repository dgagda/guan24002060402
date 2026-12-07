/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 路由层：所有接口以 /api/ 为前缀（在 server.js 中统一挂载）
 */
const express = require('express');
const guan_router = express.Router();
const guan_helloController = require('../controllers/guan_helloController');
const guan_dbController = require('../controllers/guan_dbController');
const guan_productController = require('../controllers/guan_productController');
const guan_userController = require('../controllers/guan_userController');
const guan_cartController = require('../controllers/guan_cartController');
const guan_adminController = require('../controllers/guan_adminController');

guan_router.get('/hello', guan_helloController.guan_hello);

// 数据库连接测试（POST：用户名 + 密码）
guan_router.post('/db/connect', guan_dbController.guan_testConnection);

// 商品（列表搜索/分类筛选 + 详情）
guan_router.get('/products', guan_productController.guan_listProducts);
guan_router.get('/products/:id', guan_productController.guan_getProduct);

// 用户（注册/登录）
guan_router.post('/register', guan_userController.guan_register);
guan_router.post('/login', guan_userController.guan_login);
guan_router.get('/user/profile', guan_userController.guan_getProfile);

// 购物车（查/增/改数量/删）
guan_router.get('/cart', guan_cartController.guan_listCart);
guan_router.post('/cart', guan_cartController.guan_addCart);
guan_router.put('/cart/:id', guan_cartController.guan_updateCart);
guan_router.delete('/cart/:id', guan_cartController.guan_deleteCart);

// 管理端（统计概览）
guan_router.get('/admin/stats', guan_adminController.guan_getStats);

module.exports = guan_router;
