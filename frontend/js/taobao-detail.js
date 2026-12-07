/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 商品详情页逻辑：URL ?id= 取商品详情；加购时未登录跳登录页，已登录调 POST /api/cart
 */
(function () {
  const guan_api = window.guan_common.GUAN_API_BASE;
  const guan_wrap = document.getElementById('guan_detail-wrap');
  const guan_authArea = document.getElementById('guan_auth-area');

  window.guan_common.guan_renderAuthArea(guan_authArea);

  // 解析 URL 参数 id
  const guan_id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
  if (!Number.isInteger(guan_id) || guan_id <= 0) {
    guan_wrap.innerHTML = '<p class="guan-empty">商品 ID 不合法，请从首页进入</p>';
    return;
  }

  let guan_product = null;

  // 加载商品详情
  async function guan_loadDetail() {
    try {
      const guan_resp = await fetch(guan_api + '/products/' + guan_id);
      const guan_json = await guan_resp.json();
      console.log('[detail] 商品详情：', guan_json);
      if (guan_json.code !== 0) {
        guan_wrap.innerHTML = '<p class="guan-empty">' + guan_json.msg + '</p>';
        return;
      }
      guan_product = guan_json.data;
      guan_renderDetail();
    } catch (guan_err) {
      console.error('[detail] 详情请求失败：', guan_err);
      guan_wrap.innerHTML = '<p class="guan-empty">加载失败，请确认后端服务已启动（端口 402）</p>';
    }
  }

  // 渲染详情
  function guan_renderDetail() {
    const guan_p = guan_product;
    guan_wrap.innerHTML =
      '<div class="guan-detail-card">' +
        '<img class="guan-detail-img" src="' + window.guan_common.guan_imageUrl(guan_p.guan_image) + '" alt="' + guan_p.guan_name + '" />' +
        '<div class="guan-detail-info">' +
          '<h1 class="guan-detail-name">' + guan_p.guan_name + '</h1>' +
          '<p class="guan-detail-price"><span class="guan-price-symbol">¥</span>' +
            window.guan_common.guan_formatPrice(guan_p.guan_price) + '</p>' +
          '<p class="guan-detail-meta">分类：' + guan_p.guan_category + ' ｜ 已售 ' + guan_p.guan_sales +
            ' ｜ 库存 ' + guan_p.guan_stock + '</p>' +
          '<p class="guan-detail-desc">' + guan_p.guan_desc + '</p>' +
          '<div class="guan-detail-actions">' +
            '<button id="guan_add-cart-btn" class="guan-btn-add">加入购物车</button>' +
            '<a href="taobao-cart.html" class="guan-btn-cart">查看购物车</a>' +
          '</div>' +
          '<p id="guan_add-tip" class="guan-add-tip"></p>' +
        '</div>' +
      '</div>';

    document.getElementById('guan_add-cart-btn').addEventListener('click', guan_addToCart);
  }

  // 加入购物车
  async function guan_addToCart() {
    const guan_tip = document.getElementById('guan_add-tip');
    const guan_user = window.guan_common.guan_getLoginUser();

    // 未登录：跳登录页并携带回跳地址
    if (!guan_user) {
      console.log('[detail] 未登录，跳转登录页');
      window.guan_common.guan_goLogin('taobao-detail.html?id=' + guan_id);
      return;
    }

    try {
      const guan_resp = await fetch(guan_api + '/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: guan_user.userId, productId: guan_id, quantity: 1 })
      });
      const guan_json = await guan_resp.json();
      console.log('[detail] 加购返回：', guan_json);
      if (guan_json.code === 0) {
        guan_tip.textContent = '✅ 已加入购物车';
        guan_tip.style.color = '#2a9d5c';
      } else {
        guan_tip.textContent = '❌ ' + guan_json.msg;
        guan_tip.style.color = '#e5444a';
      }
    } catch (guan_err) {
      console.error('[detail] 加购请求失败：', guan_err);
      guan_tip.textContent = '❌ 请求失败，请确认后端服务已启动';
      guan_tip.style.color = '#e5444a';
    }
  }

  guan_loadDetail();
})();
