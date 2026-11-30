---
layout: post
title: 03-01-02 Vướng víu Lượng tử, Nghịch lý EPR & Trò chơi CHSH
chapter: '03'
order: 2
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter03
lesson_type: required
---

> **Cuộc tranh luận vĩ đại nhất thế kỷ 20:** Năm 1935, Einstein, Podolsky và Rosen (EPR) gọi vướng víu lượng tử là *"tác động ma quái từ xa"* và tin rằng tự nhiên phải có các biến ẩn cục bộ quyết định sẵn kết quả đo. Năm 1964, John Bell biến tranh luận triết học này thành một **bất đẳng thức kiểm chứng được bằng thí nghiệm** — và tự nhiên đã đứng về phía Cơ học Lượng tử (giải Nobel Vật lý 2022 cho Aspect, Clauser và Zeilinger)!

## 1. Bản đồ kiến thức nền

1. **Tích Tensor & Trạng thái Bell:** Hệ 2 qubit sống trong $\mathbb{C}^2 \otimes \mathbb{C}^2 = \mathbb{C}^4$. Một trạng thái **vướng víu (entangled)** như trạng thái Bell:
   $$\lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$$
   **không thể tách** thành tích $\lvert\psi_A\rangle \otimes \lvert\psi_B\rangle$! Dù hai hạt ở cách nhau hàng triệu km, đo hạt A ra $0$ lập tức xác định hạt B cũng ra $0$ (và ngược lại) — nhưng **không truyền thông tin nhanh hơn ánh sáng** vì kết quả cục bộ ở mỗi bên hoàn toàn ngẫu nhiên $50/50$.
2. **Trò chơi CHSH (MIT 8.370x):** Alice và Bob bị tách rời (không được liên lạc). Trọng tài gửi bit ngẫu nhiên $x \in \{0,1\}$ cho Alice và $y \in \{0,1\}$ cho Bob; họ phải trả về $a, b \in \{0,1\}$ sao cho $a \oplus b = x \cdot y$.
   - **Mọi chiến lược cổ điển (biến ẩn cục bộ):** thắng tối đa **$75\%$** (tương đương bất đẳng thức CHSH $S \le 2$).
   - **Chiến lược lượng tử dùng cặp Bell $\lvert\Phi^+\rangle$:** đo ở góc lệch $\pi/8$ ($22{,}5^\circ$ trên không gian trạng thái, $45^\circ$ trên quả cầu Bloch) đạt xác suất thắng $\cos^2(\pi/8) \approx \mathbf{85{,}4\%}$ ($S = 2\sqrt{2} \approx 2{,}828$)!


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


## 2. Ví dụ tính tay kiểm chứng được

**Bài toán:** Chứng minh trạng thái $\lvert\Phi^+\rangle = \frac{1}{\sqrt{2}}(\lvert 00\rangle + \lvert 11\rangle)$ không thể tách thành $(\alpha\lvert 0\rangle + \beta\lvert 1\rangle)\otimes(\gamma\lvert 0\rangle + \delta\lvert 1\rangle)$.

**Lời giải từng bước:**
1. Khai triển tích tensor: $\alpha\gamma\lvert 00\rangle + \alpha\delta\lvert 01\rangle + \beta\gamma\lvert 10\rangle + \beta\delta\lvert 11\rangle$.
2. So sánh hệ số với $\lvert\Phi^+\rangle$: ta phải có $\alpha\gamma = \frac{1}{\sqrt{2}}$, $\beta\delta = \frac{1}{\sqrt{2}}$, đồng thời $\alpha\delta = 0$ và $\beta\gamma = 0$.
3. Nhân hai phương trình đầu: $(\alpha\gamma)(\beta\delta) = \frac{1}{2} \ne 0$. Nhưng nhân hai phương trình sau: $(\alpha\delta)(\beta\gamma) = 0$ — **mâu thuẫn!** Vậy $\lvert\Phi^+\rangle$ thực sự vướng víu.

## 3. Bài tập tự luyện

1. Kiểm tra xem trạng thái $\lvert\psi\rangle = \frac{1}{2}(\lvert 00\rangle + \lvert 01\rangle + \lvert 10\rangle + \lvert 11\rangle)$ có vướng víu không?
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
<strong>Không vướng víu</strong> (trạng thái tách được), vì $\lvert\psi\rangle = \frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle) \otimes \frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle) = \lvert +\rangle\otimes\lvert +\rangle$.
</details>

## 4. Tài liệu tham khảo
- Daniel F. Styer, [*A Brief History of Quantum Mechanics (EPR, Bell 1964, Aspect 1982)*](https://www2.oberlin.edu/physics/dstyer/StrangeQM/history.html).
- MITx 8.370x, [*Trò chơi CHSH và Mermin trên OpenER*](https://opener.com.vn/courses/quantum-information-science).
