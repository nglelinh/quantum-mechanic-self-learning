---
layout: post
title: 01-01-01 Năm Tiên đề Cơ học Lượng tử & Quy tắc Born
chapter: '01'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter01
lesson_type: required
---

> **Câu hỏi khởi nguồn:** Mọi định luật kỳ lạ của thế giới lượng tử — chồng chập, sụp đổ hàm sóng, kỳ vọng năng lượng — thực ra chỉ chảy ra từ đúng **5 tiên đề ngắn gọn** giống như hình học Euclid xây từ 5 tiên đề vậy.

## 1. Bản đồ kiến thức nền

Theo [C. L. Tang — Chương 2: Basic Postulates](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf) và [MIT OCW 8.04](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), toàn bộ bộ khung Cơ học Lượng tử phi tương đối tính dựa trên 5 tiên đề:

1. **Tiên đề Trạng thái:** Trạng thái hệ vật lý được mô tả trọn vẹn bởi một vector đơn vị $\lvert\psi\rangle \in \mathcal{H}$ với $\langle\psi\vert\psi\rangle = 1$.
2. **Tiên đề Đại lượng đo (Observables):** Mỗi đại lượng vật lý đo được tương ứng với một toán tử Hermite $\hat{A}$.
3. **Tiên đề Kết quả đo & Quy tắc Born:** Kết quả đo $\hat{A}$ chỉ có thể là một trong các trị riêng $a_n$, với xác suất $P(a_n) = \lvert\langle a_n\vert\psi\rangle\rvert^2$.
4. **Tiên đề Sụp đổ (Projection Postulate):** Ngay sau khi đo được $a_n$, trạng thái hệ sụp đổ về vector riêng tương ứng $\lvert a_n\rangle$.
5. **Tiên đề Tiến hóa theo thời gian:** Khi không bị đo, hệ tiến hóa liên tục và khả nghịch theo phương trình Schrödinger $i\hbar\frac{d}{dt}\lvert\psi(t)\rangle = \hat{H}\lvert\psi(t)\rangle$.

## 2. Khung giải thích (nên đọc chậm)

### 2.1. Giá trị kỳ vọng và Độ bất định

Khi chuẩn bị $N$ hệ giống hệt nhau ở trạng thái $\lvert\psi\rangle = \sum_n c_n\lvert a_n\rangle$ (với $\sum_n \lvert c_n\rvert^2 = 1$), giá trị trung bình (*expectation value*) của đại lượng $\hat{A}$ là:
$$\langle\hat{A}\rangle_\psi = \langle\psi\vert\hat{A}\vert\psi\rangle = \sum_n a_n \lvert c_n\rvert^2$$
Và độ lệch chuẩn (*uncertainty*) của $\hat{A}$ là:
$$\Delta A = \sqrt{\langle\hat{A}^2\rangle_\psi - \langle\hat{A}\rangle_\psi^2}$$
Lưu ý quan trọng: $\langle\hat{A}\rangle$ **không nhất thiết** là một giá trị mà một phép đo đơn lẻ có thể trả về! Ví dụ trong phòng thí nghiệm bên dưới, năng lượng đo được mỗi lần chỉ có thể là $1$, $4$ hoặc $9\text{ eV}$, nhưng kỳ vọng trung bình lại có thể là $2{,}5\text{ eV}$.


<div class="qm-lab" id="lab-born">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Quy tắc Born &amp; Thống kê Phép đo Lượng tử</div>
  <div class="qm-controls">
    <label>Biên độ $c_1$: <input type="range" id="br-c1" min="0" max="10" step="0.5" value="6"> <span id="br-c1-v">6</span></label>
    <label>Biên độ $c_2$: <input type="range" id="br-c2" min="0" max="10" step="0.5" value="4"> <span id="br-c2-v">4</span></label>
    <label>Biên độ $c_3$: <input type="range" id="br-c3" min="0" max="10" step="0.5" value="2"> <span id="br-c3-v">2</span></label>
    <button type="button" class="qm-btn" id="br-m1">Đo 1 lần</button>
    <button type="button" class="qm-btn" id="br-m100">Đo 100 lần</button>
    <button type="button" class="qm-btn secondary" id="br-rst">Đặt lại</button>
  </div>
  <canvas id="br-canvas" width="760" height="260"></canvas>
  <div class="qm-readout" id="br-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("br-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var els = [document.getElementById("br-c1"), document.getElementById("br-c2"), document.getElementById("br-c3")];
  var out = document.getElementById("br-readout");
  var counts = [0, 0, 0], lastHit = -1;

  function probs() {
    var v = els.map(function (e) { return parseFloat(e.value); });
    var norm2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2] || 1;
    return [v[0] * v[0] / norm2, v[1] * v[1] / norm2, v[2] * v[2] / norm2];
  }

  function measure(n) {
    var p = probs();
    for (var i = 0; i < n; i++) {
      var r = Math.random();
      var idx = r < p[0] ? 0 : (r < p[0] + p[1] ? 1 : 2);
      counts[idx]++; lastHit = idx;
    }
    draw();
  }

  function draw() {
    els.forEach(function (e, i) { document.getElementById("br-c" + (i + 1) + "-v").textContent = e.value; });
    var W = c.width, H = c.height;
    var p = probs();
    var tot = counts[0] + counts[1] + counts[2];
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var labels = ["|E₁⟩ (1 eV)", "|E₂⟩ (4 eV)", "|E₃⟩ (9 eV)"];
    var colors = ["#38bdf8", "#2dd4bf", "#f59e0b"];
    for (var i = 0; i < 3; i++) {
      var bx = 90 + i * 225;
      var hTheory = p[i] * 175;
      var hExp = tot > 0 ? (counts[i] / tot) * 175 : 0;
      ctx.fillStyle = "rgba(148,163,184,0.28)";
      ctx.fillRect(bx, H - 45 - hTheory, 56, hTheory);
      ctx.strokeStyle = colors[i]; ctx.lineWidth = 2;
      ctx.strokeRect(bx, H - 45 - hTheory, 56, hTheory);

      ctx.fillStyle = colors[i];
      ctx.fillRect(bx + 68, H - 45 - hExp, 56, hExp);

      ctx.fillStyle = "#e2e8f0"; ctx.font = "12px monospace";
      ctx.fillText(labels[i], bx + 18, H - 22);
      ctx.fillText("LT:" + (p[i] * 100).toFixed(0) + "%", bx + 4, H - 52 - hTheory);
      if (tot > 0) ctx.fillText("TN:" + ((counts[i] / tot) * 100).toFixed(0) + "%", bx + 72, H - 52 - hExp);
    }
    var expE = p[0] * 1 + p[1] * 4 + p[2] * 9;
    out.textContent = "Số phép đo: " + tot + (lastHit >= 0 ? (" · Kết quả vừa sụp đổ: " + labels[lastHit]) : "") + " · Kỳ vọng ⟨H⟩ = " + expE.toFixed(2) + " eV (Cột viền = Lý thuyết Born, Cột đặc = Thực nghiệm)";
  }

  document.getElementById("br-m1").addEventListener("click", function () { measure(1); });
  document.getElementById("br-m100").addEventListener("click", function () { measure(100); });
  document.getElementById("br-rst").addEventListener("click", function () { counts = [0, 0, 0]; lastHit = -1; draw(); });
  els.forEach(function (e) { e.addEventListener("input", function () { counts = [0, 0, 0]; lastHit = -1; draw(); }); });
  draw();
})();
</script>


## 3. Ví dụ tính tay kiểm chứng được

**Bài toán:** Một hạt ở trạng thái chồng chập chưa chuẩn hóa $\lvert\tilde{\psi}\rangle = 3\lvert E_1\rangle + 4i\lvert E_2\rangle$ với $E_1 = 1\text{ eV}$ và $E_2 = 5\text{ eV}$. Tính: (a) hằng số chuẩn hóa, (b) xác suất đo được $E_1, E_2$, (c) kỳ vọng $\langle\hat{H}\rangle$ và độ bất định $\Delta E$.

**Lời giải từng bước:**
1. **Chuẩn hóa:** $\langle\tilde{\psi}\vert\tilde{\psi}\rangle = 3^2 + \lvert 4i\rvert^2 = 9 + 16 = 25 \Rightarrow \lvert\psi\rangle = \frac{3}{5}\lvert E_1\rangle + \frac{4i}{5}\lvert E_2\rangle$.
2. **Xác suất Born:** $P(E_1) = (3/5)^2 = 9/25 = 36\%$, $P(E_2) = \lvert 4i/5\rvert^2 = 16/25 = 64\%$ (tổng đúng bằng $100\%$).
3. **Kỳ vọng năng lượng:** $\langle\hat{H}\rangle = 0{,}36(1) + 0{,}64(5) = 0{,}36 + 3{,}20 = 3{,}56\text{ eV}$.
4. **Độ bất định $\Delta E$:** $\langle\hat{H}^2\rangle = 0{,}36(1^2) + 0{,}64(5^2) = 16{,}36\text{ eV}^2 \Rightarrow \Delta E = \sqrt{16{,}36 - 3{,}56^2} = \sqrt{3{,}6864} = 1{,}92\text{ eV}$.

## 4. Bài tập tự luyện

1. Nếu một hạt có hàm sóng $\psi(x) = A e^{-x^2/(2a^2)}$ trên toàn trục thực $(-\infty, +\infty)$, tìm hằng số chuẩn hóa $A > 0$. (Gợi ý: $\int_{-\infty}^{\infty} e^{-u^2}\,du = \sqrt{\pi}$.)
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$1 = A^2 \int_{-\infty}^{\infty} e^{-x^2/a^2}\,dx = A^2 (a\sqrt{\pi}) \Rightarrow A = (a^2\pi)^{-1/4}$.
</details>

## 5. Tài liệu tham khảo
- C. L. Tang, [*Fundamentals of Quantum Mechanics — Ch. 2: Basic Postulates*](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf).
- Live Science, [*Quantum mechanics: Definitions, axioms, and key concepts*](https://www.livescience.com/33816-quantum-mechanics-explanation.html).
