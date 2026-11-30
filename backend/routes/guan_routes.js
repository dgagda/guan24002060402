/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 路由层：所有接口以 /api/ 为前缀（在 server.js 中统一挂载）
 */
const express = require('express');
const guan_router = express.Router();
const guan_helloController = require('../controllers/guan_helloController');

guan_router.get('/hello', guan_helloController.guan_hello);

module.exports = guan_router;
