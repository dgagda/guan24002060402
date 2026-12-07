/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 登录/注册页逻辑：tab 切换，登录调 POST /api/login，注册调 POST /api/register，
 * 成功后写入 localStorage 并按 ?redirect= 参数回跳
 */
(function () {
  const guan_api = window.guan_common.GUAN_API_BASE;
  const guan_tabLogin = document.getElementById('guan_tab-login');
  const guan_tabRegister = document.getElementById('guan_tab-register');
  const guan_form = document.getElementById('guan_login-form');
  const guan_usernameInput = document.getElementById('guan_input-username');
  const guan_passwordInput = document.getElementById('guan_input-password');
  const guan_nicknameField = document.getElementById('guan_field-nickname');
  const guan_submitBtn = document.getElementById('guan_submit-btn');
  const guan_submitText = document.getElementById('guan_submit-text');
  const guan_tip = document.getElementById('guan_form-tip');

  let guan_mode = 'login'; // login | register

  // 回跳地址：?redirect=xxx（默认回淘宝首页）
  const guan_redirect = decodeURIComponent(
    new URLSearchParams(window.location.search).get('redirect') || 'taobao.html'
  );

  // URL 带 ?mode=register 时默认切到注册 tab
  if (new URLSearchParams(window.location.search).get('mode') === 'register') {
    guan_switchMode('register');
  } else {
    guan_switchMode('login');
  }

  function guan_switchMode(guan_newMode) {
    guan_mode = guan_newMode;
    guan_tabLogin.classList.toggle('guan-tab-active', guan_mode === 'login');
    guan_tabRegister.classList.toggle('guan-tab-active', guan_mode === 'register');
    guan_nicknameField.style.display = guan_mode === 'register' ? 'block' : 'none';
    guan_submitText.textContent = guan_mode === 'login' ? '登 录' : '注 册';
    guan_tip.textContent = '';
  }

  guan_tabLogin.addEventListener('click', function () { guan_switchMode('login'); });
  guan_tabRegister.addEventListener('click', function () { guan_switchMode('register'); });

  guan_form.addEventListener('submit', async function (guan_e) {
    guan_e.preventDefault();

    const guan_username = guan_usernameInput.value.trim();
    const guan_password = guan_passwordInput.value;

    if (!guan_username || !guan_password) {
      guan_tip.textContent = '❌ 请输入用户名和密码';
      guan_tip.className = 'guan-form-tip guan-form-tip-error';
      console.error('[auth] 提交被拦截：用户名或密码为空');
      return;
    }

    guan_submitBtn.disabled = true;
    guan_submitText.textContent = guan_mode === 'login' ? '登录中...' : '注册中...';

    try {
      const guan_url = guan_api + (guan_mode === 'login' ? '/login' : '/register');
      const guan_resp = await fetch(guan_url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: guan_username, password: guan_password })
      });
      const guan_json = await guan_resp.json();
      // 服务器返回的数据输出到控制台
      console.log('[auth] 服务器返回：', guan_json);

      if (guan_json.code === 0) {
        window.guan_common.guan_setLoginUser({
          userId: guan_json.data.userId,
          userName: guan_json.data.userName
        });
        guan_tip.textContent = '✅ ' + guan_json.msg + '，即将跳转...';
        guan_tip.className = 'guan-form-tip guan-form-tip-success';
        setTimeout(function () {
          window.location.href = guan_redirect;
        }, 800);
      } else {
        guan_tip.textContent = '❌ ' + guan_json.msg;
        guan_tip.className = 'guan-form-tip guan-form-tip-error';
      }
    } catch (guan_err) {
      console.error('[auth] 请求失败：', guan_err);
      guan_tip.textContent = '❌ 请求失败，请确认后端服务已启动（端口 402）';
      guan_tip.className = 'guan-form-tip guan-form-tip-error';
    } finally {
      guan_submitBtn.disabled = false;
      guan_submitText.textContent = guan_mode === 'login' ? '登 录' : '注 册';
    }
  });
})();
