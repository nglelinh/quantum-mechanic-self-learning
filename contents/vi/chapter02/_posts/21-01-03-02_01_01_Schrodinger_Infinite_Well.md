---
layout: post
title: 02-01-01 Phương trình Schrödinger & Hạt trong Giếng Thế Vô Hạn 1D
chapter: '02'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter02
lesson_type: required
---

> **Câu hỏi khởi nguồn:** Tại sao năng lượng của electron trong nguyên tử chỉ nhận các giá trị rời rạc $E_1, E_2, E_3, \dots$ chứ không liên tục như một hòn bi cổ điển? Câu trả lời giống hệt dây đàn guitar: sóng bị nhốt giữa hai vách cứng chỉ có thể tạo thành các **sóng dừng**!

### Video ngắn: Phương trình Schrödinger và Giếng thế Vô hạn 1D

<div class="reel-video" style="text-align:center;margin:1.5rem 0;">
<video controls playsinline preload="metadata" style="width:100%;max-width:360px;height:auto;aspect-ratio:9/16;border-radius:8px;background:#0e0e10;" src="{{ site.baseurl }}/public/videos/reels/schrodinger-well.mp4"></video>
</div>

Video dài khoảng 36 giây (thuyết minh tiếng Việt): phương trình Schrödinger, điều kiện biên tạo sóng dừng lượng tử hóa E_n = n² E_1 và tính tay xác suất tìm hạt ở nửa giữa giếng bằng 81,8%.

## 1. Bản đồ kiến thức nền

1. **Phương trình Schrödinger phụ thuộc thời gian (TDSE):** Theo [C. L. Tang](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf) và [MIT OCW 8.04 Lecture 6](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-6/), đây là định luật động lực học trung tâm thay thế $F = ma$:
   $$i\hbar\frac{\partial \Psi(x, t)}{\partial t} = \hat{H}\Psi(x,t) = \left(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x)\right)\Psi(x, t)$$
2. **Tách biến & Trạng thái dừng (TISE):** Khi $V(x)$ không đổi theo thời gian, đặt $\Psi_n(x, t) = \psi_n(x)e^{-iE_n t/\hbar}$ ta thu được bài toán trị riêng:
   $$\hat{H}\psi_n(x) = E_n\psi_n(x)$$
3. **Chồng chập & Dao động lượng tử:** Một trạng thái dừng thuần $\psi_n$ có mật độ $\lvert\Psi_n(x,t)\rvert^2 = \lvert\psi_n(x)\rvert^2$ đứng yên mãi mãi. Nhưng chồng chập $\frac{1}{\sqrt{2}}(\Psi_1 + \Psi_2)$ lại dao động qua lại với tần số nhịp $\omega_{21} = (E_2 - E_1)/\hbar$!

## 2. Khung giải thích: Giải giếng thế vô hạn 1D

Xét hạt khối lượng $m$ nhốt trong $[0, L]$ ($V = 0$ bên trong, $V = \infty$ ngoài $[0, L]$):
- Bên trong giếng: $\psi''(x) + k^2\psi(x) = 0$ với $k = \sqrt{2mE}/\hbar$.
- Nghiệm tổng quát $\psi(x) = A\sin(kx) + B\cos(kx)$.
- Điều kiện biên $\psi(0) = 0 \Rightarrow B = 0$; và $\psi(L) = 0 \Rightarrow kL = n\pi$ ($n = 1, 2, 3, \dots$).
- Chuẩn hóa $\int_0^L \lvert\psi_n\rvert^2 dx = 1 \Rightarrow A = \sqrt{2/L}$. Ta thu được bộ nghiệm kinh điển:
  $$\psi_n(x) = \sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right), \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2} = n^2 E_1$$

Chú ý: $n = 0$ bị loại vì $\psi_0 \equiv 0$ (không có hạt). Vì vậy năng lượng thấp nhất $E_1 > 0$ gọi là **năng lượng điểm không (zero-point energy)** — hoàn toàn nhất quán với nguyên lý bất định Heisenberg!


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


## 3. Ví dụ tính tay kiểm chứng được

**Bài toán:** Với hạt ở trạng thái cơ bản $\psi_1(x) = \sqrt{2/L}\sin(\pi x/L)$, tính xác suất tìm thấy hạt ở nửa giữa của giếng $[L/4, 3L/4]$.

**Lời giải từng bước:**
$$P\left(\frac{L}{4} \le x \le \frac{3L}{4}\right) = \frac{2}{L}\int_{L/4}^{3L/4} \sin^2\left(\frac{\pi x}{L}\right)\,dx = \frac{1}{L}\int_{L/4}^{3L/4}\left(1 - \cos\frac{2\pi x}{L}\right)\,dx$$
$$= \left[\frac{x}{L} - \frac{1}{2\pi}\sin\frac{2\pi x}{L}\right]_{L/4}^{3L/4} = \frac{1}{2} - \frac{1}{2\pi}(-1 - 1) = \frac{1}{2} + \frac{1}{\pi} \approx 81{,}8\%$$
So với hạt cổ điển (chỉ $50\%$), hạt lượng tử ở $n = 1$ tập trung mạnh ở giữa giếng!

## 4. Bài tập tự luyện

1. Một electron nhốt trong giếng lượng tử bán dẫn rộng $L = 1{,}0\text{ nm}$. Tính năng lượng $E_1$ và bước sóng photon phát ra khi electron nhảy từ mức $n=2$ về $n=1$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$E_1 = \frac{\pi^2(\hbar c)^2}{2(mc^2)L^2} \approx \frac{9{,}87\times 197{,}3^2}{2\times 5{,}11\times 10^5 \times 1^2} \approx 0{,}376\text{ eV}$. Hiệu mức năng lượng $\Delta E = E_2 - E_1 = 3E_1 \approx 1{,}13\text{ eV} \Rightarrow \lambda = hc/\Delta E \approx 1240/1{,}13 \approx 1097\text{ nm}$ (hồng ngoại gần).
</details>

## 5. Tài liệu tham khảo
- MIT OCW 8.04, [*Lecture 6: Time Evolution and the Schrödinger Equation*](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-6/).
- University of St Andrews, [*QuVis: Infinite Square Well Simulations*](https://www.st-andrews.ac.uk/physics/quvis/).
