---
layout: post
title: 05-01-01 Density Matrices, Quantum Error Correction & BB84 QKD
chapter: '05'
order: 1
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter05
lesson_type: required
---

Density matrices $\rho$ describe open quantum systems subject to decoherence, Shor's error-correcting codes protect logical qubits via syndrome measurements, and the BB84 protocol detects eavesdropping through a 25% quantum bit error rate (QBER).


<div class="qm-lab" id="lab-bb84">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Giao thức Phân phối Khóa Lượng tử BB84 &amp; Bắt kẻ nghe lén Eve</div>
  <div class="qm-controls">
    <label><input type="checkbox" id="bb-eve"> Bật kẻ nghe lén Eve (Intercept-Resend Attack)</label>
    <button type="button" class="qm-btn" id="bb-run">Truyền 24 photon mới</button>
  </div>
  <canvas id="bb-canvas" width="760" height="230"></canvas>
  <div class="qm-readout" id="bb-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("bb-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var eveEl = document.getElementById("bb-eve"), out = document.getElementById("bb-readout");

  function runSim() {
    var N = 24, eveOn = eveEl.checked;
    var rows = [];
    var matched = 0, errors = 0;
    for (var i = 0; i < N; i++) {
      var aBit = Math.random() < 0.5 ? 0 : 1;
      var aBas = Math.random() < 0.5 ? 0 : 1; // 0: +, 1: x
      var sentBit = aBit, sentBas = aBas;
      if (eveOn) {
        var eBas = Math.random() < 0.5 ? 0 : 1;
        if (eBas !== aBas) { sentBit = Math.random() < 0.5 ? 0 : 1; sentBas = eBas; }
      }
      var bBas = Math.random() < 0.5 ? 0 : 1;
      var bBit = (bBas === sentBas) ? sentBit : (Math.random() < 0.5 ? 0 : 1);
      var keep = (aBas === bBas);
      var err = keep && (aBit !== bBit);
      if (keep) { matched++; if (err) errors++; }
      rows.push({ aBit: aBit, aBas: aBas, bBas: bBas, bBit: bBit, keep: keep, err: err });
    }

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var dx = (W - 110) / N;
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px monospace";
    ctx.fillText("Alice bit", 10, 42);
    ctx.fillText("Hệ cơ sở A", 10, 82);
    ctx.fillText("Hệ cơ sở B", 10, 122);
    ctx.fillText("Bob nhận", 10, 162);
    ctx.fillText("Khóa khớp", 10, 202);

    rows.forEach(function (r, i) {
      var x = 102 + i * dx;
      ctx.fillStyle = "#e2e8f0"; ctx.fillText(String(r.aBit), x, 42);
      ctx.fillStyle = "#38bdf8"; ctx.fillText(r.aBas === 0 ? "+" : "×", x, 82);
      ctx.fillStyle = "#f59e0b"; ctx.fillText(r.bBas === 0 ? "+" : "×", x, 122);
      ctx.fillStyle = "#e2e8f0"; ctx.fillText(String(r.bBit), x, 162);
      if (r.keep) {
        ctx.fillStyle = r.err ? "#ef4444" : "#2dd4bf";
        ctx.fillText(r.err ? "✗" : "✓", x, 202);
      } else {
        ctx.fillStyle = "#475569"; ctx.fillText("·", x, 202);
      }
    });

    var qber = matched > 0 ? (errors / matched) * 100 : 0;
    out.textContent = "Khớp cơ sở: " + matched + "/" + N + " bit · Sai lệch QBER = " + qber.toFixed(1) + "% (" + errors + "/" + matched + ") → " +
      (qber > 8 ? "🚨 PHÁT HIỆN NGHE LÉN (EVE)! Hủy khóa ngay!" : "✅ Kênh an toàn — tạo khóa bí mật thành công.");
  }

  document.getElementById("bb-run").addEventListener("click", runSim);
  eveEl.addEventListener("change", runSim);
  runSim();
})();
</script>
