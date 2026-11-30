---
layout: post
title: 01-01-01 Five Postulates of Quantum Mechanics & The Born Rule
chapter: '01'
order: 1
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter01
lesson_type: required
---

All non-relativistic quantum phenomena follow from five core postulates: Hilbert-space state vectors, Hermitian observables, Born measurement probabilities $P(a_n) = \lvert\langle a_n\vert\psi\rangle\rvert^2$, projection collapse, and unitary Schrödinger time evolution.


<div class="qm-lab" id="lab-born">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Quy tắc Born &amp; Thống kê Phép đo Lượng tử</div>
  <div class="qm-controls">
    <label>Biên độ $c_1$: <input type="range" id="br-c1" min="0" max="10" step="0.5" value="6"> <span id="br-c1-v">6</span></label>
    <label>Biên độ $c_2$: <input type="range" id="br-c2" min="0" max="10" step="0.5" value="4"> <span id="br-c2-v">4</span></label>
    <label>Biên độ $c_3$: <input type="range" id="br-c3" min="0" max="10" step="0.5" value="2"> <span id="br-c3-v">2</span></label>
    <button type="button" class="qm-btn" id="br-m1">Đo 1 lần</button>
    <button type="button" class="qm-btn" id="br-m100">Đo 100 lần</button>
    <button type="button" class="qm-btn secondary" id="br-rst">Đặt lại</button>
  </div>
  <canvas id="br-canvas" width="760" height="260"></canvas>
  <div class="qm-readout" id="br-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("br-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var els = [document.getElementById("br-c1"), document.getElementById("br-c2"), document.getElementById("br-c3")];
  var out = document.getElementById("br-readout");
  var counts = [0, 0, 0], lastHit = -1;

  function probs() {
    var v = els.map(function (e) { return parseFloat(e.value); });
    var norm2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2] || 1;
    return [v[0] * v[0] / norm2, v[1] * v[1] / norm2, v[2] * v[2] / norm2];
  }

  function measure(n) {
    var p = probs();
    for (var i = 0; i < n; i++) {
      var r = Math.random();
      var idx = r < p[0] ? 0 : (r < p[0] + p[1] ? 1 : 2);
      counts[idx]++; lastHit = idx;
    }
    draw();
  }

  function draw() {
    els.forEach(function (e, i) { document.getElementById("br-c" + (i + 1) + "-v").textContent = e.value; });
    var W = c.width, H = c.height;
    var p = probs();
    var tot = counts[0] + counts[1] + counts[2];
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var labels = ["|E₁⟩ (1 eV)", "|E₂⟩ (4 eV)", "|E₃⟩ (9 eV)"];
    var colors = ["#38bdf8", "#2dd4bf", "#f59e0b"];
    for (var i = 0; i < 3; i++) {
      var bx = 90 + i * 225;
      var hTheory = p[i] * 175;
      var hExp = tot > 0 ? (counts[i] / tot) * 175 : 0;
      ctx.fillStyle = "rgba(148,163,184,0.28)";
      ctx.fillRect(bx, H - 45 - hTheory, 56, hTheory);
      ctx.strokeStyle = colors[i]; ctx.lineWidth = 2;
      ctx.strokeRect(bx, H - 45 - hTheory, 56, hTheory);

      ctx.fillStyle = colors[i];
      ctx.fillRect(bx + 68, H - 45 - hExp, 56, hExp);

      ctx.fillStyle = "#e2e8f0"; ctx.font = "12px monospace";
      ctx.fillText(labels[i], bx + 18, H - 22);
      ctx.fillText("LT:" + (p[i] * 100).toFixed(0) + "%", bx + 4, H - 52 - hTheory);
      if (tot > 0) ctx.fillText("TN:" + ((counts[i] / tot) * 100).toFixed(0) + "%", bx + 72, H - 52 - hExp);
    }
    var expE = p[0] * 1 + p[1] * 4 + p[2] * 9;
    out.textContent = "Số phép đo: " + tot + (lastHit >= 0 ? (" · Kết quả vừa sụp đổ: " + labels[lastHit]) : "") + " · Kỳ vọng ⟨H⟩ = " + expE.toFixed(2) + " eV (Cột viền = Lý thuyết Born, Cột đặc = Thực nghiệm)";
  }

  document.getElementById("br-m1").addEventListener("click", function () { measure(1); });
  document.getElementById("br-m100").addEventListener("click", function () { measure(100); });
  document.getElementById("br-rst").addEventListener("click", function () { counts = [0, 0, 0]; lastHit = -1; draw(); });
  els.forEach(function (e) { e.addEventListener("input", function () { counts = [0, 0, 0]; lastHit = -1; draw(); }); });
  draw();
})();
</script>


## References
- [C. L. Tang — Fundamentals of Quantum Mechanics (Cambridge)](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf).
