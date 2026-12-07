/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
 * 管理端统计：商品总数 / 用户总数 / 购物车条目与件数 / 商品分类数
 */
const guan_pool = require('../config/guan_db');

async function guan_getStats(req, res) {
  try {
    const [[guan_products]] = await guan_pool.query(
      'SELECT COUNT(*) AS guan_count FROM guan_products'
    );
    const [[guan_users]] = await guan_pool.query(
      'SELECT COUNT(*) AS guan_count FROM guan_users'
    );
    const [[guan_cart]] = await guan_pool.query(
      'SELECT COUNT(*) AS guan_count, COALESCE(SUM(guan_quantity), 0) AS guan_total_quantity FROM guan_cart_items'
    );
    const [[guan_categories]] = await guan_pool.query(
      'SELECT COUNT(DISTINCT guan_category) AS guan_count FROM guan_products'
    );

    const guan_data = {
      guan_productCount: guan_products.guan_count,
      guan_userCount: guan_users.guan_count,
      guan_cartCount: guan_cart.guan_count,
      guan_cartQuantity: Number(guan_cart.guan_total_quantity),
      guan_categoryCount: guan_categories.guan_count
    };
    console.log('[admin] 统计结果：', guan_data);
    return res.json({ code: 0, msg: '统计成功', data: guan_data });
  } catch (guan_err) {
    console.error('[admin] 统计失败：', guan_err);
    return res.status(500).json({ code: 1, msg: '统计失败：' + guan_err.message, data: null });
  }
}

module.exports = { guan_getStats };
