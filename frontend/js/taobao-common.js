/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 淘宝购物页公共脚本：登录态存取（localStorage）、价格格式化、页头登录区渲染
 * 被 taobao.html / taobao-detail.html / taobao-cart.html / taobao-login.html 复用
 */
(function () {
  const GUAN_API_BASE = 'http://localhost:402/api';

  // 登录态：localStorage 键 guan_userId / guan_userName
  function guan_getLoginUser() {
    const guan_userId = parseInt(localStorage.getItem('guan_userId'), 10);
    const guan_userName = localStorage.getItem('guan_userName') || '';
    if (Number.isInteger(guan_userId) && guan_userId > 0 && guan_userName) {
      return { userId: guan_userId, userName: guan_userName };
    }
    return null;
  }

  function guan_setLoginUser(guan_user) {
    localStorage.setItem('guan_userId', String(guan_user.userId));
    localStorage.setItem('guan_userName', guan_user.userName);
  }

  function guan_clearLoginUser() {
    localStorage.removeItem('guan_userId');
    localStorage.removeItem('guan_userName');
  }

  // 价格格式化：299 -> "299.00"
  function guan_formatPrice(guan_price) {
    return Number(guan_price).toFixed(2);
  }

  // 商品图片完整路径
  function guan_imageUrl(guan_image) {
    return '../images/' + guan_image;
  }

  // 页头登录区渲染：容器内显示"你好，xxx"+退出 或 登录/注册链接
  function guan_renderAuthArea(guan_container) {
    const guan_user = guan_getLoginUser();
    if (guan_user) {
      guan_container.innerHTML =
        '<span class="guan-auth-hello">你好，' + guan_user.userName + '</span>' +
        '<a href="taobao-cart.html" class="guan-auth-link">购物车</a>' +
        '<a href="javascript:;" id="guan_logout-btn" class="guan-auth-link">退出</a>';
      guan_container.querySelector('#guan_logout-btn').addEventListener('click', function () {
        guan_clearLoginUser();
        console.log('[auth] 已退出登录');
        window.location.reload();
      });
    } else {
      guan_container.innerHTML =
        '<a href="taobao-login.html" class="guan-auth-link">你好，请登录</a>' +
        '<a href="taobao-login.html?mode=register" class="guan-auth-link guan-auth-link-free">免费注册</a>';
    }
  }

  // 跳转登录页并携带回跳地址
  function guan_goLogin(guan_redirect) {
    window.location.href = 'taobao-login.html?redirect=' + encodeURIComponent(guan_redirect);
  }

  window.guan_common = {
    GUAN_API_BASE: GUAN_API_BASE,
    guan_getLoginUser: guan_getLoginUser,
    guan_setLoginUser: guan_setLoginUser,
    guan_clearLoginUser: guan_clearLoginUser,
    guan_formatPrice: guan_formatPrice,
    guan_imageUrl: guan_imageUrl,
    guan_renderAuthArea: guan_renderAuthArea,
    guan_goLogin: guan_goLogin
  };
})();
