---
layout: post
title: 05-01-01 Ma trận Mật độ, Sửa lỗi Lượng tử & Mật mã BB84
chapter: '05'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter05
lesson_type: required
---

> **Kẻ thù số 1 của máy tính lượng tử là gì?** Đó là **mất kết hợp lượng tử (Decoherence)**: chỉ một rung động nhiệt hay photon lạc từ môi trường chạm vào qubit cũng đủ phá vỡ chồng chập. Để xây máy tính lượng tử thực thụ (như chip Google Willow 105 qubit cuối năm 2024), ta cần ngôn ngữ **Ma trận Mật độ** và **Mã Sửa Lỗi Lượng tử (QEC)**!

## 1. Bản đồ kiến thức nền (Theo MIT 8.370x — Phần 3)

1. **Ma trận Mật độ (Density Matrix):** Khi hệ ở trạng thái hỗn hợp thống kê (xác suất $p_i$ ở trạng thái $\lvert\psi_i\rangle$), ta mô tả bằng ma trận:
   $$\rho = \sum_i p_i \lvert\psi_i\rangle\langle\psi_i\rvert, \qquad \operatorname{Tr}(\rho) = 1$$
   Trạng thái thuần thỏa $\operatorname{Tr}(\rho^2) = 1$; trạng thái hỗn hợp thỏa $\operatorname{Tr}(\rho^2) < 1$.
2. **Mã Sửa Lỗi Lượng tử (3-qubit &amp; 9-qubit Shor):** Không thể sao chép qubit (No-Cloning), nhưng có thể **mã hóa vướng víu** $\alpha\lvert 0\rangle + \beta\lvert 1\rangle \mapsto \alpha\lvert 000\rangle + \beta\lvert 111\rangle$, rồi đo toán tử chẵn lẻ $Z_1Z_2, Z_2Z_3$ (*syndrome measurement*) để phát hiện và sửa bit bị lật mà **không làm sụp đổ** $\alpha, \beta$!
3. **Phân phối Khóa Lượng tử BB84 (Bennett–Brassard 1984):** Alice gửi từng photon mã hóa ngẫu nhiên trong cơ sở thẳng $+$ ($\lvert 0\rangle, \lvert 1\rangle$) hoặc chéo $\times$ ($\lvert +\rangle, \lvert -\rangle$). Nếu kẻ nghe lén Eve chặn đo giữa đường, Eve đoán sai cơ sở $50\%$ số lần và gây sai lệch $50\%$ trên các bit đó $\Rightarrow$ tỷ lệ lỗi khóa **QBER nhảy vọt lên $25\%$**, lập tức bị Alice và Bob bắt tại trận!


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


## 2. Ví dụ tính tay kiểm chứng được

**Bài toán:** So sánh độ thuần $\operatorname{Tr}(\rho^2)$ của: (a) trạng thái thuần $\lvert +\rangle$ và (b) trạng thái hỗn hợp $50\%\,\lvert 0\rangle + 50\%\,\lvert 1\rangle$.

**Lời giải:**
- Với $\lvert +\rangle$: $\rho_+ = \lvert +\rangle\langle +\rvert = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \Rightarrow \rho_+^2 = \rho_+ \Rightarrow \operatorname{Tr}(\rho_+^2) = 1$ (thuần).
- Với hỗn hợp $50/50$: $\rho_{\text{mix}} = \frac{1}{2}\lvert 0\rangle\langle 0\rvert + \frac{1}{2}\lvert 1\rangle\langle 1\rvert = \frac{1}{2}I \Rightarrow \rho_{\text{mix}}^2 = \frac{1}{4}I \Rightarrow \operatorname{Tr}(\rho_{\text{mix}}^2) = \frac{1}{2} < 1$ (hỗn hợp cực đại).

## 3. Bài tập tự luyện

1. Trong giao thức BB84, nếu Eve chỉ nghe lén trên $40\%$ số photon truyền qua kênh (thay vì $100\%$), tỷ lệ lỗi QBER kỳ vọng trên tập bit khớp cơ sở là bao nhiêu phần trăm?
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
Mỗi photon bị Eve chặn gây sai lệch với xác suất $25\%$. Vậy khi Eve chặn $40\%$ số photon, $\text{QBER} = 0{,}40 \times 25\% = 10\%$.
</details>

## 4. Tài liệu tham khảo
- MITx 8.370.3x, [*Truyền thông Lượng tử, Mã sửa lỗi Shor &amp; BB84 trên OpenER*](https://opener.com.vn/courses/quantum-information-science).
- McKinsey &amp; Company (2025), [*Quantum Error Correction &amp; Quantum Communication*](https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-year-of-quantum-from-concept-to-reality-in-2025).
