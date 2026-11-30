---
layout: post
title: 01-01-02 The Heisenberg Uncertainty Principle & Fourier Wave Packets
chapter: '01'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter01
lesson_type: required
---

Heisenberg's uncertainty relation $\Delta x\,\Delta p \ge \hbar/2$ is a fundamental mathematical property of Fourier duality between position and momentum representations, not a limitation of laboratory instruments ([OpenStax Vol. 3 §7.2](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol3/UP3_7.2.%20The%20Heisenberg%20Uncertainty%20Principle_pg315-318.pdf)).


<div class="qm-lab" id="lab-heisenberg">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Gói sóng Gaussian &amp; Đối ngẫu Bất định $\Delta x \cdot \Delta p \ge \hbar/2$</div>
  <div class="qm-controls">
    <label>Độ rộng vị trí $\Delta x$: <input type="range" id="hb-dx" min="0.25" max="2.5" step="0.05" value="0.80"> <span id="hb-dx-v">0.80</span></label>
    <label>Động lượng tâm $k_0$: <input type="range" id="hb-k0" min="1" max="8" step="0.5" value="4"> <span id="hb-k0-v">4.0</span></label>
  </div>
  <canvas id="hb-canvas" width="760" height="270"></canvas>
  <div class="qm-readout" id="hb-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("hb-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var dxEl = document.getElementById("hb-dx");
  var k0El = document.getElementById("hb-k0");
  var out = document.getElementById("hb-readout");

  function draw() {
    var dx = parseFloat(dxEl.value);
    var k0 = parseFloat(k0El.value);
    var dp = 0.5 / dx; // hbar = 1 units -> minimum uncertainty Gaussian
    document.getElementById("hb-dx-v").textContent = dx.toFixed(2);
    document.getElementById("hb-k0-v").textContent = k0.toFixed(1);

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Split left: Position space |psi(x)|^2 & Re(psi), right: Momentum space |phi(p)|^2
    var mid = W / 2;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(mid, 12); ctx.lineTo(mid, H - 12); ctx.stroke();

    // Left panel: Position x in [-5, 5]
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 12.5px monospace";
    ctx.fillText("Không gian Vị trí |ψ(x)|² (Δx = " + dx.toFixed(2) + ")", 22, 26);
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(18, H - 36); ctx.lineTo(mid - 18, H - 36); ctx.stroke();

    // Real part wave inside packet
    ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var i = 0; i <= 200; i++) {
      var x = -5 + (10 * i) / 200;
      var env = Math.exp(-(x * x) / (4 * dx * dx));
      var val = env * Math.cos(k0 * x);
      var px = 18 + (i / 200) * (mid - 36);
      var py = (H - 115) - val * 62;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // |psi(x)|^2
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (var j = 0; j <= 200; j++) {
      var x2 = -5 + (10 * j) / 200;
      var p2 = Math.exp(-(x2 * x2) / (2 * dx * dx));
      var px2 = 18 + (j / 200) * (mid - 36);
      var py2 = (H - 36) - p2 * 165;
      if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
    }
    ctx.stroke();

    // Right panel: Momentum p in [-4, 12]
    ctx.fillStyle = "#f59e0b"; ctx.font = "bold 12.5px monospace";
    ctx.fillText("Không gian Động lượng |φ(p)|² (Δp = " + dp.toFixed(2) + ")", mid + 22, 26);
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(mid + 18, H - 36); ctx.lineTo(W - 18, H - 36); ctx.stroke();

    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (var m = 0; m <= 200; m++) {
      var pVal = -2 + (12 * m) / 200;
      var dens = Math.exp(-Math.pow(pVal - k0, 2) / (2 * dp * dp));
      var rx = mid + 18 + (m / 200) * (mid - 36);
      var ry = (H - 36) - dens * 165;
      if (m === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
    }
    ctx.stroke();

    out.textContent = "Đơn vị ℏ = 1 · Δx = " + dx.toFixed(2) + " · Δp = " + dp.toFixed(2) + " · Tích Δx · Δp = " + (dx * dp).toFixed(3) + " (= ℏ/2 cực tiểu Gaussian!)";
  }

  [dxEl, k0El].forEach(function (e) { e.addEventListener("input", draw); });
  draw();
})();
</script>
