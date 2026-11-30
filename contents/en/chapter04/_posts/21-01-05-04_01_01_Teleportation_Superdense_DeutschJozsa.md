---
layout: post
title: 04-01-01 Quantum Teleportation, Superdense Coding & Deutsch-Jozsa
chapter: '04'
order: 1
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter04
lesson_type: required
---

Quantum teleportation transfers an unknown state $\lvert\psi\rangle$ using one shared Bell pair and two classical bits, while the Deutsch–Jozsa algorithm distinguishes constant from balanced Boolean functions in a single oracle query.


<div class="qm-lab" id="lab-teleport">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Mạch Viễn tải Lượng tử (Quantum Teleportation) từng bước</div>
  <div class="qm-controls">
    <label>Biên độ $\alpha = \cos(\theta/2)$: <input type="range" id="tp-th" min="0" max="180" value="50"> <span id="tp-th-v">50°</span></label>
    <button type="button" class="qm-btn" id="tp-next">Bước tiếp theo →</button>
    <button type="button" class="qm-btn secondary" id="tp-rst">Về Bước 0</button>
  </div>
  <canvas id="tp-canvas" width="760" height="240"></canvas>
  <div class="qm-readout" id="tp-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("tp-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var thEl = document.getElementById("tp-th"), out = document.getElementById("tp-readout");
  var step = 0, meas = [0, 1];
  var labels = [
    "Bước 0: Alice giữ |ψ⟩ cần gửi; Alice & Bob chia sẻ cặp vướng víu |Φ⁺⟩.",
    "Bước 1: Alice áp dụng CNOT (q₀ → q₁) để vướng víu |ψ⟩ vào nửa cặp Bell.",
    "Bước 2: Alice áp dụng cổng Hadamard H lên q₀.",
    "Bước 3: Alice đo (q₀, q₁) nhận 2 bit cổ điển m₁m₂ và gửi cho Bob qua kênh thường.",
    "Bước 4: Bob áp dụng X^(m₂) và Z^(m₁) → Khôi phục CHÍNH XÁC |ψ⟩ (không sao chép, không vượt vận tốc ánh sáng)!"
  ];

  function draw() {
    var th = parseFloat(thEl.value) * Math.PI / 180;
    document.getElementById("tp-th-v").textContent = thEl.value + "°";
    var a = Math.cos(th / 2).toFixed(2), b = Math.sin(th / 2).toFixed(2);

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var ys = [56, 120, 184];
    var names = ["q₀ (Alice |ψ⟩)", "q₁ (Alice Bell)", "q₂ (Bob Bell)"];
    ys.forEach(function (y, i) {
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(130, y); ctx.lineTo(W - 30, y); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.font = "12px monospace"; ctx.fillText(names[i], 14, y + 4);
    });

    // Bell pair link
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(165, ys[1]); ctx.lineTo(165, ys[2]); ctx.stroke();
    ctx.fillStyle = "#38bdf8"; ctx.fillText("|Φ⁺⟩", 172, 156);

    function gate(x, y, txt, active) {
      ctx.fillStyle = active ? "#2dd4bf" : "#1e293b";
      ctx.strokeStyle = active ? "#f59e0b" : "#64748b";
      ctx.lineWidth = 2;
      ctx.fillRect(x - 20, y - 16, 40, 32); ctx.strokeRect(x - 20, y - 16, 40, 32);
      ctx.fillStyle = active ? "#0f172a" : "#94a3b8"; ctx.font = "bold 13px monospace";
      ctx.fillText(txt, x - (txt.length * 4), y + 5);
    }

    // Step 1: CNOT
    ctx.strokeStyle = step >= 1 ? "#2dd4bf" : "#475569"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(270, ys[0]); ctx.lineTo(270, ys[1]); ctx.stroke();
    ctx.fillStyle = step >= 1 ? "#2dd4bf" : "#64748b";
    ctx.beginPath(); ctx.arc(270, ys[0], 6, 0, Math.PI * 2); ctx.fill();
    gate(270, ys[1], "⊕", step >= 1);

    // Step 2: H
    gate(370, ys[0], "H", step >= 2);

    // Step 3: Measure
    gate(470, ys[0], "M₁", step >= 3);
    gate(470, ys[1], "M₂", step >= 3);

    // Step 4: Bob corrections
    gate(610, ys[2], "X/Z", step >= 4);
    if (step >= 4) {
      ctx.fillStyle = "#f59e0b"; ctx.font = "bold 13px monospace";
      ctx.fillText("|ψ⟩=" + a + "|0⟩+" + b + "|1⟩", 645, ys[2] + 5);
    }

    out.textContent = labels[step] + "  (Trạng thái mục tiêu: " + a + "|0⟩ + " + b + "|1⟩" + (step >= 3 ? (" · Đo: m₁=" + meas[0] + ", m₂=" + meas[1]) : "") + ")";
  }

  document.getElementById("tp-next").addEventListener("click", function () {
    step = (step + 1) % 5;
    if (step === 3) meas = [Math.random() < 0.5 ? 0 : 1, Math.random() < 0.5 ? 0 : 1];
    draw();
  });
  document.getElementById("tp-rst").addEventListener("click", function () { step = 0; draw(); });
  thEl.addEventListener("input", draw);
  draw();
})();
</script>
