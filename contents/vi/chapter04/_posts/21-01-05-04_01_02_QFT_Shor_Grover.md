---
layout: post
title: 04-01-02 Biến đổi Fourier Lượng tử (QFT), Shor & Grover
chapter: '04'
order: 2
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter04
lesson_type: required
---

> **Vì sao cả ngành mật mã toàn cầu đang chuẩn bị cho "Q-Day"?** Thuật toán Shor (1994) phá vỡ bài toán phân tích thừa số nguyên tố RSA trong thời gian đa thức nhờ **Biến đổi Fourier Lượng tử (QFT)** — biến một bài toán mất hàng tỷ năm trên siêu máy tính cổ điển thành vài giờ trên máy tính lượng tử chịu lỗi đủ lớn!

## 1. Bản đồ kiến thức nền (Theo MIT 8.370x &amp; McKinsey 2025)

1. **Biến đổi Fourier Lượng tử (QFT):** Ánh xạ trạng thái cơ sở $\lvert x\rangle \mapsto \frac{1}{\sqrt{N}}\sum_{k=0}^{N-1} e^{2\pi i x k / N}\lvert k\rangle$ chỉ cần $O(n^2)$ cổng cho $N = 2^n$ chiều (tăng tốc mũ so với FFT cổ điển $O(n2^n)$), làm lõi cho thuật toán **Ước lượng Pha (QPE)**.
2. **Thuật toán Shor:** Quy bài toán phân tích số $N = p\cdot q$ về bài toán **tìm chu kỳ $r$** của hàm $f(x) = a^x \bmod N$ bằng QPE/QFT. Chính nguy cơ này thúc đẩy chuẩn **Mật mã Hậu Lượng tử (PQC)** như [báo cáo McKinsey 2025](https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-year-of-quantum-from-concept-to-reality-in-2025) nhấn mạnh.
3. **Thuật toán Tìm kiếm Grover:** Tìm 1 mục tiêu trong $N$ phần tử chưa sắp xếp chỉ trong $O(\sqrt{N})$ bước (so với $O(N)$ cổ điển). Về mặt hình học, mỗi vòng gồm **Oracle** (lật dấu biên độ mục tiêu) + **Diffusion** (phản xạ quanh giá trị trung bình), xoay trạng thái một góc $2\theta$ tiến thẳng về mục tiêu với $\sin\theta = 1/\sqrt{N}$.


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


## 2. Ví dụ tính tay kiểm chứng được (Grover với $N = 4$)

Với $N = 4$ (2 qubit), $\sin\theta = 1/\sqrt{4} = 1/2 \Rightarrow \theta = 30^\circ$:
1. Khởi tạo đều: mọi biên độ bằng $+0{,}5$.
2. **Oracle** lật dấu phần tử mục tiêu: $(0{,}5,\; 0{,}5,\; -0{,}5,\; 0{,}5)$. Trung bình mới $\mu = (0{,}5+0{,}5-0{,}5+0{,}5)/4 = 0{,}25$.
3. **Diffusion** ($a_i \mapsto 2\mu - a_i = 0{,}5 - a_i$): ba phần tử nhiễu thành $0{,}5 - 0{,}5 = 0$; phần tử mục tiêu thành $0{,}5 - (-0{,}5) = \mathbf{1{,}0}$!
Sau **đúng 1 bước duy nhất**, xác suất tìm đúng mục tiêu đạt chính xác $100\%$ ($\sin(3\times 30^\circ) = \sin 90^\circ = 1$)!

## 3. Bài tập tự luyện

1. Nếu $N = 10^6$ mục không sắp xếp, thuật toán Grover cần khoảng bao nhiêu lần gọi Oracle để đạt xác suất thành công gần $100\%$?
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$k \approx \frac{\pi}{4}\sqrt{N} = \frac{\pi}{4} \times 1000 \approx 785$ lần (giảm hơn 600 lần so với trung bình $500{,}000$ lần tìm kiếm cổ điển).
</details>

## 4. Tài liệu tham khảo
- MITx 8.370.2x (Isaac Chuang &amp; Peter Shor), [*QFT, Shor &amp; Grover trên OpenER*](https://opener.com.vn/courses/quantum-information-science).
- McKinsey &amp; Company (2025), [*The Year of Quantum: Q-Day &amp; Post-Quantum Cryptography*](https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-year-of-quantum-from-concept-to-reality-in-2025).
