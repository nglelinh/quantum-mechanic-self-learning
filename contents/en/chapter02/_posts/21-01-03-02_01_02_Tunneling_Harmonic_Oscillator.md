---
layout: post
title: 02-01-02 Quantum Tunneling & The Quantum Harmonic Oscillator
chapter: '02'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter02
lesson_type: required
---

When a particle with energy $E < V_0$ hits a finite barrier of width $a$, its wave function decays exponentially ($e^{-\kappa x}$) inside the barrier and emerges with non-zero transmission probability $T \approx e^{-2\kappa a}$ — powering solar fusion, STM microscopes, and flash memory.


<div class="qm-lab" id="lab-tunnel">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Hiệu ứng Đường hầm Lượng tử (Quantum Tunneling)</div>
  <div class="qm-controls">
    <label>Năng lượng hạt $E$: <input type="range" id="tn-e" min="1" max="9.5" step="0.2" value="4.5"> <span id="tn-e-v">4.5</span></label>
    <label>Chiều cao rào $V_0$: <input type="range" id="tn-v0" min="3" max="10" step="0.2" value="7.0"> <span id="tn-v0-v">7.0</span></label>
    <label>Bề rộng rào $a$: <input type="range" id="tn-a" min="0.4" max="3.0" step="0.1" value="1.2"> <span id="tn-a-v">1.2</span></label>
  </div>
  <canvas id="tn-canvas" width="760" height="270"></canvas>
  <div class="qm-readout" id="tn-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("tn-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var eEl = document.getElementById("tn-e"), vEl = document.getElementById("tn-v0"), aEl = document.getElementById("tn-a");
  var out = document.getElementById("tn-readout");
  var phase = 0;

  function draw() {
    var E = parseFloat(eEl.value), V0 = parseFloat(vEl.value), a = parseFloat(aEl.value);
    document.getElementById("tn-e-v").textContent = E.toFixed(1);
    document.getElementById("tn-v0-v").textContent = V0.toFixed(1);
    document.getElementById("tn-a-v").textContent = a.toFixed(1);

    var T;
    if (E < V0) {
      var kap = Math.sqrt(2 * (V0 - E));
      var sh = Math.sinh(kap * a);
      T = 1 / (1 + (V0 * V0 * sh * sh) / (4 * E * (V0 - E)));
    } else {
      var k2 = Math.sqrt(2 * Math.max(0.01, E - V0));
      var sn = Math.sin(k2 * a);
      T = 1 / (1 + (V0 * V0 * sn * sn) / (4 * E * Math.max(0.01, E - V0)));
    }
    var R = 1 - T;

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var bStart = 300, bW = a * 75, bEnd = bStart + bW;
    var baseY = H - 30, scaleY = 20;
    // Barrier rectangle
    ctx.fillStyle = "rgba(245,158,11,0.22)";
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
    ctx.fillRect(bStart, baseY - V0 * scaleY, bW, V0 * scaleY);
    ctx.strokeRect(bStart, baseY - V0 * scaleY, bW, V0 * scaleY);

    // Energy line E
    var eY = baseY - E * scaleY;
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#94a3b8";
    ctx.beginPath(); ctx.moveTo(0, eY); ctx.lineTo(W, eY); ctx.stroke(); ctx.restore();

    // Wavefunction real part across 3 regions
    var k1 = Math.sqrt(2 * E) * 0.045;
    var ampT = Math.sqrt(T);
    var ampR = Math.sqrt(R);
    ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var x = 0; x < W; x += 2) {
      var yVal;
      if (x < bStart) {
        yVal = Math.cos(k1 * x - phase) + ampR * 0.55 * Math.cos(-k1 * x - phase);
      } else if (x <= bEnd) {
        var frac = (x - bStart) / Math.max(1, bW);
        if (E < V0) {
          yVal = Math.exp(-frac * Math.sqrt(2 * (V0 - E)) * a) * Math.cos(k1 * bStart - phase);
        } else {
          yVal = Math.cos(k1 * bStart + frac * Math.sqrt(2 * (E - V0)) * a * 2 - phase);
        }
      } else {
        yVal = ampT * Math.cos(k1 * (x - bEnd) - phase);
      }
      var py = eY - yVal * 28;
      if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0"; ctx.font = "12px monospace";
    ctx.fillText("Sóng tới + phản xạ", 20, 24);
    ctx.fillText("Rào thế V₀", bStart + 6, 24);
    ctx.fillText("Sóng xuyên hầm", bEnd + 14, 24);

    out.textContent = "Xác suất xuyên hầm T = " + (T * 100).toFixed(2) + "%  |  Phản xạ R = " + (R * 100).toFixed(2) + "%  |  " +
      (E < V0 ? "E < V₀: Cổ điển cấm (T=0%), Lượng tử vẫn xuyên qua!" : "E ≥ V₀: Miền truyền tự do");
  }

  function loop() { phase += 0.08; draw(); requestAnimationFrame(loop); }
  [eEl, vEl, aEl].forEach(function (e) { e.addEventListener("input", draw); });
  requestAnimationFrame(loop);
})();
</script>
