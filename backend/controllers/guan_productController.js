/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 控制器层：商品接口（列表搜索/分类筛选 + 详情），统一 JSON 响应格式 { code, msg, data }
 */
const guan_pool = require('../config/guan_db');

// GET /api/products?keyword=xx&category=xx  商品列表：关键词模糊搜索 + 分类筛选，按销量倒序
async function guan_listProducts(req, res) {
  const guan_keyword = (req.query.keyword || '').trim();
  const guan_category = (req.query.category || '').trim();

  try {
    const guan_conditions = [];
    const guan_params = [];
    if (guan_keyword) {
      guan_conditions.push('guan_name LIKE ?');
      guan_params.push(`%${guan_keyword}%`);
    }
    if (guan_category) {
      guan_conditions.push('guan_category = ?');
      guan_params.push(guan_category);
    }
    const guan_where = guan_conditions.length > 0 ? 'WHERE ' + guan_conditions.join(' AND ') : '';
    const [guan_rows] = await guan_pool.query(
      `SELECT guan_id, guan_name, guan_category, guan_price, guan_sales, guan_stock, guan_image, guan_desc
       FROM guan_products ${guan_where} ORDER BY guan_sales DESC`,
      guan_params
    );
    console.log(`[products] 列表查询成功：keyword=${guan_keyword}, category=${guan_category}, 共 ${guan_rows.length} 条`);
    return res.json({ code: 0, msg: 'success', data: guan_rows });
  } catch (guan_err) {
    console.error('[products] 列表查询失败：', guan_err.message);
    return res.json({ code: 2, msg: '商品列表查询失败', data: null });
  }
}

// GET /api/products/:id  商品详情
async function guan_getProduct(req, res) {
  const guan_id = parseInt(req.params.id, 10);
  if (!Number.isInteger(guan_id) || guan_id <= 0) {
    return res.json({ code: 1, msg: '商品 ID 不合法', data: null });
  }
  try {
    const [guan_rows] = await guan_pool.query(
      'SELECT guan_id, guan_name, guan_category, guan_price, guan_sales, guan_stock, guan_image, guan_desc FROM guan_products WHERE guan_id = ?',
      [guan_id]
    );
    if (guan_rows.length === 0) {
      return res.json({ code: 1, msg: '商品不存在', data: null });
    }
    console.log(`[products] 详情查询成功：id=${guan_id}`);
    return res.json({ code: 0, msg: 'success', data: guan_rows[0] });
  } catch (guan_err) {
    console.error('[products] 详情查询失败：', guan_err.message);
    return res.json({ code: 2, msg: '商品详情查询失败', data: null });
  }
}

module.exports = { guan_listProducts, guan_getProduct };
