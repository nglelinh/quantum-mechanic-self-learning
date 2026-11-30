---
layout: post
title: 01-01-02 Nguyên lý Bất định Heisenberg & Gói sóng Fourier
chapter: '01'
order: 2
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter01
lesson_type: required
---

> **Hiểu lầm phổ biến nhất:** Nguyên lý bất định Heisenberg **không phải** do thước đo hay kính hiển vi của con người còn thô sơ! Ngay cả khi bạn có thiết bị đo hoàn hảo tuyệt đối, bản thân tự nhiên không tồn tại trạng thái lượng tử nào vừa có vị trí sắc nhọn vừa có động lượng xác định.

### Video ngắn: Nguyên lý Bất định Heisenberg và Gói sóng Fourier

<div class="reel-video" style="text-align:center;margin:1.5rem 0;">
<video controls playsinline preload="metadata" style="width:100%;max-width:360px;height:auto;aspect-ratio:9/16;border-radius:8px;background:#0e0e10;" src="{{ site.baseurl }}/public/videos/reels/heisenberg-uncertainty.mp4"></video>
</div>

Video dài khoảng 38 giây (thuyết minh tiếng Việt): bản chất đối ngẫu Fourier của bất đẳng thức Δx·Δp ≥ ħ/2, so sánh electron với quả bóng bowling 6 kg và lý do nguyên tử Hydro không sụp đổ.

## 1. Bản đồ kiến thức nền

Dựa trực tiếp theo [OpenStax University Physics Vol. 3 §7.2](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol3/UP3_7.2.%20The%20Heisenberg%20Uncertainty%20Principle_pg315-318.pdf) và [MIT OCW 8.04](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/):

1. **Sóng phẳng vs Gói sóng (Wave Packet):** Một sóng phẳng thuần $\psi_k(x) = A e^{ikx}$ có động lượng chính xác tuyệt đối $p = \hbar k$ ($\Delta p = 0$), nhưng mật độ xác suất $\lvert\psi_k\rvert^2 = A^2$ trải đều khắp vũ trụ ($\Delta x = \infty$). Muốn "gói" hạt vào một vùng hẹp $\Delta x$, ta bắt buộc phải chồng chập nhiều sóng phẳng với nhiều số sóng $k$ khác nhau (Biến đổi Fourier) — lập tức làm $\Delta p$ phình to!
2. **Bất đẳng thức Robertson–Heisenberg:** Với mọi cặp toán tử Hermite $\hat{A}, \hat{B}$:
   $$\Delta A \cdot \Delta B \ge \frac{1}{2}\lvert\langle[\hat{A}, \hat{B}]\rangle\rvert$$
   Thay $[\hat{x}, \hat{p}_x] = i\hbar$, ta thu được ngay định luật bất định vị trí–động lượng:
   $$\Delta x \cdot \Delta p \ge \frac{\hbar}{2}$$
3. **Bất định Năng lượng–Thời gian:** Một trạng thái kích thích chỉ tồn tại trong thời gian sống ngắn $\Delta t$ không thể có năng lượng sắc nét tuyệt đối: $\Delta E \cdot \Delta t \ge \frac{\hbar}{2}$ (tạo nên độ rộng vạch phổ tự nhiên).


<div class="qm-lab" id="lab-heisenberg">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Gói sóng Gaussian &amp; Đối ngẫu Bất định $\Delta x \cdot \Delta p \ge \hbar/2$</div>
  <div class="qm-controls">
    <label>Độ rộng vị trí $\Delta x$: <input type="range" id="hb-dx" min="0.25" max="2.5" step="0.05" value="0.80"> <span id="hb-dx-v">0.80</span></label>
    <label>Động lượng tâm $k_0$: <input type="range" id="hb-k0" min="1" max="8" step="0.5" value="4"> <span id="hb-k0-v">4.0</span></label>
  </div>
  <canvas id="hb-canvas" width="760" height="270"></canvas>
  <div class="qm-readout" id="hb-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("hb-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var dxEl = document.getElementById("hb-dx");
  var k0El = document.getElementById("hb-k0");
  var out = document.getElementById("hb-readout");

  function draw() {
    var dx = parseFloat(dxEl.value);
    var k0 = parseFloat(k0El.value);
    var dp = 0.5 / dx; // hbar = 1 units -> minimum uncertainty Gaussian
    document.getElementById("hb-dx-v").textContent = dx.toFixed(2);
    document.getElementById("hb-k0-v").textContent = k0.toFixed(1);

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Split left: Position space |psi(x)|^2 & Re(psi), right: Momentum space |phi(p)|^2
    var mid = W / 2;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(mid, 12); ctx.lineTo(mid, H - 12); ctx.stroke();

    // Left panel: Position x in [-5, 5]
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 12.5px monospace";
    ctx.fillText("Không gian Vị trí |ψ(x)|² (Δx = " + dx.toFixed(2) + ")", 22, 26);
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(18, H - 36); ctx.lineTo(mid - 18, H - 36); ctx.stroke();

    // Real part wave inside packet
    ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var i = 0; i <= 200; i++) {
      var x = -5 + (10 * i) / 200;
      var env = Math.exp(-(x * x) / (4 * dx * dx));
      var val = env * Math.cos(k0 * x);
      var px = 18 + (i / 200) * (mid - 36);
      var py = (H - 115) - val * 62;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // |psi(x)|^2
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (var j = 0; j <= 200; j++) {
      var x2 = -5 + (10 * j) / 200;
      var p2 = Math.exp(-(x2 * x2) / (2 * dx * dx));
      var px2 = 18 + (j / 200) * (mid - 36);
      var py2 = (H - 36) - p2 * 165;
      if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
    }
    ctx.stroke();

    // Right panel: Momentum p in [-4, 12]
    ctx.fillStyle = "#f59e0b"; ctx.font = "bold 12.5px monospace";
    ctx.fillText("Không gian Động lượng |φ(p)|² (Δp = " + dp.toFixed(2) + ")", mid + 22, 26);
    ctx.strokeStyle = "#475569"; ctx.beginPath(); ctx.moveTo(mid + 18, H - 36); ctx.lineTo(W - 18, H - 36); ctx.stroke();

    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (var m = 0; m <= 200; m++) {
      var pVal = -2 + (12 * m) / 200;
      var dens = Math.exp(-Math.pow(pVal - k0, 2) / (2 * dp * dp));
      var rx = mid + 18 + (m / 200) * (mid - 36);
      var ry = (H - 36) - dens * 165;
      if (m === 0) ctx.moveTo(rx, ry); else ctx.lineTo(rx, ry);
    }
    ctx.stroke();

    out.textContent = "Đơn vị ℏ = 1 · Δx = " + dx.toFixed(2) + " · Δp = " + dp.toFixed(2) + " · Tích Δx · Δp = " + (dx * dp).toFixed(3) + " (= ℏ/2 cực tiểu Gaussian!)";
  }

  [dxEl, k0El].forEach(function (e) { e.addEventListener("input", draw); });
  draw();
})();
</script>


## 2. Ví dụ tính tay kiểm chứng được (Theo OpenStax §7.2)

### Ví dụ 1: Electron vs Quả bóng Bowling ($6{,}0\text{ kg}$)
Giả sử ta đo tốc độ của cả hai vật với sai số giống nhau $\Delta u = 1{,}0\times 10^{-3}\text{ m/s}$ ($\hbar = 1{,}055\times 10^{-34}\text{ J}\cdot\text{s}$):
- **Với Electron ($m = 9{,}11\times 10^{-31}\text{ kg}$):**
  $$\Delta p = m\Delta u = 9{,}11\times 10^{-34}\text{ kg}\cdot\text{m/s} \Rightarrow \Delta x_{\min} = \frac{\hbar}{2\Delta p} \approx 5{,}8\text{ cm}$$
  Electron bị "nhòe" trên vùng rộng gần 6 cm — hoàn toàn không thể coi là chất điểm cổ điển!
- **Với Quả bóng Bowling ($m = 6{,}0\text{ kg}$):**
  $$\Delta p = 6{,}0\times 10^{-3}\text{ kg}\cdot\text{m/s} \Rightarrow \Delta x_{\min} = \frac{\hbar}{2\Delta p} \approx 8{,}8\times 10^{-33}\text{ m}$$
  Nhỏ hơn mọi phép đo khả dĩ nên thế giới vĩ mô hiện lên hoàn toàn tất định.

### Ví dụ 2: Vì sao nguyên tử không sụp đổ? (Ước lượng năng lượng Hydro)
Nếu electron bị nén vào vùng cỡ $L = 0{,}1\text{ nm}$ quanh hạt nhân, nguyên lý bất định buộc động lượng tối thiểu $\sigma_p \approx \frac{\hbar}{2L}$, tạo ra động năng lượng tử không thể triệt tiêu:
$$E_0 \approx \frac{\sigma_p^2}{2m} = \frac{(\hbar c)^2}{8(mc^2)L^2} = \frac{(197{,}3\text{ eV}\cdot\text{nm})^2}{8(0{,}511\times 10^6\text{ eV})(0{,}1\text{ nm})^2} \approx 0{,}95\text{ eV} \sim 1\text{ eV}$$
Chính "áp suất bất định" này ngăn electron rơi thẳng vào hạt nhân và giữ cho vật chất ổn định!

## 3. Bài tập tự luyện

1. Một nguyên tử ở trạng thái kích thích có thời gian sống trung bình $\Delta t = 10^{-8}\text{ s}$ phát ra photon tần số $f = 7{,}1\times 10^{14}\text{ Hz}$. Ước lượng độ mở rộng tần số $\Delta f$ và tỉ số $\Delta f / f$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$\Delta E \approx \frac{\hbar}{2\Delta t} \Rightarrow \Delta f = \frac{\Delta E}{h} = \frac{1}{4\pi\Delta t} \approx 8{,}0\times 10^6\text{ Hz}$. Tỉ số $\Delta f/f \approx 1{,}1\times 10^{-8}$ (vạch phổ cực kỳ đơn sắc nhưng không bao giờ mảnh tuyệt đối).
</details>

## 4. Tài liệu tham khảo
- OpenStax, [*University Physics Vol. 3 — §7.2 The Heisenberg Uncertainty Principle*](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol3/UP3_7.2.%20The%20Heisenberg%20Uncertainty%20Principle_pg315-318.pdf).
- MIT OCW 8.04, [*Lecture 3: The Wave Function*](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-3/).
