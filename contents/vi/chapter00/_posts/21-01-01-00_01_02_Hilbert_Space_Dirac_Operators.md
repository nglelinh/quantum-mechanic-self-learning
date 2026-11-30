---
layout: post
title: 00-01-02 Không gian Hilbert, Ký hiệu Bra–Ket Dirac & Toán tử Hermite
chapter: '00'
order: 2
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter00
lesson_type: required
---

> **Tại sao Cơ học Lượng tử lại dùng đại số tuyến tính trên số phức?** Năm 1926, Heisenberg xây dựng *cơ học ma trận* còn Schrödinger xây dựng *cơ học sóng* — hai ngôn ngữ tưởng như đối lập hoàn toàn cho tới khi Schrödinger và Dirac chứng minh cả hai chỉ là hai hệ tọa độ khác nhau của cùng một **không gian Hilbert phức**.

## 1. Bản đồ kiến thức nền

1. **Không gian Hilbert $\mathcal{H}$:** Không gian vector trên trường số phức $\mathbb{C}$ trang bị tích trong $\langle\phi\vert\psi\rangle$ và đầy đủ theo chuẩn $\lVert\psi\rVert = \sqrt{\langle\psi\vert\psi\rangle}$.
2. **Ký hiệu Bra–Ket của Dirac:** Vector cột gọi là *ket* $\lvert\psi\rangle$, vector hàng liên hợp phức gọi là *bra* $\langle\phi\rvert = (\lvert\phi\rangle)^\dagger$.
3. **Toán tử Hermite & Định lý Phổ:** Mọi đại lượng đo được (*observable*) như vị trí $\hat{x}$, động lượng $\hat{p}$, năng lượng $\hat{H}$ hay spin $\hat{S}_z$ đều tương ứng với toán tử Hermite $\hat{A}^\dagger = \hat{A}$, đảm bảo mọi trị riêng đều là **số thực** và các vector riêng tạo thành cơ sở trực chuẩn.

## 2. Khung giải thích (nên đọc chậm)

### 2.1. Quy tắc làm việc với Bra–Ket

Cho hai trạng thái trong $\mathbb{C}^2$:
$$\lvert\psi\rangle = \begin{pmatrix} \alpha_1 \\ \alpha_2 \end{pmatrix}, \qquad \lvert\phi\rangle = \begin{pmatrix} \beta_1 \\ \beta_2 \end{pmatrix}$$
Khi đó:
- **Bra** là chuyển vị liên hợp: $\langle\phi\rvert = (\beta_1^*,\; \beta_2^*)$.
- **Tích trong (Bracket):** $\langle\phi\vert\psi\rangle = \beta_1^*\alpha_1 + \beta_2^*\alpha_2 \in \mathbb{C}$, thoả tính phản đối xứng liên hợp $\langle\phi\vert\psi\rangle = \langle\psi\vert\phi\rangle^*$.
- **Toán tử chiếu (Outer product):** $\hat{P}_\phi = \lvert\phi\rangle\langle\phi\rvert$ là ma trận $2\times 2$ thoả $\hat{P}_\phi^2 = \hat{P}_\phi$.

### 2.2. Toán tử Hermite và Giao hoán tử (Commutator)

Một toán tử $\hat{A}$ là **Hermite** nếu $\langle\phi\vert\hat{A}\psi\rangle = \langle\hat{A}\phi\vert\psi\rangle$ với mọi $\lvert\psi\rangle, \lvert\phi\rangle$. Hai hệ quả cực kỳ quan trọng:
1. Mọi giá trị riêng $a_n$ trong $\hat{A}\lvert a_n\rangle = a_n\lvert a_n\rangle$ đều là **số thực** (kết quả đo trên đồng hồ thí nghiệm luôn là số thực!).
2. Hai vector riêng ứng với hai trị riêng khác nhau thì **trực giao**: $\langle a_m\vert a_n\rangle = \delta_{mn}$.

**Giao hoán tử** $[\hat{A}, \hat{B}] = \hat{A}\hat{B} - \hat{B}\hat{A}$ đo mức độ "không tương thích" giữa hai phép đo. Trong biểu diễn Schrödinger ([C. L. Tang](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf)):
$$\hat{x} = x, \qquad \hat{p}_x = -i\hbar\frac{\partial}{\partial x} \quad\Longrightarrow\quad [\hat{x}, \hat{p}_x] = i\hbar$$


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


## 3. Ví dụ tính tay kiểm chứng được

**Bài toán:** Cho toán tử Pauli $\hat{\sigma}_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$. Hãy: (a) chứng minh $\hat{\sigma}_y$ là Hermite, (b) tìm trị riêng và vector riêng chuẩn hoá, (c) kiểm tra tính trực giao.

**Lời giải từng bước:**
1. **Kiểm tra Hermite:** Chuyển vị $\hat{\sigma}_y^T = \begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$, lấy liên hợp phức $(\hat{\sigma}_y^T)^* = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \hat{\sigma}_y$. Vậy $\hat{\sigma}_y^\dagger = \hat{\sigma}_y$.
2. **Phương trình đặc trưng:** $\det(\hat{\sigma}_y - \lambda I) = \lambda^2 - (-i)(i) = \lambda^2 - 1 = 0 \Rightarrow \lambda = +1,\; -1$ (đều thực!).
3. **Vector riêng chuẩn hoá:**
   - Với $\lambda = +1$: $\lvert +i\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ i \end{pmatrix}$.
   - Với $\lambda = -1$: $\lvert -i\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -i \end{pmatrix}$.
4. **Kiểm tra trực giao:** $\langle +i\vert -i\rangle = \frac{1}{2}(1\cdot 1 + (-i)(-i)) = \frac{1}{2}(1 - 1) = 0$. Đúng chuẩn định lý Phổ!

## 4. Bài tập tự luyện

1. Tính giao hoán tử $[\hat{x}, \hat{p}_x]\psi(x)$ bằng cách khai triển đạo hàm tích $\frac{\partial}{\partial x}(x\psi(x))$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$[\hat{x}, \hat{p}_x]\psi = -i\hbar\left[x\psi'(x) - \frac{\partial}{\partial x}(x\psi(x))\right] = -i\hbar[x\psi'(x) - \psi(x) - x\psi'(x)] = i\hbar\psi(x)$. Suy ra $[\hat{x}, \hat{p}_x] = i\hbar$.
</details>

2. Cho $\lvert\psi\rangle = \frac{1}{\sqrt{5}}\begin{pmatrix} 1 \\ 2i \end{pmatrix}$. Kiểm tra điều kiện chuẩn hoá $\langle\psi\vert\psi\rangle = 1$ và tính xác suất đo được trạng thái $\lvert +\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$\langle\psi\vert\psi\rangle = \frac{1}{5}(1^2 + \lvert 2i\rvert^2) = \frac{1+4}{5} = 1$. Tích trong $\langle +\vert\psi\rangle = \frac{1}{\sqrt{10}}(1 + 2i)$, nên xác suất $\lvert\langle +\vert\psi\rangle\rvert^2 = \frac{1^2+2^2}{10} = 0{,}5$.
</details>

## 5. Tài liệu tham khảo
- Leonard Susskind, [*Quantum Mechanics — The Theoretical Minimum (Stanford)*](https://theoreticalminimum.com/courses/quantum-mechanics/2012/winter).
- MITx 8.370x (Chuang &amp; Shor), [*Quantum Information Science — Phần 1: Nền tảng*](https://opener.com.vn/courses/quantum-information-science).
- C. L. Tang, [*Fundamentals of Quantum Mechanics — Ch. 2: Mathematical Tools*](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf).
