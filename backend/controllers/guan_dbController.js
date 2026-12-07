/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 控制器层：MySQL 数据库连接测试接口
 * 接收前端提交的用户名/密码，尝试连接本机 MySQL 并检测目标数据库是否存在
 */
const mysql = require('mysql2/promise');

// 统一 JSON 响应格式 { code, msg, data }
async function guan_testConnection(req, res) {
  const guan_username = (req.body && req.body.username) || '';
  const guan_password = (req.body && req.body.password) || '';

  // 参数校验
  if (!guan_username || guan_password === '') {
    return res.json({
      code: 1,
      msg: '请输入用户名和密码',
      data: null
    });
  }

  let guan_conn = null;
  try {
    // 1. 不指定数据库先建立连接，验证用户名和密码
    guan_conn = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: guan_username,
      password: guan_password,
      connectTimeout: 5000,
      allowPublicKeyRetrieval: true
    });

    // 2. 检查目标数据库是否存在
    const guan_dbName = process.env.DB_NAME || 'guan_24002060402';
    const [guan_rows] = await guan_conn.query(
      'SELECT SCHEMA_NAME AS guan_schema FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?',
      [guan_dbName]
    );
    const guan_dbExists = guan_rows.length > 0;

    // 3. 数据库存在时统计各表数据量，作为连接成功后的回显信息
    let guan_tables = [];
    if (guan_dbExists) {
      const [guan_tableRows] = await guan_conn.query(
        `SELECT TABLE_NAME AS guan_table, TABLE_ROWS AS guan_rows
         FROM INFORMATION_SCHEMA.TABLES
         WHERE TABLE_SCHEMA = ?`,
        [guan_dbName]
      );
      guan_tables = guan_tableRows;
    }

    console.log(`[db-test] 连接成功：user=${guan_username}, db=${guan_dbName}, exists=${guan_dbExists}`);
    return res.json({
      code: 0,
      msg: '数据库连接成功',
      data: {
        user: guan_username,
        host: process.env.DB_HOST || 'localhost',
        database: guan_dbName,
        databaseExists: guan_dbExists,
        tables: guan_tables
      }
    });
  } catch (guan_err) {
    // 连接失败：把 MySQL 错误码翻译成可读提示
    console.error('[db-test] 连接失败：', guan_err.code || '', guan_err.message);
    let guan_msg = '数据库连接失败';
    if (guan_err.code === 'ER_ACCESS_DENIED_ERROR') {
      guan_msg = '连接失败：用户名或密码错误（拒绝访问）';
    } else if (guan_err.code === 'ECONNREFUSED') {
      guan_msg = '连接失败：MySQL 服务未启动或端口不可达';
    } else if (guan_err.code === 'ETIMEDOUT') {
      guan_msg = '连接失败：连接超时';
    } else if (guan_err.code === 'ER_BAD_DB_ERROR') {
      guan_msg = '连接失败：目标数据库不存在';
    }
    return res.json({
      code: 2,
      msg: guan_msg,
      data: { errorCode: guan_err.code || 'UNKNOWN', detail: guan_err.message }
    });
  } finally {
    if (guan_conn) {
      try { await guan_conn.end(); } catch (guan_e) { console.error('[db-test] 关闭连接出错：', guan_e.message); }
    }
  }
}

module.exports = { guan_testConnection };
