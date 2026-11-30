---
layout: post
title: 00-01-01 Classical to Quantum Mechanics & Double-Slit Duality
chapter: '00'
order: 1
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter00
lesson_type: required
---

This lesson bridges classical Newtonian mechanics and quantum wave mechanics through blackbody radiation, the photoelectric effect, de Broglie matter waves ($\lambda = h/p$), and the double-slit interference experiment.

## Key Principles
- Instead of deterministic trajectories $(x(t), p(t))$, a quantum particle is represented by a complex wave function $\psi(x, t)$ whose squared modulus $\lvert\psi(x,t)\rvert^2$ gives the probability density ([C. L. Tang, Cambridge](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf)).
- Without a which-path detector, complex amplitudes add before squaring: $P_{12} = \lvert\psi_1 + \psi_2\rvert^2 = \lvert\psi_1\rvert^2 + \lvert\psi_2\rvert^2 + 2\operatorname{Re}(\psi_1^*\psi_2)$, producing interference fringes.


<div class="qm-lab" id="lab-double-slit">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Thí nghiệm Hai Khe (Double-Slit &amp; Máy dò đường đi)</div>
  <div class="qm-controls">
    <label>Bước sóng $\lambda$: <input type="range" id="ds-lam" min="18" max="60" value="34"> <span id="ds-lam-v">34</span></label>
    <label>Khoảng cách 2 khe $d$: <input type="range" id="ds-d" min="40" max="130" value="80"> <span id="ds-d-v">80</span></label>
    <label><input type="checkbox" id="ds-det"> Bật máy dò khe (Which-Path Detector)</label>
    <button type="button" class="qm-btn" id="ds-fire">+ Bắn 80 electron</button>
    <button type="button" class="qm-btn secondary" id="ds-reset">Đặt lại màn</button>
  </div>
  <canvas id="ds-canvas" width="760" height="320"></canvas>
  <div class="qm-readout" id="ds-readout">Đã bắn: 0 electron · Chế độ: Giao thoa sóng lượng tử (không đặt máy dò)</div>
</div>
<script>
(function () {
  var c = document.getElementById("ds-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var lamEl = document.getElementById("ds-lam");
  var dEl = document.getElementById("ds-d");
  var detEl = document.getElementById("ds-det");
  var readEl = document.getElementById("ds-readout");
  var hits = [];

  function intensity(yNorm) {
    var lam = parseFloat(lamEl.value);
    var d = parseFloat(dEl.value);
    var env = Math.exp(-3.4 * yNorm * yNorm);
    if (detEl.checked) {
      var s = d / 320;
      return 0.5 * (Math.exp(-8 * Math.pow(yNorm - s, 2)) + Math.exp(-8 * Math.pow(yNorm + s, 2)));
    }
    var phase = Math.PI * (d / lam) * yNorm * 2.4;
    return env * Math.pow(Math.cos(phase), 2);
  }

  function sampleHit() {
    for (var k = 0; k < 60; k++) {
      var y = (Math.random() * 2 - 1);
      if (Math.random() < intensity(y)) return y;
    }
    return 0;
  }

  function draw() {
    var W = c.width, H = c.height;
    document.getElementById("ds-lam-v").textContent = lamEl.value;
    document.getElementById("ds-d-v").textContent = dEl.value;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Barrier with two slits
    var dPx = parseFloat(dEl.value) * 0.9;
    var bx = 220;
    ctx.fillStyle = "#64748b";
    ctx.fillRect(bx, 0, 10, H / 2 - dPx / 2 - 12);
    ctx.fillRect(bx, H / 2 - dPx / 2 + 12, 10, dPx - 24);
    ctx.fillRect(bx, H / 2 + dPx / 2 + 12, 10, H);

    // Source dot
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(46, H / 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#cbd5e1"; ctx.font = "12px monospace";
    ctx.fillText("Nguồn e⁻", 18, H / 2 + 24);
    if (detEl.checked) {
      ctx.fillStyle = "#ef4444";
      ctx.fillText("👁 Detector ON", bx - 22, 22);
    }

    // Wavefronts or classical rays
    ctx.strokeStyle = detEl.checked ? "rgba(248,113,113,0.45)" : "rgba(56,189,248,0.35)";
    ctx.lineWidth = 1.4;
    if (!detEl.checked) {
      var lam = parseFloat(lamEl.value) * 0.7;
      for (var r = lam; r < 290; r += lam) {
        ctx.beginPath(); ctx.arc(bx + 10, H / 2 - dPx / 2, r, -1.1, 1.1); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx + 10, H / 2 + dPx / 2, r, -1.1, 1.1); ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(46, H / 2); ctx.lineTo(520, H / 2 - dPx * 0.85);
      ctx.moveTo(46, H / 2); ctx.lineTo(520, H / 2 + dPx * 0.85);
      ctx.stroke();
    }

    // Detector screen & intensity curve
    var sx = 540;
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx, 14); ctx.lineTo(sx, H - 14); ctx.stroke();

    ctx.strokeStyle = detEl.checked ? "#f87171" : "#2dd4bf";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var py = 14; py <= H - 14; py += 2) {
      var yn = (py - H / 2) / (H / 2 - 14);
      var val = intensity(yn);
      var px = sx + 14 + val * 170;
      if (py === 14) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Recorded electron hits on screen
    ctx.fillStyle = "#fde047";
    hits.forEach(function (h) {
      var y = H / 2 + h.y * (H / 2 - 14);
      ctx.fillRect(sx - 6 + h.dx, y, 3, 3);
    });

    readEl.textContent = "Đã bắn: " + hits.length + " electron · Chế độ: " +
      (detEl.checked ? "Đặt máy dò (mất giao thoa — chỉ còn 2 vệt cổ điển)" : "Không máy dò (vân giao thoa lượng tử |ψ₁ + ψ₂|²)");
  }

  document.getElementById("ds-fire").addEventListener("click", function () {
    for (var i = 0; i < 80; i++) hits.push({ y: sampleHit(), dx: (Math.random() - 0.5) * 10 });
    if (hits.length > 1200) hits = hits.slice(-1200);
    draw();
  });
  document.getElementById("ds-reset").addEventListener("click", function () { hits = []; draw(); });
  [lamEl, dEl, detEl].forEach(function (el) { el.addEventListener("input", function () { hits = []; draw(); }); });
  for (var i = 0; i < 120; i++) hits.push({ y: sampleHit(), dx: (Math.random() - 0.5) * 10 });
  draw();
})();
</script>


## References
- [MIT OCW 8.04 Quantum Physics I (Spring 2013)](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/).
- [Daniel F. Styer — A Brief History of Quantum Mechanics](https://www2.oberlin.edu/physics/dstyer/StrangeQM/history.html).
