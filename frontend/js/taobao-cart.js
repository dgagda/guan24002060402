/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-03 | 大模型：GLM-5.3-Flash
 * 购物车页逻辑：按登录用户拉取购物车，数量 +/- 调 PUT，删除调 DELETE，实时重算合计
 */
(function () {
  const guan_api = window.guan_common.GUAN_API_BASE;
  const guan_list = document.getElementById('guan_cart-list');
  const guan_footer = document.getElementById('guan_cart-footer');
  const guan_totalEl = document.getElementById('guan_total-price');
  const guan_authArea = document.getElementById('guan_auth-area');

  window.guan_common.guan_renderAuthArea(guan_authArea);

  // 未登录：直接跳登录页并回跳
  const guan_user = window.guan_common.guan_getLoginUser();
  if (!guan_user) {
    console.log('[cart] 未登录，跳转登录页');
    window.guan_common.guan_goLogin('taobao-cart.html');
    return;
  }

  async function guan_loadCart() {
    try {
      const guan_resp = await fetch(guan_api + '/cart?userId=' + guan_user.userId);
      const guan_json = await guan_resp.json();
      console.log('[cart] 购物车数据：', guan_json);
      if (guan_json.code !== 0) {
        guan_list.innerHTML = '<p class="guan-empty">' + guan_json.msg + '</p>';
        return;
      }
      guan_renderCart(guan_json.data);
    } catch (guan_err) {
      console.error('[cart] 购物车请求失败：', guan_err);
      guan_list.innerHTML = '<p class="guan-empty">加载失败，请确认后端服务已启动（端口 402）</p>';
    }
  }

  // 渲染购物车条目
  function guan_renderCart(guan_items) {
    if (guan_items.length === 0) {
      guan_list.innerHTML = '<p class="guan-empty">购物车还是空的，去<a href="taobao.html" class="guan-empty-link">首页</a>逛逛吧～</p>';
      guan_footer.style.display = 'none';
      return;
    }
    guan_list.innerHTML = guan_items.map(function (guan_item) {
      return (
        '<div class="guan-cart-item" data-guan-cart-id="' + guan_item.guan_id + '">' +
          '<a href="taobao-detail.html?id=' + guan_item.guan_product_id + '">' +
            '<img class="guan-cart-img" src="' + window.guan_common.guan_imageUrl(guan_item.guan_image) + '" alt="' + guan_item.guan_name + '" />' +
          '</a>' +
          '<div class="guan-cart-info">' +
            '<a class="guan-cart-name" href="taobao-detail.html?id=' + guan_item.guan_product_id + '">' + guan_item.guan_name + '</a>' +
            '<p class="guan-cart-price"><span class="guan-price-symbol">¥</span>' + window.guan_common.guan_formatPrice(guan_item.guan_price) + '</p>' +
          '</div>' +
          '<div class="guan-cart-ops">' +
            '<div class="guan-qty-box">' +
              '<button class="guan-qty-btn" data-guan-op="minus">−</button>' +
              '<span class="guan-qty-num">' + guan_item.guan_quantity + '</span>' +
              '<button class="guan-qty-btn" data-guan-op="plus">＋</button>' +
            '</div>' +
            '<p class="guan-item-subtotal">小计：<span class="guan-price-symbol">¥</span>' +
              window.guan_common.guan_formatPrice(guan_item.guan_price * guan_item.guan_quantity) + '</p>' +
            '<button class="guan-del-btn" data-guan-op="del"><i class="iconfont icon-shanchu"></i> 删除</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    guan_footer.style.display = 'flex';
    guan_updateTotal();
  }

  // 重算合计
  function guan_updateTotal() {
    let guan_total = 0;
    guan_list.querySelectorAll('.guan-cart-item').forEach(function (guan_row) {
      const guan_price = parseFloat(guan_row.querySelector('.guan-cart-price').textContent.replace('¥', '')) || 0;
      const guan_qty = parseInt(guan_row.querySelector('.guan-qty-num').textContent, 10) || 0;
      guan_total += guan_price * guan_qty;
    });
    guan_totalEl.textContent = window.guan_common.guan_formatPrice(guan_total);
  }

  // 数量按钮 / 删除按钮（事件委托）
  guan_list.addEventListener('click', async function (guan_e) {
    const guan_btn = guan_e.target.closest('button');
    if (!guan_btn) return;
    const guan_row = guan_btn.closest('.guan-cart-item');
    const guan_cartId = parseInt(guan_row.getAttribute('data-guan-cart-id'), 10);
    const guan_op = guan_btn.getAttribute('data-guan-op');
    const guan_qtyEl = guan_row.querySelector('.guan-qty-num');
    const guan_qty = parseInt(guan_qtyEl.textContent, 10);

    try {
      if (guan_op === 'plus' || guan_op === 'minus') {
        const guan_newQty = guan_op === 'plus' ? guan_qty + 1 : guan_qty - 1;
        if (guan_newQty < 1) {
          console.log('[cart] 数量最少为 1，如需删除请点删除按钮');
          return;
        }
        const guan_resp = await fetch(guan_api + '/cart/' + guan_cartId, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ quantity: guan_newQty })
        });
        const guan_json = await guan_resp.json();
        console.log('[cart] 改数量返回：', guan_json);
        if (guan_json.code === 0) {
          guan_qtyEl.textContent = guan_newQty;
          guan_row.querySelector('.guan-item-subtotal').innerHTML =
            '小计：<span class="guan-price-symbol">¥</span>' +
            window.guan_common.guan_formatPrice(
              (parseFloat(guan_row.querySelector('.guan-cart-price').textContent.replace('¥', '')) || 0) * guan_newQty
            );
          guan_updateTotal();
        }
      } else if (guan_op === 'del') {
        const guan_resp = await fetch(guan_api + '/cart/' + guan_cartId, { method: 'DELETE' });
        const guan_json = await guan_resp.json();
        console.log('[cart] 删除返回：', guan_json);
        if (guan_json.code === 0) {
          guan_row.remove();
          guan_updateTotal();
          // 全部删完时显示空提示
          if (guan_list.querySelectorAll('.guan-cart-item').length === 0) {
            guan_loadCart();
          }
        }
      }
    } catch (guan_err) {
      console.error('[cart] 操作失败：', guan_err);
    }
  });

  // 去结算（课程项目简化为提示）
  document.getElementById('guan_checkout-btn').addEventListener('click', function () {
    const guan_total = document.getElementById('guan_total-price').textContent;
    console.log('[cart] 结算（演示）：合计 ¥' + guan_total);
    alert('演示项目：结算功能待后续阶段实现，当前合计 ¥' + guan_total);
  });

  guan_loadCart();
})();
