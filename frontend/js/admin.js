/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
 * 管理端首页逻辑：拉取 /api/admin/stats 统计 + /api/products 商品表
 */
(function () {
  const guan_api = 'http://localhost:402/api';
  const guan_statsEl = document.getElementById('guan_stats');
  const guan_tbody = document.getElementById('guan_product-tbody');
  const guan_countEl = document.getElementById('guan_product-count');

  // 统计卡片
  async function guan_loadStats() {
    try {
      const guan_resp = await fetch(guan_api + '/admin/stats');
      const guan_json = await guan_resp.json();
      console.log('[admin] 统计接口返回：', guan_json);
      if (guan_json.code !== 0) {
        guan_statsEl.innerHTML = '<p class="guan-empty">' + guan_json.msg + '</p>';
        return;
      }
      const guan_d = guan_json.data;
      const guan_cards = [
        { guan_label: '商品总数', guan_value: guan_d.guan_productCount, guan_icon: 'icon-shangcheng' },
        { guan_label: '注册用户', guan_value: guan_d.guan_userCount, guan_icon: 'icon-wode' },
        { guan_label: '购物车条目', guan_value: guan_d.guan_cartCount, guan_icon: 'icon-gouwuche' },
        { guan_label: '商品分类', guan_value: guan_d.guan_categoryCount, guan_icon: 'icon-faxian' }
      ];
      guan_statsEl.innerHTML = guan_cards.map(function (guan_c) {
        return (
          '<div class="guan-stat-card">' +
            '<i class="iconfont ' + guan_c.guan_icon + '"></i>' +
            '<div>' +
              '<p class="guan-stat-value">' + guan_c.guan_value + '</p>' +
              '<p class="guan-stat-label">' + guan_c.guan_label + '</p>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    } catch (guan_err) {
      console.error('[admin] 统计请求失败：', guan_err);
      guan_statsEl.innerHTML = '<p class="guan-empty">统计加载失败，请确认后端已启动（端口 402）</p>';
    }
  }

  // 商品表格
  async function guan_loadProducts() {
    try {
      const guan_resp = await fetch(guan_api + '/products');
      const guan_json = await guan_resp.json();
      console.log('[admin] 商品列表返回：', guan_json);
      if (guan_json.code !== 0) {
        guan_tbody.innerHTML = '<tr><td colspan="7" class="guan-td-empty">' + guan_json.msg + '</td></tr>';
        return;
      }
      guan_countEl.textContent = guan_json.data.length;
      guan_tbody.innerHTML = guan_json.data.map(function (guan_p) {
        return (
          '<tr>' +
            '<td>' + guan_p.guan_id + '</td>' +
            '<td><img class="guan-table-img" src="../images/' + guan_p.guan_image + '" alt="' + guan_p.guan_name + '" /></td>' +
            '<td class="guan-td-name">' + guan_p.guan_name + '</td>' +
            '<td>' + guan_p.guan_category + '</td>' +
            '<td class="guan-td-price">¥' + Number(guan_p.guan_price).toFixed(2) + '</td>' +
            '<td>' + guan_p.guan_sales + '</td>' +
            '<td>' + guan_p.guan_stock + '</td>' +
          '</tr>'
        );
      }).join('');
    } catch (guan_err) {
      console.error('[admin] 商品列表请求失败：', guan_err);
      guan_tbody.innerHTML = '<tr><td colspan="7" class="guan-td-empty">商品加载失败，请确认后端已启动（端口 402）</td></tr>';
    }
  }

  guan_loadStats();
  guan_loadProducts();
})();
