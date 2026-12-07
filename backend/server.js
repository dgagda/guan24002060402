/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 后端入口：Express + CORS + express.static 托管 frontend/，端口固定 402
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const guan_routes = require('./routes/guan_routes');

const guan_app = express();
const guan_port = process.env.PORT || 402;

// 支持所有跨域访问
guan_app.use(cors());

// 解析 JSON 请求体（数据库连接测试等 POST 接口需要）
guan_app.use(express.json());

// RESTful 接口统一挂载在 /api/ 前缀下
guan_app.use('/api', guan_routes);

// 托管前端静态页面
guan_app.use(express.static(path.join(__dirname, '..', 'frontend')));

guan_app.listen(guan_port, () => {
  console.log(`Server running at http://localhost:${guan_port}`);
});
