/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
 * 「我的」页逻辑：渲染登录用户信息、未登录引导、复制管理端地址
 */
(function () {
  const guan_authArea = document.getElementById('guan_auth-area');
  const guan_profile = document.getElementById('guan_my-profile');
  const guan_copyBtn = document.getElementById('guan_copy-admin-btn');
  const guan_adminUrl = document.getElementById('guan_admin-url');
  const guan_ordersBtn = document.getElementById('guan_my-orders');

  window.guan_common.guan_renderAuthArea(guan_authArea);

  const guan_user = window.guan_common.guan_getLoginUser();
  console.log('[my] 当前登录用户：', guan_user);

  if (guan_user) {
    const guan_firstChar = guan_user.userName.charAt(0).toUpperCase();
    guan_profile.innerHTML =
      '<div class="guan-avatar">' + guan_firstChar + '</div>' +
      '<div class="guan-profile-info">' +
        '<p class="guan-profile-name">' + guan_user.userName + '</p>' +
        '<p class="guan-profile-id">用户 ID：' + guan_user.userId + '</p>' +
      '</div>';
  } else {
    guan_profile.innerHTML =
      '<div class="guan-avatar guan-avatar-guest">?</div>' +
      '<div class="guan-profile-info">' +
        '<p class="guan-profile-name">未登录</p>' +
        '<p class="guan-profile-id">登录后可查看购物车与个人信息</p>' +
      '</div>' +
      '<a class="guan-profile-login" href="taobao-login.html?redirect=taobao-my.html">去登录</a>';
  }

  // 我的订单（课程演示）
  guan_ordersBtn.addEventListener('click', function () {
    console.log('[my] 点击我的订单（演示）');
    alert('演示项目：订单模块将在后续阶段实现');
  });

  // 复制管理端首页地址
  guan_copyBtn.addEventListener('click', async function () {
    const guan_url = guan_adminUrl.textContent.trim();
    try {
      await navigator.clipboard.writeText(guan_url);
      console.log('[my] 已复制管理端地址：', guan_url);
      guan_copyBtn.textContent = '已复制';
      setTimeout(function () { guan_copyBtn.textContent = '复制'; }, 1500);
    } catch (guan_err) {
      console.error('[my] 复制失败：', guan_err);
      alert('复制失败，请手动复制：' + guan_url);
    }
  });
})();
