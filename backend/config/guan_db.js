/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * MySQL 连接池：凭据全部来自 backend/.env（DB_USER / DB_PASSWORD / DB_HOST / DB_NAME）
 */
const mysql = require('mysql2/promise');

const guan_pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true
});

module.exports = guan_pool;
