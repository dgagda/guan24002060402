/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 控制器层：购物车接口（查/增/改数量/删），同一用户同一商品重复加购时数量累加
 */
const guan_pool = require('../config/guan_db');

// GET /api/cart?userId=x  查询某用户的购物车（JOIN 商品信息）
async function guan_listCart(req, res) {
  const guan_userId = parseInt(req.query.userId, 10);
  if (!Number.isInteger(guan_userId) || guan_userId <= 0) {
    return res.json({ code: 1, msg: '请先登录', data: null });
  }
  try {
    const [guan_rows] = await guan_pool.query(
      `SELECT c.guan_id, c.guan_product_id, c.guan_quantity,
              p.guan_name, p.guan_price, p.guan_image, p.guan_stock
       FROM guan_cart_items c
       JOIN guan_products p ON p.guan_id = c.guan_product_id
       WHERE c.guan_user_id = ?
       ORDER BY c.guan_created_at DESC`,
      [guan_userId]
    );
    console.log(`[cart] 查询成功：userId=${guan_userId}, 共 ${guan_rows.length} 条`);
    return res.json({ code: 0, msg: 'success', data: guan_rows });
  } catch (guan_err) {
    console.error('[cart] 查询失败：', guan_err.message);
    return res.json({ code: 2, msg: '购物车查询失败', data: null });
  }
}

// POST /api/cart  body: { userId, productId, quantity }  加入购物车（重复加购数量累加）
async function guan_addCart(req, res) {
  const guan_userId = parseInt(req.body && req.body.userId, 10);
  const guan_productId = parseInt(req.body && req.body.productId, 10);
  const guan_quantity = parseInt((req.body && req.body.quantity) || 1, 10);

  if (!Number.isInteger(guan_userId) || guan_userId <= 0) {
    return res.json({ code: 1, msg: '请先登录', data: null });
  }
  if (!Number.isInteger(guan_productId) || guan_productId <= 0 || !Number.isInteger(guan_quantity) || guan_quantity <= 0) {
    return res.json({ code: 1, msg: '商品参数不合法', data: null });
  }

  try {
    // 商品是否存在与库存校验
    const [guan_product] = await guan_pool.query(
      'SELECT guan_stock FROM guan_products WHERE guan_id = ?',
      [guan_productId]
    );
    if (guan_product.length === 0) {
      return res.json({ code: 1, msg: '商品不存在', data: null });
    }
    if (guan_quantity > guan_product[0].guan_stock) {
      return res.json({ code: 1, msg: '购买数量超过库存', data: null });
    }

    // 同一用户同一商品：数量累加；否则新增
    const [guan_result] = await guan_pool.query(
      `INSERT INTO guan_cart_items (guan_user_id, guan_product_id, guan_quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE guan_quantity = guan_quantity + VALUES(guan_quantity)`,
      [guan_userId, guan_productId, guan_quantity]
    );
    const guan_cartId = guan_result.insertId > 0 ? guan_result.insertId : null;
    console.log(`[cart] 加购成功：userId=${guan_userId}, productId=${guan_productId}, +${guan_quantity}`);
    return res.json({ code: 0, msg: '已加入购物车', data: { cartId: guan_cartId } });
  } catch (guan_err) {
    console.error('[cart] 加购失败：', guan_err.message);
    return res.json({ code: 2, msg: '加入购物车失败', data: null });
  }
}

// PUT /api/cart/:id  body: { quantity }  修改数量
async function guan_updateCart(req, res) {
  const guan_cartId = parseInt(req.params.id, 10);
  const guan_quantity = parseInt(req.body && req.body.quantity, 10);

  if (!Number.isInteger(guan_cartId) || guan_cartId <= 0) {
    return res.json({ code: 1, msg: '购物车条目 ID 不合法', data: null });
  }
  if (!Number.isInteger(guan_quantity) || guan_quantity <= 0) {
    return res.json({ code: 1, msg: '数量至少为 1', data: null });
  }

  try {
    const [guan_result] = await guan_pool.query(
      'UPDATE guan_cart_items SET guan_quantity = ? WHERE guan_id = ?',
      [guan_quantity, guan_cartId]
    );
    if (guan_result.affectedRows === 0) {
      return res.json({ code: 1, msg: '购物车条目不存在', data: null });
    }
    console.log(`[cart] 数量更新成功：cartId=${guan_cartId}, quantity=${guan_quantity}`);
    return res.json({ code: 0, msg: '数量已更新', data: { cartId: guan_cartId, quantity: guan_quantity } });
  } catch (guan_err) {
    console.error('[cart] 数量更新失败：', guan_err.message);
    return res.json({ code: 2, msg: '数量更新失败', data: null });
  }
}

// DELETE /api/cart/:id  删除购物车条目
async function guan_deleteCart(req, res) {
  const guan_cartId = parseInt(req.params.id, 10);
  if (!Number.isInteger(guan_cartId) || guan_cartId <= 0) {
    return res.json({ code: 1, msg: '购物车条目 ID 不合法', data: null });
  }
  try {
    const [guan_result] = await guan_pool.query(
      'DELETE FROM guan_cart_items WHERE guan_id = ?',
      [guan_cartId]
    );
    if (guan_result.affectedRows === 0) {
      return res.json({ code: 1, msg: '购物车条目不存在', data: null });
    }
    console.log(`[cart] 删除成功：cartId=${guan_cartId}`);
    return res.json({ code: 0, msg: '已删除', data: { deleteId: guan_cartId } });
  } catch (guan_err) {
    console.error('[cart] 删除失败：', guan_err.message);
    return res.json({ code: 2, msg: '删除失败', data: null });
  }
}

module.exports = { guan_listCart, guan_addCart, guan_updateCart, guan_deleteCart };
