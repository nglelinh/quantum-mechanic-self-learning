---
layout: post
title: 02-01-01 The Schrödinger Equation & 1D Infinite Square Well
chapter: '02'
order: 1
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter02
lesson_type: required
---

Confining a quantum wave to $[0, L]$ forces standing-wave boundary conditions $\psi(0) = \psi(L) = 0$, directly yielding quantized energies $E_n = n^2\pi^2\hbar^2/(2mL^2)$ and time-dependent probability beating for superpositions.


<div class="qm-lab" id="lab-well">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Giếng Thế Vô Hạn 1D &amp; Chồng chập Dao động theo Thời gian</div>
  <div class="qm-controls">
    <label>$c_1$ ($n=1$): <input type="range" id="wl-c1" min="0" max="1" step="0.1" value="0.7"></label>
    <label>$c_2$ ($n=2$): <input type="range" id="wl-c2" min="0" max="1" step="0.1" value="0.7"></label>
    <label>$c_3$ ($n=3$): <input type="range" id="wl-c3" min="0" max="1" step="0.1" value="0.0"></label>
    <button type="button" class="qm-btn" id="wl-play">⏸ Tạm dừng</button>
    <button type="button" class="qm-btn secondary" id="wl-pure1">Thuần n=1</button>
  </div>
  <canvas id="wl-canvas" width="760" height="290"></canvas>
  <div class="qm-readout" id="wl-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("wl-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var c1El = document.getElementById("wl-c1"), c2El = document.getElementById("wl-c2"), c3El = document.getElementById("wl-c3");
  var out = document.getElementById("wl-readout");
  var t = 0, playing = true;

  function draw() {
    var a1 = parseFloat(c1El.value), a2 = parseFloat(c2El.value), a3 = parseFloat(c3El.value);
    var norm = Math.sqrt(a1 * a1 + a2 * a2 + a3 * a3) || 1;
    a1 /= norm; a2 /= norm; a3 /= norm;

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var padL = 70, padR = 70, uw = W - padL - padR;
    // Infinite walls
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, 0, padL, H);
    ctx.fillRect(W - padR, 0, padR, H);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "12px monospace";
    ctx.fillText("V = ∞", 16, 30); ctx.fillText("V = ∞", W - 54, 30);
    ctx.fillText("x = 0", padL - 14, H - 10); ctx.fillText("x = L", W - padR - 14, H - 10);

    var baseY = H - 36;
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

    // Compute |Psi(x, t)|^2 and Re(Psi(x, t))
    var expX = 0;
    ctx.fillStyle = "rgba(45,212,191,0.22)";
    ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(padL, baseY);
    for (var i = 0; i <= 200; i++) {
      var u = i / 200;
      var s1 = Math.sqrt(2) * Math.sin(Math.PI * u);
      var s2 = Math.sqrt(2) * Math.sin(2 * Math.PI * u);
      var s3 = Math.sqrt(2) * Math.sin(3 * Math.PI * u);
      // Energies E_n = n^2 * E1
      var re = a1 * s1 * Math.cos(1 * t) + a2 * s2 * Math.cos(4 * t) + a3 * s3 * Math.cos(9 * t);
      var im = -(a1 * s1 * Math.sin(1 * t) + a2 * s2 * Math.sin(4 * t) + a3 * s3 * Math.sin(9 * t));
      var dens = re * re + im * im;
      expX += u * dens * (1 / 200);
      var px = padL + u * uw;
      var py = baseY - dens * 62;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(W - padR, baseY);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Expectation value <x>(t) marker
    var mx = padL + expX * uw;
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mx, 28); ctx.lineTo(mx, baseY); ctx.stroke();
    ctx.fillStyle = "#f59e0b"; ctx.fillText("⟨x⟩ = " + expX.toFixed(2) + "L", mx + 6, 44);

    var avgE = a1 * a1 * 1 + a2 * a2 * 4 + a3 * a3 * 9;
    out.textContent = "Trạng thái: " + a1.toFixed(2) + "ψ₁ + " + a2.toFixed(2) + "ψ₂ + " + a3.toFixed(2) + "ψ₃  |  ⟨E⟩ = " + avgE.toFixed(2) + " E₁  |  ⟨x⟩(t) = " + expX.toFixed(2) + "L";
  }

  document.getElementById("wl-play").addEventListener("click", function () {
    playing = !playing;
    this.textContent = playing ? "⏸ Tạm dừng" : "▶ Chạy tiếp";
  });
  document.getElementById("wl-pure1").addEventListener("click", function () {
    c1El.value = 1; c2El.value = 0; c3El.value = 0; draw();
  });

  function loop() {
    if (playing) { t += 0.035; draw(); }
    requestAnimationFrame(loop);
  }
  draw();
  requestAnimationFrame(loop);
})();
</script>
