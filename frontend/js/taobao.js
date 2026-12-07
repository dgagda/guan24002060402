/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 淘宝首页逻辑：搜索 + 分类筛选商品列表，渲染商品卡片（所有类名/变量 guan_ 开头）
 */
(function () {
  const guan_api = window.guan_common.GUAN_API_BASE;
  const guan_grid = document.getElementById('guan_product-grid');
  const guan_searchInput = document.getElementById('guan_search-input');
  const guan_searchBtn = document.getElementById('guan_search-btn');
  const guan_nav = document.getElementById('guan_category-nav');
  const guan_authArea = document.getElementById('guan_auth-area');

  let guan_keyword = '';
  let guan_category = '';

  // 页头登录区
  window.guan_common.guan_renderAuthArea(guan_authArea);

  // 渲染商品卡片
  function guan_renderProducts(guan_list) {
    if (guan_list.length === 0) {
      guan_grid.innerHTML = '<p class="guan-empty">没有找到相关商品，换个关键词试试～</p>';
      return;
    }
    guan_grid.innerHTML = guan_list.map(function (guan_p) {
      return (
        '<a class="guan-product-card" href="taobao-detail.html?id=' + guan_p.guan_id + '">' +
          '<div class="guan-card-media">' +
            '<img class="guan-card-img" src="' + window.guan_common.guan_imageUrl(guan_p.guan_image) + '" alt="' + guan_p.guan_name + '" />' +
          '</div>' +
          '<div class="guan-card-info">' +
            '<p class="guan-card-name">' + guan_p.guan_name + '</p>' +
            '<p class="guan-card-tags">' +
              '<span class="guan-tag guan-tag-tmall">天猫</span>' +
              '<span class="guan-tag guan-tag-cat">' + guan_p.guan_category + '</span>' +
            '</p>' +
            '<p class="guan-card-price"><span class="guan-price-symbol">¥</span>' +
              '<span class="guan-price-main">' + window.guan_common.guan_formatPrice(guan_p.guan_price) + '</span>' +
              '<span class="guan-price-after">优惠后</span></p>' +
            '<p class="guan-card-meta"><span>已售 ' + guan_p.guan_sales + '</span><span>包邮</span></p>' +
          '</div>' +
        '</a>'
      );
    }).join('');
  }

  // 拉取商品列表
  async function guan_loadProducts() {
    guan_grid.innerHTML = '<p class="guan-loading">商品加载中...</p>';
    const guan_query = [];
    if (guan_keyword) guan_query.push('keyword=' + encodeURIComponent(guan_keyword));
    if (guan_category) guan_query.push('category=' + encodeURIComponent(guan_category));
    const guan_url = guan_api + '/products' + (guan_query.length > 0 ? '?' + guan_query.join('&') : '');
    try {
      const guan_resp = await fetch(guan_url);
      const guan_json = await guan_resp.json();
      // 服务器返回的数据输出到控制台
      console.log('[taobao] 商品列表：', guan_json);
      if (guan_json.code === 0) {
        guan_renderProducts(guan_json.data);
      } else {
        guan_grid.innerHTML = '<p class="guan-empty">' + guan_json.msg + '</p>';
      }
    } catch (guan_err) {
      console.error('[taobao] 商品列表请求失败：', guan_err);
      guan_grid.innerHTML = '<p class="guan-empty">加载失败，请确认后端服务已启动（端口 402）</p>';
    }
  }

  // 搜索按钮
  guan_searchBtn.addEventListener('click', function () {
    guan_keyword = guan_searchInput.value.trim();
    guan_loadProducts();
  });
  // 回车搜索
  guan_searchInput.addEventListener('keydown', function (guan_e) {
    if (guan_e.key === 'Enter') {
      guan_keyword = guan_searchInput.value.trim();
      guan_loadProducts();
    }
  });

  // 分类切换
  guan_nav.addEventListener('click', function (guan_e) {
    const guan_btn = guan_e.target.closest('.guan-cat-btn');
    if (!guan_btn) return;
    guan_nav.querySelectorAll('.guan-cat-btn').forEach(function (guan_b) {
      guan_b.classList.remove('guan-cat-btn-active');
    });
    guan_btn.classList.add('guan-cat-btn-active');
    guan_category = guan_btn.getAttribute('data-guan-category');
    guan_loadProducts();
  });

  // 关闭悬浮消费券条
  const guan_couponBar = document.getElementById('guan_coupon-bar');
  const guan_couponClose = document.getElementById('guan_coupon-close');
  if (guan_couponBar && guan_couponClose) {
    guan_couponClose.addEventListener('click', function () {
      guan_couponBar.style.display = 'none';
    });
  }

  guan_loadProducts();
})();
