const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 托管前端静态页面
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// 示例 API
app.get('/api/hello', (req, res) => {
  res.json({
    studentId: '24002060402',
    name: '管忠煜',
    message: 'Hello from backend!'
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
