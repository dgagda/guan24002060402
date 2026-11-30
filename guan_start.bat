@echo off
REM 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
REM 一键运行项目：启动后端（端口 402，托管 frontend/）并自动打开前端首页

chcp 65001 >nul
title 管忠煜 24002060402 - 项目启动器

cd /d "%~dp0backend"

if not exist node_modules (
  echo 首次运行，正在安装依赖...
  call npm install
  if errorlevel 1 (
    echo 依赖安装失败，请检查网络或手动执行 npm install
    pause
    exit /b 1
  )
)

echo 正在启动服务 http://localhost:402 ...
start "guan-backend(关闭此窗口即停止服务)" cmd /c "node server.js"

REM 等待服务启动后跳转到前端首页
timeout /t 2 /nobreak >nul
start http://localhost:402

echo.
echo 服务已在后台窗口运行，浏览器已打开前端首页。
echo 如未自动打开，请手动访问：http://localhost:402
echo.
pause
