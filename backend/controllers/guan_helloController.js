/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * 控制器层：示例接口，统一 JSON 响应格式 { code, msg, data }
 */
function guan_hello(req, res) {
  res.json({
    code: 0,
    msg: 'success',
    data: {
      studentId: '24002060402',
      name: '管忠煜'
    }
  });
}

module.exports = { guan_hello };
