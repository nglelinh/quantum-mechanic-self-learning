---
layout: post
title: 00-01-01 Từ Cơ học Cổ điển tới Lượng tử & Thí nghiệm Hai Khe
chapter: '00'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter00
lesson_type: required
---

> **Câu hỏi khởi nguồn:** Nếu bạn bắn **từng hạt electron một** qua một tấm chắn có hai khe hẹp, vì sao sau hàng nghìn lần bắn trên màn hứng lại hiện ra các vạch sáng–tối xen kẽ như sóng nước — và vì sao chỉ cần đặt thêm máy dò xem hạt đi qua khe nào, vân giao thoa lập tức biến mất?

### Video ngắn: Thí nghiệm Hai Khe và Lưỡng tính Sóng–Hạt

<div class="reel-video" style="text-align:center;margin:1.5rem 0;">
<video controls playsinline preload="metadata" style="width:100%;max-width:360px;height:auto;aspect-ratio:9/16;border-radius:8px;background:#0e0e10;" src="{{ site.baseurl }}/public/videos/reels/double-slit-duality.mp4"></video>
</div>

Video dài khoảng 43 giây (thuyết minh tiếng Việt): vì sao electron bắn từng hạt vẫn tạo vân giao thoa, quy tắc cộng biên độ phức, tác động của máy dò khe và ví dụ bước sóng de Broglie của electron 100 eV.

## 1. Bản đồ kiến thức nền

Để bước từ thế giới vĩ mô của Newton sang thế giới vi mô của nguyên tử, bài học này nối ba trụ cột:

1. **Khủng hoảng Vật lý Cổ điển cuối thế kỷ 19:** Điện động lực học Maxwell và cơ học Newton dự đoán sai hoàn toàn phổ bức xạ vật đen (*thảm họa tử ngoại*) và không giải thích được vì sao ánh sáng đỏ dù cực mạnh vẫn không bật nổi electron khỏi kim loại (*hiệu ứng quang điện*).
2. **Lượng tử hoá & Lưỡng tính Sóng–Hạt:** Max Planck (1900) đề xuất năng lượng phát xạ rời rạc $E = h\nu$; Albert Einstein (1905) giải thích quang điện bằng hạt ánh sáng (*photon*); Louis de Broglie (1924) mở rộng sang mọi hạt vật chất với bước sóng $\lambda = h/p$.
3. **Biên độ xác suất & Giao thoa lượng tử:** Theo [C. L. Tang (Cambridge)](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf) và [MIT OCW 8.04](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/), trạng thái của hạt không còn là cặp số $(x(t), p(t))$ mà là **hàm sóng phức** $\psi(x, t)$ mang biên độ và pha.

## 2. Khung giải thích (nên đọc chậm)

### 2.1. Khác biệt cốt lõi giữa Newton và Cơ học Lượng tử

Trong cơ học cổ điển một chiều, biết vị trí $x(0)$, vận tốc $v(0)$ và lực $F(x) = -dV/dx$, phương trình Newton $m\ddot{x} = F$ xác định duy nhất quỹ đạo $x(t)$ ở mọi thời điểm. Nhưng ở thang nguyên tử ($\sim 10^{-10}\text{ m}$), thực nghiệm chỉ cho kết quả mang bản chất thống kê trên một tập hợp (*ensemble*) các hạt được chuẩn bị giống hệt nhau.

- Thay cho quỹ đạo $x(t)$, Cơ học Lượng tử gán cho hạt một **hàm sóng phức** $\psi(x, t) = \lvert\psi(x,t)\rvert e^{i\phi(x,t)}$.
- **Mật độ xác suất** tìm thấy hạt trong khoảng $[x, x+dx]$ là $\lvert\psi(x,t)\rvert^2\,dx$.

### 2.2. Vì sao thí nghiệm Hai Khe phá vỡ trực giác cổ điển?

Giả sử biên độ sóng truyền qua khe 1 đến điểm $y$ trên màn là $\psi_1(y)$ và qua khe 2 là $\psi_2(y)$:

- **Khi KHÔNG biết hạt qua khe nào:** Ta cộng **biên độ phức** trước rồi mới lấy bình phương mô-đun:
  $$P_{12}(y) = \lvert \psi_1(y) + \psi_2(y) \rvert^2 = \lvert\psi_1\rvert^2 + \lvert\psi_2\rvert^2 + 2\operatorname{Re}(\psi_1^* \psi_2)$$
  Số hạng chéo $2\operatorname{Re}(\psi_1^*\psi_2)$ chính là **số hạng giao thoa** tạo nên các vân sáng (cộng hưởng cùng pha) và vân tối (triệt tiêu ngược pha).
- **Khi đặt máy dò xác định đường đi (Which-Path Detector):** Theo [ScienceABC về hiệu ứng quan sát](https://www.scienceabc.com/pure-sciences/observer-effect-quantum-mechanics.html), việc đo đường đi làm tương tác vật lý vướng víu giữa hạt và máy dò, phá vỡ sự kết hợp pha giữa $\psi_1$ và $\psi_2$. Lúc này xác suất trở về tổng cổ điển:
  $$P_{\text{đo}}(y) = \lvert\psi_1(y)\rvert^2 + \lvert\psi_2(y)\rvert^2$$


<div class="qm-lab" id="lab-double-slit">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Thí nghiệm Hai Khe (Double-Slit &amp; Máy dò đường đi)</div>
  <div class="qm-controls">
    <label>Bước sóng $\lambda$: <input type="range" id="ds-lam" min="18" max="60" value="34"> <span id="ds-lam-v">34</span></label>
    <label>Khoảng cách 2 khe $d$: <input type="range" id="ds-d" min="40" max="130" value="80"> <span id="ds-d-v">80</span></label>
    <label><input type="checkbox" id="ds-det"> Bật máy dò khe (Which-Path Detector)</label>
    <button type="button" class="qm-btn" id="ds-fire">+ Bắn 80 electron</button>
    <button type="button" class="qm-btn secondary" id="ds-reset">Đặt lại màn</button>
  </div>
  <canvas id="ds-canvas" width="760" height="320"></canvas>
  <div class="qm-readout" id="ds-readout">Đã bắn: 0 electron · Chế độ: Giao thoa sóng lượng tử (không đặt máy dò)</div>
</div>
<script>
(function () {
  var c = document.getElementById("ds-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var lamEl = document.getElementById("ds-lam");
  var dEl = document.getElementById("ds-d");
  var detEl = document.getElementById("ds-det");
  var readEl = document.getElementById("ds-readout");
  var hits = [];

  function intensity(yNorm) {
    var lam = parseFloat(lamEl.value);
    var d = parseFloat(dEl.value);
    var env = Math.exp(-3.4 * yNorm * yNorm);
    if (detEl.checked) {
      var s = d / 320;
      return 0.5 * (Math.exp(-8 * Math.pow(yNorm - s, 2)) + Math.exp(-8 * Math.pow(yNorm + s, 2)));
    }
    var phase = Math.PI * (d / lam) * yNorm * 2.4;
    return env * Math.pow(Math.cos(phase), 2);
  }

  function sampleHit() {
    for (var k = 0; k < 60; k++) {
      var y = (Math.random() * 2 - 1);
      if (Math.random() < intensity(y)) return y;
    }
    return 0;
  }

  function draw() {
    var W = c.width, H = c.height;
    document.getElementById("ds-lam-v").textContent = lamEl.value;
    document.getElementById("ds-d-v").textContent = dEl.value;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Barrier with two slits
    var dPx = parseFloat(dEl.value) * 0.9;
    var bx = 220;
    ctx.fillStyle = "#64748b";
    ctx.fillRect(bx, 0, 10, H / 2 - dPx / 2 - 12);
    ctx.fillRect(bx, H / 2 - dPx / 2 + 12, 10, dPx - 24);
    ctx.fillRect(bx, H / 2 + dPx / 2 + 12, 10, H);

    // Source dot
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(46, H / 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#cbd5e1"; ctx.font = "12px monospace";
    ctx.fillText("Nguồn e⁻", 18, H / 2 + 24);
    if (detEl.checked) {
      ctx.fillStyle = "#ef4444";
      ctx.fillText("👁 Detector ON", bx - 22, 22);
    }

    // Wavefronts or classical rays
    ctx.strokeStyle = detEl.checked ? "rgba(248,113,113,0.45)" : "rgba(56,189,248,0.35)";
    ctx.lineWidth = 1.4;
    if (!detEl.checked) {
      var lam = parseFloat(lamEl.value) * 0.7;
      for (var r = lam; r < 290; r += lam) {
        ctx.beginPath(); ctx.arc(bx + 10, H / 2 - dPx / 2, r, -1.1, 1.1); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx + 10, H / 2 + dPx / 2, r, -1.1, 1.1); ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(46, H / 2); ctx.lineTo(520, H / 2 - dPx * 0.85);
      ctx.moveTo(46, H / 2); ctx.lineTo(520, H / 2 + dPx * 0.85);
      ctx.stroke();
    }

    // Detector screen & intensity curve
    var sx = 540;
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx, 14); ctx.lineTo(sx, H - 14); ctx.stroke();

    ctx.strokeStyle = detEl.checked ? "#f87171" : "#2dd4bf";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var py = 14; py <= H - 14; py += 2) {
      var yn = (py - H / 2) / (H / 2 - 14);
      var val = intensity(yn);
      var px = sx + 14 + val * 170;
      if (py === 14) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Recorded electron hits on screen
    ctx.fillStyle = "#fde047";
    hits.forEach(function (h) {
      var y = H / 2 + h.y * (H / 2 - 14);
      ctx.fillRect(sx - 6 + h.dx, y, 3, 3);
    });

    readEl.textContent = "Đã bắn: " + hits.length + " electron · Chế độ: " +
      (detEl.checked ? "Đặt máy dò (mất giao thoa — chỉ còn 2 vệt cổ điển)" : "Không máy dò (vân giao thoa lượng tử |ψ₁ + ψ₂|²)");
  }

  document.getElementById("ds-fire").addEventListener("click", function () {
    for (var i = 0; i < 80; i++) hits.push({ y: sampleHit(), dx: (Math.random() - 0.5) * 10 });
    if (hits.length > 1200) hits = hits.slice(-1200);
    draw();
  });
  document.getElementById("ds-reset").addEventListener("click", function () { hits = []; draw(); });
  [lamEl, dEl, detEl].forEach(function (el) { el.addEventListener("input", function () { hits = []; draw(); }); });
  for (var i = 0; i < 120; i++) hits.push({ y: sampleHit(), dx: (Math.random() - 0.5) * 10 });
  draw();
})();
</script>


## 3. Ví dụ tính tay kiểm chứng được

**Bài toán:** Tính bước sóng de Broglie của: (a) một electron được gia tốc qua hiệu điện thế $V = 100\text{ V}$ (khối lượng $m_e = 9{,}11\times 10^{-31}\text{ kg}$, điện tích $e = 1{,}60\times 10^{-19}\text{ C}$), và (b) một quả bóng đá $m = 0{,}45\text{ kg}$ bay với vận tốc $v = 20\text{ m/s}$. Cho $h = 6{,}626\times 10^{-34}\text{ J}\cdot\text{s}$.

**Lời giải từng bước:**
1. **Electron ($100\text{ eV}$):**
   - Động năng $K = eV = 1{,}60\times 10^{-17}\text{ J}$.
   - Động lượng $p = \sqrt{2m_e K} = \sqrt{2(9{,}11\times 10^{-31})(1{,}60\times 10^{-17})} \approx 5{,}40\times 10^{-24}\text{ kg}\cdot\text{m/s}$.
   - Bước sóng de Broglie:
     $$\lambda_e = \frac{h}{p} = \frac{6{,}626\times 10^{-34}}{5{,}40\times 10^{-24}} \approx 1{,}23\times 10^{-10}\text{ m} = 0{,}123\text{ nm}$$
     Con số này đúng bằng cỡ khoảng cách nguyên tử trong tinh thể — đó là lý do chùm electron nhiễu xạ rõ rệt qua tinh thể (thí nghiệm Davisson–Germer 1927)!
2. **Quả bóng đá:**
   - Động lượng $p = mv = 0{,}45 \times 20 = 9{,}0\text{ kg}\cdot\text{m/s}$.
   - Bước sóng $\lambda = h/p \approx 7{,}36\times 10^{-35}\text{ m}$ — nhỏ hơn đường kính hạt nhân nguyên tử tới 20 bậc độ lớn nên ta không bao giờ thấy bóng đá giao thoa!

## 4. Bài tập tự luyện

1. Nếu tần số giới hạn quang điện của một kim loại là $\nu_0 = 5{,}0\times 10^{14}\text{ Hz}$, chiếu ánh sáng bước sóng $\lambda = 400\text{ nm}$ ($c = 3\times 10^8\text{ m/s}$) có bật được electron không? Tính động năng cực đại của quang electron theo eV.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
Tần số ánh sáng tới $\nu = c/\lambda = 7{,}5\times 10^{14}\text{ Hz} > \nu_0$ nên <strong>có</strong> bật được electron. Động năng cực đại $K_{\max} = h(\nu - \nu_0) = 6{,}626\times 10^{-34} \times 2{,}5\times 10^{14} \approx 1{,}66\times 10^{-19}\text{ J} \approx 1{,}04\text{ eV}$.
</details>

2. Trong mô phỏng Hai Khe ở trên, khi tăng khoảng cách hai khe $d$ gấp đôi (giữ nguyên $\lambda$), khoảng cách giữa hai vân sáng liên tiếp trên màn tăng hay giảm? Giải thích bằng công thức pha.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
Vân sáng xuất hiện khi hiệu đường đi $d\sin\theta = m\lambda \Rightarrow \Delta y \approx \lambda L / d$. Khi $d$ tăng gấp đôi, khoảng vân $\Delta y$ <strong>giảm một nửa</strong> (các vân khít nhau hơn).
</details>

## 5. Tài liệu tham khảo
- C. L. Tang, [*Fundamentals of Quantum Mechanics — Ch. 1: Classical vs. Quantum Mechanics*](https://assets.cambridge.org/97805218/29526/excerpt/9780521829526_excerpt.pdf), Cambridge University Press.
- Daniel F. Styer, [*A Brief History of Quantum Mechanics*](https://www2.oberlin.edu/physics/dstyer/StrangeQM/history.html), Oberlin College.
- MIT OCW 8.04, [*Lecture 2: Experimental Facts of Life*](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-2/).
- ScienceABC, [*What Is The Observer Effect In Quantum Mechanics?*](https://www.scienceabc.com/pure-sciences/observer-effect-quantum-mechanics.html).
