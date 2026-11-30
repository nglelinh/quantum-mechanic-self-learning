---
layout: post
title: 04-01-01 Viễn tải Lượng tử, Mã hóa Siêu đặc & Deutsch–Jozsa
chapter: '04'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter04
lesson_type: required
---

> **Định lý Không Sao Chép (No-Cloning Theorem):** Bạn không thể photocopy một trạng thái lượng tử chưa biết $\lvert\psi\rangle$. Vậy làm sao chuyển trọn vẹn trạng thái $\lvert\psi\rangle$ từ Alice sang Bob chỉ bằng 2 bit cổ điển? Câu trả lời là **Viễn tải Lượng tử (Quantum Teleportation)**!

## 1. Bản đồ kiến thức nền (Theo MIT 8.370x — Phần 2)

1. **Viễn tải Lượng tử (Teleportation):** Tiêu thụ 1 cặp vướng víu Bell (*ebit*) + gửi **2 bit cổ điển** để chuyển đúng 1 qubit $\lvert\psi\rangle$ từ Alice sang Bob (trạng thái gốc tại Alice bị phá hủy bởi phép đo nên không vi phạm No-Cloning và không truyền nhanh hơn ánh sáng).
2. **Mã hóa Siêu đặc (Superdense Coding):** Quá trình đối ngẫu của Teleportation — Alice chỉ cần gửi **1 qubit** (cùng 1 ebit chia sẻ trước) là truyền được **2 bit cổ điển** cho Bob!
3. **Thuật toán Deutsch–Jozsa:** Cho hàm hộp đen $f: \{0,1\}^n \to \{0,1\}$ đảm bảo hoặc là *hằng số* (constant) hoặc *cân bằng* (balanced). Máy cổ điển cần tối đa $2^{n-1} + 1$ lần gọi hàm để chắc chắn $100\%$; máy lượng tử chỉ cần **đúng 1 lần gọi hàm** nhờ kỹ thuật *phase kickback* và giao thoa Hadamard $H^{\otimes n}$!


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


## 2. Ví dụ tính tay kiểm chứng được (Đại số Teleportation)

Trạng thái ban đầu của 3 qubit là $\lvert\psi\rangle\lvert\Phi^+\rangle = (\alpha\lvert 0\rangle + \beta\lvert 1\rangle)\frac{\lvert 00\rangle + \lvert 11\rangle}{\sqrt{2}}$. Sau cổng CNOT và $H$ tại Alice, nhóm theo 4 kết quả đo $(m_1, m_2)$ của Alice ta thu được đồng nhất thức tuyệt đẹp:
$$\frac{1}{2}\Big[\lvert 00\rangle(\alpha\lvert 0\rangle + \beta\lvert 1\rangle) + \lvert 01\rangle(\alpha\lvert 1\rangle + \beta\lvert 0\rangle) + \lvert 10\rangle(\alpha\lvert 0\rangle - \beta\lvert 1\rangle) + \lvert 11\rangle(\alpha\lvert 1\rangle - \beta\lvert 0\rangle)\Big]$$
Dễ kiểm chứng:
- Nếu Alice đo ra $01$, Bob nhận $\alpha\lvert 1\rangle + \beta\lvert 0\rangle = X\lvert\psi\rangle \Rightarrow$ Bob chỉ cần áp dụng $X$ là thu lại $\lvert\psi\rangle$!
- Nếu Alice đo ra $11$, Bob áp dụng $ZX$ là thu lại đúng $\lvert\psi\rangle$!

## 3. Bài tập tự luyện

1. Trong thuật toán Deutsch ($n = 1$), nếu $f(0) = f(1) = 1$ (hàm hằng), tính xác suất đo được $\lvert 0\rangle$ ở thanh ghi đầu ra sau khi áp dụng $H \to U_f \to H$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
Phase kickback gắn pha $(-1)^{f(x)} = -1$ cho cả $\lvert 0\rangle$ và $\lvert 1\rangle$: $-\frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle)$. Qua cổng $H$ cuối cùng cho $-\lvert 0\rangle$, nên xác suất đo ra $\lvert 0\rangle$ là <strong>100%</strong>.
</details>

## 4. Tài liệu tham khảo
- MITx 8.370.2x (Isaac Chuang &amp; Peter Shor), [*Giao thức &amp; Thuật toán Lượng tử trên OpenER*](https://opener.com.vn/courses/quantum-information-science).
