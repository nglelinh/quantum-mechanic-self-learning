---
layout: post
title: 00-01-02 Hilbert Space, Dirac Bra-Ket Notation & Hermitian Operators
chapter: '00'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter00
lesson_type: required
---

Quantum states live in a complex Hilbert space $\mathcal{H}$ written in Dirac notation as kets $\lvert\psi\rangle$ and dual bras $\langle\phi\rvert$. Physical observables correspond to Hermitian operators ($\hat{A}^\dagger = \hat{A}$), guaranteeing real eigenvalues and orthogonal eigenstates.


<div class="qm-lab" id="lab-braket">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Tích trong Dirac $\langle\phi\vert\psi\rangle$ &amp; Xác suất chuyển trạng thái</div>
  <div class="qm-controls">
    <label>Góc $\theta_\psi$: <input type="range" id="bk-t1" min="0" max="180" value="35"> <span id="bk-t1-v">35°</span></label>
    <label>Góc $\theta_\phi$: <input type="range" id="bk-t2" min="0" max="180" value="110"> <span id="bk-t2-v">110°</span></label>
    <label>Pha tương đối $\Delta\varphi$: <input type="range" id="bk-ph" min="0" max="360" value="0"> <span id="bk-ph-v">0°</span></label>
  </div>
  <canvas id="bk-canvas" width="760" height="270"></canvas>
  <div class="qm-readout" id="bk-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("bk-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var t1El = document.getElementById("bk-t1");
  var t2El = document.getElementById("bk-t2");
  var phEl = document.getElementById("bk-ph");
  var out = document.getElementById("bk-readout");

  function draw() {
    var W = c.width, H = c.height;
    var a1 = parseFloat(t1El.value) * Math.PI / 180;
    var a2 = parseFloat(t2El.value) * Math.PI / 180;
    var ph = parseFloat(phEl.value) * Math.PI / 180;
    document.getElementById("bk-t1-v").textContent = t1El.value + "°";
    document.getElementById("bk-t2-v").textContent = t2El.value + "°";
    document.getElementById("bk-ph-v").textContent = phEl.value + "°";

    // |psi> = (cos(a1/2), sin(a1/2)), |phi> = (cos(a2/2), e^{i ph} sin(a2/2))
    var re = Math.cos(a1 / 2) * Math.cos(a2 / 2) + Math.sin(a1 / 2) * Math.sin(a2 / 2) * Math.cos(ph);
    var im = -Math.sin(a1 / 2) * Math.sin(a2 / 2) * Math.sin(ph);
    var prob = re * re + im * im;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Left: 2D real projection of kets
    var cx = 190, cy = H / 2, R = 95;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - R - 18, cy); ctx.lineTo(cx + R + 18, cy);
    ctx.moveTo(cx, cy - R - 18); ctx.lineTo(cx, cy + R + 18); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px monospace";
    ctx.fillText("|0⟩", cx + R + 6, cy + 4); ctx.fillText("|1⟩", cx - 10, cy - R - 6);

    function arrow(ang, color, label) {
      var x = cx + Math.cos(ang) * R, y = cy - Math.sin(ang) * R;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "bold 13px monospace"; ctx.fillText(label, x + 8, y - 6);
    }
    arrow(a1 / 2, "#38bdf8", "|ψ⟩");
    arrow(a2 / 2, "#f59e0b", "|φ⟩");

    // Right: Complex plane for <phi|psi> and probability bar
    var px = 520, py = H / 2, pr = 78;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - pr - 12, py); ctx.lineTo(px + pr + 12, py);
    ctx.moveTo(px, py - pr - 12); ctx.lineTo(px, py + pr + 12); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px monospace";
    ctx.fillText("Re⟨φ|ψ⟩", px + pr - 20, py + 16);
    ctx.fillText("Im", px + 6, py - pr + 4);

    ctx.strokeStyle = "#2dd4bf"; ctx.fillStyle = "#2dd4bf"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + re * pr, py - im * pr); ctx.stroke();
    ctx.beginPath(); ctx.arc(px + re * pr, py - im * pr, 5.5, 0, Math.PI * 2); ctx.fill();

    out.textContent = "⟨φ|ψ⟩ = " + re.toFixed(3) + (im >= 0 ? " + " : " - ") + Math.abs(im).toFixed(3) + "i  |  Xác suất |⟨φ|ψ⟩|² = " + (prob * 100).toFixed(1) + "%" + (prob < 0.005 ? "  (Trực giao!)" : "");
  }

  [t1El, t2El, phEl].forEach(function (e) { e.addEventListener("input", draw); });
  draw();
})();
</script>


## References
- [Leonard Susskind — Theoretical Minimum QM](https://theoreticalminimum.com/courses/quantum-mechanics/2012/winter).
- [MITx 8.370x Quantum Information Science](https://opener.com.vn/courses/quantum-information-science).
