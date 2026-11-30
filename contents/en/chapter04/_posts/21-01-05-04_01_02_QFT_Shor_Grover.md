---
layout: post
title: 04-01-02 Quantum Fourier Transform, Shor's & Grover's Algorithms
chapter: '04'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter04
lesson_type: required
---

The Quantum Fourier Transform powers Shor's polynomial-time factoring algorithm, while Grover's algorithm achieves a quadratic $O(\sqrt{N})$ speedup for unstructured search via geometric amplitude amplification.


<div class="qm-lab" id="lab-grover">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Khuếch đại Biên độ trong Thuật toán Tìm kiếm Grover ($O(\sqrt{N})$)</div>
  <div class="qm-controls">
    <label>Số phần tử $N$:
      <select id="gr-n">
        <option value="8">N = 8 (3 qubit)</option>
        <option value="16" selected>N = 16 (4 qubit)</option>
        <option value="32">N = 32 (5 qubit)</option>
        <option value="64">N = 64 (6 qubit)</option>
      </select>
    </label>
    <button type="button" class="qm-btn" id="gr-step">+ 1 bước Grover (Oracle + Diffusion)</button>
    <button type="button" class="qm-btn secondary" id="gr-rst">Đặt lại</button>
  </div>
  <canvas id="gr-canvas" width="760" height="250"></canvas>
  <div class="qm-readout" id="gr-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("gr-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var nEl = document.getElementById("gr-n"), out = document.getElementById("gr-readout");
  var iter = 0;

  function draw() {
    var N = parseInt(nEl.value, 10);
    var theta = Math.asin(1 / Math.sqrt(N));
    var ampTarget = Math.sin((2 * iter + 1) * theta);
    var ampOther = Math.cos((2 * iter + 1) * theta) / Math.sqrt(N - 1);
    var probTarget = ampTarget * ampTarget;
    var optIter = Math.round((Math.PI / 4) * Math.sqrt(N));

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var baseY = H - 36;
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(24, baseY); ctx.lineTo(W - 24, baseY); ctx.stroke();

    var showBars = Math.min(N, 16);
    var bw = (W - 60) / showBars;
    var targetIdx = Math.floor(showBars * 0.65);
    for (var i = 0; i < showBars; i++) {
      var isT = (i === targetIdx);
      var aVal = isT ? ampTarget : ampOther;
      var bh = aVal * 165;
      ctx.fillStyle = isT ? "#f59e0b" : "#38bdf8";
      ctx.fillRect(32 + i * bw, baseY - Math.max(0, bh), bw - 6, Math.abs(bh));
      if (isT) {
        ctx.fillStyle = "#fde047"; ctx.font = "bold 12px monospace";
        ctx.fillText("★ Mục tiêu", 24 + i * bw, Math.max(20, baseY - bh - 8));
      }
    }
    out.textContent = "N = " + N + " · Bước Grover k = " + iter + " (tối ưu ≈ " + optIter + ") · Xác suất tìm đúng mục tiêu P = " + (probTarget * 100).toFixed(1) + "%";
  }

  document.getElementById("gr-step").addEventListener("click", function () { iter++; draw(); });
  document.getElementById("gr-rst").addEventListener("click", function () { iter = 0; draw(); });
  nEl.addEventListener("change", function () { iter = 0; draw(); });
  draw();
})();
</script>
