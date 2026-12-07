/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 数据库连接测试逻辑：POST /api/db/connect，成功与失败均给出页面提示并输出到控制台
 */
(function () {
  const guan_form = document.getElementById('guan_db-form');
  const guan_usernameInput = document.getElementById('guan_username');
  const guan_passwordInput = document.getElementById('guan_password');
  const guan_connectBtn = document.getElementById('guan_connect-btn');
  const guan_result = document.getElementById('guan_result');
  const guan_resultMsg = document.getElementById('guan_result-msg');
  const guan_resultDetail = document.getElementById('guan_result-detail');

  // 接口地址：后端固定在 402 端口，页面通过静态托管或本地文件打开均可
  const GUAN_API_URL = 'http://localhost:402/api/db/connect';

  function guan_showResult(guan_isSuccess, guan_msg, guan_detail) {
    guan_result.classList.remove('guan-result-hidden', 'guan-result-success', 'guan-result-error');
    guan_result.classList.add(guan_isSuccess ? 'guan-result-success' : 'guan-result-error');
    guan_resultMsg.textContent = (guan_isSuccess ? '✅ ' : '❌ ') + guan_msg;
    guan_resultDetail.textContent = guan_detail || '';
  }

  function guan_formatDetail(guan_data) {
    if (!guan_data) return '';
    if (guan_data.tables && guan_data.tables.length > 0) {
      const guan_lines = guan_data.tables.map(
        (guan_t) => `  - ${guan_t.guan_table}（约 ${guan_t.guan_rows} 条记录）`
      );
      return [
        `主机：${guan_data.host}`,
        `用户：${guan_data.user}`,
        `目标数据库：${guan_data.database}`,
        `数据库存在：${guan_data.databaseExists ? '是' : '否'}`,
        guan_data.databaseExists ? '数据表：' : '（尚未建表）'
      ].concat(guan_lines).join('\n');
    }
    return [
      `主机：${guan_data.host}`,
      `用户：${guan_data.user}`,
      `目标数据库：${guan_data.database}`,
      `数据库存在：${guan_data.databaseExists ? '是' : '否'}`,
      guan_data.databaseExists ? '（尚未建表）' : ''
    ].join('\n').trim();
  }

  guan_form.addEventListener('submit', async function (guan_evt) {
    guan_evt.preventDefault();

    const guan_username = guan_usernameInput.value.trim();
    const guan_password = guan_passwordInput.value;

    if (!guan_username || guan_password === '') {
      guan_showResult(false, '请输入用户名和密码', '');
      console.error('[db-test] 提交被拦截：用户名或密码为空');
      return;
    }

    // 请求期间禁用按钮，防止重复提交
    guan_connectBtn.disabled = true;
    guan_connectBtn.textContent = '连接中...';

    try {
      const guan_resp = await fetch(GUAN_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: guan_username,
          password: guan_password
        })
      });

      const guan_json = await guan_resp.json();
      // 服务器返回的数据输出到控制台
      console.log('[db-test] 服务器返回：', guan_json);

      if (guan_json.code === 0) {
        guan_showResult(true, guan_json.msg, guan_formatDetail(guan_json.data));
      } else {
        guan_showResult(false, guan_json.msg, guan_json.data ? `错误码：${guan_json.data.errorCode}` : '');
      }
    } catch (guan_err) {
      // 请求本身失败（后端未启动等），错误信息输出到控制台
      console.error('[db-test] 请求失败：', guan_err);
      guan_showResult(false, '请求失败：后端服务未启动或接口不可达', '请先运行 backend（node server.js，端口 402）');
    } finally {
      guan_connectBtn.disabled = false;
      guan_connectBtn.textContent = '测试连接';
    }
  });
})();
