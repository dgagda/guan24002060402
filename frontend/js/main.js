/*
 * 姓名：管忠煜 | 学号：24002060402 | 时间：2026-11-30 | 大模型：GLM-5.3-Flash
 * canvas 背景动画：漂浮粒子 + 连线 + 鼠标交互（所有变量/函数以 guan_ 开头）
 */
(function () {
  const guan_canvas = document.getElementById('guan_bg-canvas');
  const guan_ctx = guan_canvas.getContext('2d');

  let guan_width, guan_height;
  const guan_particles = [];
  const GUAN_PARTICLE_COUNT = 70;
  const GUAN_LINK_DIST = 130;
  const guan_mouse = { x: null, y: null };

  function guan_resize() {
    // 纯移动端：canvas 宽度限制为手机宽度（520px）
    guan_width = guan_canvas.width = Math.min(window.innerWidth, 520);
    guan_height = guan_canvas.height = window.innerHeight;
  }

  function guan_createParticles() {
    guan_particles.length = 0;
    for (let i = 0; i < GUAN_PARTICLE_COUNT; i++) {
      guan_particles.push({
        x: Math.random() * guan_width,
        y: Math.random() * guan_height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 2 + 1
      });
    }
  }

  function guan_step() {
    guan_ctx.clearRect(0, 0, guan_width, guan_height);

    // 粒子移动与反弹
    for (const p of guan_particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > guan_width) p.vx *= -1;
      if (p.y < 0 || p.y > guan_height) p.vy *= -1;

      guan_ctx.beginPath();
      guan_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      guan_ctx.fillStyle = 'rgba(140, 170, 255, 0.8)';
      guan_ctx.fill();
    }

    // 鼠标位置高亮
    if (guan_mouse.x !== null) {
      guan_ctx.beginPath();
      guan_ctx.arc(guan_mouse.x, guan_mouse.y, 3, 0, Math.PI * 2);
      guan_ctx.fillStyle = 'rgba(220, 230, 255, 0.9)';
      guan_ctx.fill();
    }

    // 粒子连线
    for (let i = 0; i < guan_particles.length; i++) {
      for (let j = i + 1; j < guan_particles.length; j++) {
        const a = guan_particles[i];
        const b = guan_particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < GUAN_LINK_DIST) {
          const alpha = (1 - dist / GUAN_LINK_DIST) * 0.35;
          guan_ctx.strokeStyle = `rgba(140, 170, 255, ${alpha})`;
          guan_ctx.lineWidth = 1;
          guan_ctx.beginPath();
          guan_ctx.moveTo(a.x, a.y);
          guan_ctx.lineTo(b.x, b.y);
          guan_ctx.stroke();
        }
      }
      // 鼠标与粒子连线
      if (guan_mouse.x !== null) {
        const a = guan_particles[i];
        const dx = a.x - guan_mouse.x;
        const dy = a.y - guan_mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const alpha = (1 - dist / 180) * 0.45;
          guan_ctx.strokeStyle = `rgba(180, 200, 255, ${alpha})`;
          guan_ctx.lineWidth = 1;
          guan_ctx.beginPath();
          guan_ctx.moveTo(a.x, a.y);
          guan_ctx.lineTo(guan_mouse.x, guan_mouse.y);
          guan_ctx.stroke();
        }
      }
    }

    requestAnimationFrame(guan_step);
  }

  window.addEventListener('resize', () => {
    guan_resize();
    guan_createParticles();
  });

  window.addEventListener('mousemove', (e) => {
    guan_mouse.x = e.clientX;
    guan_mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    guan_mouse.x = null;
    guan_mouse.y = null;
  });

  guan_resize();
  guan_createParticles();
  guan_step();
})();
