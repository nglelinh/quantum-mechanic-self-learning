---
layout: post
title: 03-01-02 Quantum Entanglement, EPR Paradox & The CHSH Game
chapter: '03'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter03
lesson_type: required
---

Entangled states such as $\lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$ cannot be factored into product states and violate the classical CHSH bound $S \le 2$, reaching Tsirelson's quantum bound $S = 2\sqrt{2} \approx 2.828$ (85.4% win rate vs 75% classical limit).


<div class="qm-lab" id="lab-chsh">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Bất đẳng thức Bell–CHSH ($S \le 2$ cổ điển vs $2\sqrt{2}$ lượng tử)</div>
  <div class="qm-controls">
    <label>Góc đo tương đối $\theta$: <input type="range" id="ch-th" min="0" max="90" value="45"> <span id="ch-th-v">45°</span></label>
    <button type="button" class="qm-btn" id="ch-opt">Góc tối ưu 45° (S = 2√2)</button>
  </div>
  <canvas id="ch-canvas" width="760" height="250"></canvas>
  <div class="qm-readout" id="ch-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("ch-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var thEl = document.getElementById("ch-th");
  var out = document.getElementById("ch-readout");

  function calcS(deg) {
    var rad = deg * Math.PI / 180;
    return Math.abs(3 * Math.cos(rad) - Math.cos(3 * rad));
  }

  function draw() {
    var deg = parseFloat(thEl.value);
    document.getElementById("ch-th-v").textContent = deg + "°";
    var S = calcS(deg);
    var winProb = 0.5 + S / 8;

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var padL = 55, padR = 30, baseY = H - 34, topY = 26, uw = W - padL - padR, uh = baseY - topY;
    function yFor(sVal) { return baseY - (sVal / 3.1) * uh; }

    // Classical Bell bound S = 2
    var y2 = yFor(2);
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = "#f87171"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(padL, y2); ctx.lineTo(W - padR, y2); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#f87171"; ctx.font = "12px monospace";
    ctx.fillText("Giới hạn cổ điển Bell: S = 2.00 (thắng tối đa 75%)", padL + 8, y2 - 6);

    // Tsirelson bound 2*sqrt(2)
    var yT = yFor(2 * Math.SQRT2);
    ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(padL, yT); ctx.lineTo(W - padR, yT); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#2dd4bf"; ctx.fillText("Giới hạn lượng tử Tsirelson: 2√2 ≈ 2.828 (85.4%)", padL + 8, yT - 5);

    // S(theta) curve
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (var d = 0; d <= 90; d++) {
      var x = padL + (d / 90) * uw;
      var y = yFor(calcS(d));
      if (d === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Active dot
    var ax = padL + (deg / 90) * uw, ay = yFor(S);
    ctx.fillStyle = S > 2 ? "#f59e0b" : "#94a3b8";
    ctx.beginPath(); ctx.arc(ax, ay, 7, 0, Math.PI * 2); ctx.fill();

    out.textContent = "θ = " + deg + "°  |  Tham số CHSH S = " + S.toFixed(3) + "  |  Tỉ lệ thắng trò chơi CHSH ≈ " + (winProb * 100).toFixed(1) + "%  " +
      (S > 2.001 ? "→ VI PHẠM BẤT ĐẲNG THỨC BELL (không thể giải thích bằng biến ẩn cục bộ!)" : "→ Nằm trong giới hạn cổ điển");
  }

  document.getElementById("ch-opt").addEventListener("click", function () { thEl.value = "45"; draw(); });
  thEl.addEventListener("input", draw);
  draw();
})();
</script>
