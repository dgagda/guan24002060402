/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 控制器层：用户接口（注册/登录），密码用 Node 内置 crypto sha256 简单哈希
 */
const crypto = require('crypto');
const guan_pool = require('../config/guan_db');

function guan_hashPassword(guan_password) {
  return crypto.createHash('sha256').update(guan_password).digest('hex');
}

// POST /api/register  body: { username, password }
async function guan_register(req, res) {
  const guan_username = ((req.body && req.body.username) || '').trim();
  const guan_password = (req.body && req.body.password) || '';

  if (!guan_username || !guan_password) {
    return res.json({ code: 1, msg: '请输入用户名和密码', data: null });
  }
  if (guan_username.length > 50 || guan_password.length > 64) {
    return res.json({ code: 1, msg: '用户名或密码过长', data: null });
  }

  try {
    // 检查用户名是否已存在
    const [guan_exists] = await guan_pool.query(
      'SELECT guan_id FROM guan_users WHERE guan_username = ?',
      [guan_username]
    );
    if (guan_exists.length > 0) {
      return res.json({ code: 1, msg: '用户名已存在，请直接登录', data: null });
    }

    // 插入新用户（昵称默认与用户名相同）
    const [guan_result] = await guan_pool.query(
      'INSERT INTO guan_users (guan_username, guan_password, guan_nickname) VALUES (?, ?, ?)',
      [guan_username, guan_hashPassword(guan_password), guan_username]
    );
    console.log(`[user] 注册成功：${guan_username} (id=${guan_result.insertId})`);
    return res.json({
      code: 0,
      msg: '注册成功',
      data: { userId: guan_result.insertId, userName: guan_username }
    });
  } catch (guan_err) {
    console.error('[user] 注册失败：', guan_err.message);
    return res.json({ code: 2, msg: '注册失败，请稍后重试', data: null });
  }
}

// POST /api/login  body: { username, password }
async function guan_login(req, res) {
  const guan_username = ((req.body && req.body.username) || '').trim();
  const guan_password = (req.body && req.body.password) || '';

  if (!guan_username || !guan_password) {
    return res.json({ code: 1, msg: '请输入用户名和密码', data: null });
  }

  try {
    const [guan_rows] = await guan_pool.query(
      'SELECT guan_id, guan_username, guan_nickname, guan_password FROM guan_users WHERE guan_username = ?',
      [guan_username]
    );
    if (guan_rows.length === 0 || guan_rows[0].guan_password !== guan_hashPassword(guan_password)) {
      console.log(`[user] 登录失败：${guan_username}（用户不存在或密码错误）`);
      return res.json({ code: 1, msg: '用户名或密码错误', data: null });
    }
    console.log(`[user] 登录成功：${guan_username} (id=${guan_rows[0].guan_id})`);
    return res.json({
      code: 0,
      msg: '登录成功',
      data: { userId: guan_rows[0].guan_id, userName: guan_rows[0].guan_nickname || guan_username }
    });
  } catch (guan_err) {
    console.error('[user] 登录失败：', guan_err.message);
    return res.json({ code: 2, msg: '登录失败，请稍后重试', data: null });
  }
}

// GET /api/user/profile?userId=1  查询用户最新昵称（用于「我的」页同步显示名）
async function guan_getProfile(req, res) {
  const guan_userId = parseInt(req.query.userId, 10);
  if (!Number.isInteger(guan_userId) || guan_userId <= 0) {
    return res.json({ code: 1, msg: '用户ID无效', data: null });
  }
  try {
    const [guan_rows] = await guan_pool.query(
      'SELECT guan_id, guan_username, guan_nickname FROM guan_users WHERE guan_id = ?',
      [guan_userId]
    );
    if (guan_rows.length === 0) {
      return res.json({ code: 1, msg: '用户不存在', data: null });
    }
    const guan_data = {
      userId: guan_rows[0].guan_id,
      userName: guan_rows[0].guan_nickname || guan_rows[0].guan_username
    };
    console.log('[user] 查询用户信息：', guan_data);
    return res.json({ code: 0, msg: 'ok', data: guan_data });
  } catch (guan_err) {
    console.error('[user] 查询用户信息失败：', guan_err.message);
    return res.json({ code: 2, msg: '查询失败，请稍后重试', data: null });
  }
}

module.exports = { guan_register, guan_login, guan_getProfile };
