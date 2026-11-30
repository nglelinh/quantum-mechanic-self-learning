---
layout: post
title: 03-01-01 Spin-1/2, Ma trận Pauli, Qubit & Quả cầu Bloch
chapter: '03'
order: 1
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter03
lesson_type: required
---

> **Hệ lượng tử đơn giản nhất vũ trụ:** Theo GS. Leonard Susskind và khóa **MIT 8.370x** ([OpenER](https://opener.com.vn/courses/quantum-information-science)), không cần giải phương trình vi phân phức tạp — chỉ cần một không gian hai chiều $\mathbb{C}^2$ mô tả **Spin-1/2 (Qubit)** là đủ để thấy trọn vẹn vẻ đẹp của chồng chập, cổng unita và phép đo lượng tử!

### Video ngắn: Qubit, Quả cầu Bloch và Cổng Lượng tử

<div class="reel-video" style="text-align:center;margin:1.5rem 0;">
<video controls playsinline preload="metadata" style="width:100%;max-width:360px;height:auto;aspect-ratio:9/16;border-radius:8px;background:#0e0e10;" src="{{ site.baseurl }}/public/videos/reels/bloch-sphere-qubit.mp4"></video>
</div>

Video dài khoảng 33 giây (thuyết minh tiếng Việt): biểu diễn trạng thái qubit trên quả cầu Bloch, trực quan hóa chuỗi cổng H → Z → H = X như các phép quay 3D và ý nghĩa tính unita.

## 1. Bản đồ kiến thức nền

1. **Thí nghiệm Stern–Gerlach (1922):** Khi bắn chùm nguyên tử bạc qua từ trường không đều, chùm tia tách thành đúng **2 vệt rời rạc** (spin lên $\lvert 0\rangle$ và spin xuống $\lvert 1\rangle$) — chứng minh mô-men động lượng nội tại (*spin*) bị lượng tử hóa.
2. **Tham số hóa Qubit trên Quả cầu Bloch:** Bỏ qua pha toàn cục không đo được, mọi trạng thái thuần 1-qubit đều viết duy nhất dưới dạng:
   $$\lvert\psi\rangle = \cos\frac{\theta}{2}\,\lvert 0\rangle + e^{i\varphi}\sin\frac{\theta}{2}\,\lvert 1\rangle, \qquad \theta \in [0, \pi],\; \varphi \in [0, 2\pi)$$
   Mỗi điểm $(\sin\theta\cos\varphi,\; \sin\theta\sin\varphi,\; \cos\theta)$ trên mặt cầu đơn vị $S^2$ ứng với đúng một trạng thái qubit!
3. **Ma trận Pauli & Cổng lượng tử 1-qubit:** Mọi phép biến đổi khả nghịch (unita $U^\dagger U = I$) trên 1 qubit đều tương ứng với một **phép quay 3D** trên quả cầu Bloch:
   $$X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},\quad Y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix},\quad Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},\quad H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$


<div class="qm-lab" id="lab-bloch">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm 3D: Quả cầu Bloch &amp; Cổng Lượng tử 1-Qubit ($X, Y, Z, H, T$)</div>
  <div class="qm-controls">
    <label>$\theta$: <input type="range" id="bl-th" min="0" max="180" value="60"> <span id="bl-th-v">60°</span></label>
    <label>$\varphi$: <input type="range" id="bl-ph" min="0" max="360" value="45"> <span id="bl-ph-v">45°</span></label>
    <button type="button" class="qm-btn" id="bl-h">Cổng H</button>
    <button type="button" class="qm-btn" id="bl-x">Cổng X</button>
    <button type="button" class="qm-btn" id="bl-z">Cổng Z</button>
    <button type="button" class="qm-btn secondary" id="bl-rst">|0⟩</button>
  </div>
  <canvas id="bl-canvas" width="760" height="320"></canvas>
  <div class="qm-readout" id="bl-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("bl-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var thEl = document.getElementById("bl-th"), phEl = document.getElementById("bl-ph");
  var out = document.getElementById("bl-readout");
  var yaw = -0.55;

  function proj(x, y, z) {
    var cx = 220, cy = 160, R = 118;
    var rx = x * Math.cos(yaw) - y * Math.sin(yaw);
    var ry = x * Math.sin(yaw) + y * Math.cos(yaw);
    return { x: cx + rx * R, y: cy - (z * 0.92 - ry * 0.32) * R };
  }

  function setAngles(thDeg, phDeg) {
    thEl.value = String(Math.round(((thDeg % 360) + 360) % 181));
    phEl.value = String(Math.round(((phDeg % 360) + 360) % 360));
    draw();
  }

  function draw() {
    var th = parseFloat(thEl.value) * Math.PI / 180;
    var ph = parseFloat(phEl.value) * Math.PI / 180;
    document.getElementById("bl-th-v").textContent = thEl.value + "°";
    document.getElementById("bl-ph-v").textContent = phEl.value + "°";

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Sphere outline & equator
    var cx = 220, cy = 160, R = 118;
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (var i = 0; i <= 60; i++) {
      var a = (i / 60) * Math.PI * 2;
      var p = proj(Math.cos(a), Math.sin(a), 0);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Axes X, Y, Z
    var O = proj(0, 0, 0);
    [[1,0,0,"|+⟩ (X)","#ef4444"],[0,1,0,"|+i⟩ (Y)","#10b981"],[0,0,1,"|0⟩ (Z)","#38bdf8"],[0,0,-1,"|1⟩","#94a3b8"]].forEach(function (ax) {
      var pt = proj(ax[0], ax[1], ax[2]);
      ctx.strokeStyle = ax[4]; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      ctx.fillStyle = ax[4]; ctx.font = "12px monospace"; ctx.fillText(ax[3], pt.x + 6, pt.y + 4);
    });

    // Bloch vector
    var bx = Math.sin(th) * Math.cos(ph);
    var by = Math.sin(th) * Math.sin(ph);
    var bz = Math.cos(th);
    var tip = proj(bx, by, bz);
    ctx.strokeStyle = "#f59e0b"; ctx.fillStyle = "#f59e0b"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(tip.x, tip.y); ctx.stroke();
    ctx.beginPath(); ctx.arc(tip.x, tip.y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillText("|ψ⟩", tip.x + 8, tip.y - 6);

    // Right: Probability bars P(0) and P(1)
    var p0 = Math.pow(Math.cos(th / 2), 2);
    var p1 = Math.pow(Math.sin(th / 2), 2);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 13px monospace";
    ctx.fillText("Xác suất đo theo cơ sở Z:", 430, 58);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(430, 82, p0 * 260, 34);
    ctx.fillStyle = "#f8fafc"; ctx.fillText("P(|0⟩) = " + (p0 * 100).toFixed(1) + "%", 438, 104);
    ctx.fillStyle = "#2dd4bf"; ctx.fillRect(430, 134, p1 * 260, 34);
    ctx.fillStyle = "#0f172a"; ctx.fillText("P(|1⟩) = " + (p1 * 100).toFixed(1) + "%", 438, 156);

    ctx.fillStyle = "#cbd5e1"; ctx.font = "12px monospace";
    ctx.fillText("Bloch: (x=" + bx.toFixed(2) + ", y=" + by.toFixed(2) + ", z=" + bz.toFixed(2) + ")", 430, 210);
    out.textContent = "|ψ⟩ = " + Math.cos(th / 2).toFixed(2) + "|0⟩ + e^(i" + phEl.value + "°)·" + Math.sin(th / 2).toFixed(2) + "|1⟩  |  P(0)=" + (p0 * 100).toFixed(1) + "%, P(1)=" + (p1 * 100).toFixed(1) + "%";
  }

  document.getElementById("bl-h").addEventListener("click", function () {
    var th = parseFloat(thEl.value) * Math.PI / 180, ph = parseFloat(phEl.value) * Math.PI / 180;
    var bx = Math.sin(th) * Math.cos(ph), by = Math.sin(th) * Math.sin(ph), bz = Math.cos(th);
    // Hadamard swaps x <-> z and flips y -> -y
    var nx = bz, ny = -by, nz = bx;
    setAngles(Math.acos(Math.max(-1, Math.min(1, nz))) * 180 / Math.PI, Math.atan2(ny, nx) * 180 / Math.PI);
  });
  document.getElementById("bl-x").addEventListener("click", function () { setAngles(180 - parseFloat(thEl.value), -parseFloat(phEl.value)); });
  document.getElementById("bl-z").addEventListener("click", function () { setAngles(parseFloat(thEl.value), parseFloat(phEl.value) + 180); });
  document.getElementById("bl-rst").addEventListener("click", function () { setAngles(0, 0); });
  [thEl, phEl].forEach(function (e) { e.addEventListener("input", draw); });
  draw();
})();
</script>


## 2. Ví dụ tính tay kiểm chứng được

**Bài toán:** Áp dụng chuỗi cổng $H \to Z \to H$ lên trạng thái ban đầu $\lvert 0\rangle$. Chứng minh $HZH = X$ (cổng đảo bit NOT).

**Lời giải từng bước:**
1. Sau cổng $H$ đầu tiên: $H\lvert 0\rangle = \frac{1}{\sqrt{2}}(\lvert 0\rangle + \lvert 1\rangle) = \lvert +\rangle$.
2. Sau cổng đảo pha $Z$: $Z\lvert +\rangle = \frac{1}{\sqrt{2}}(\lvert 0\rangle - \lvert 1\rangle) = \lvert -\rangle$ (quay $180^\circ$ quanh trục $Z$ trên xích đạo Bloch).
3. Sau cổng $H$ thứ hai: $H\lvert -\rangle = \frac{1}{2}[(\lvert 0\rangle + \lvert 1\rangle) - (\lvert 0\rangle - \lvert 1\rangle)] = \lvert 1\rangle = X\lvert 0\rangle$!

## 3. Bài tập tự luyện

1. Xác định tọa độ $(\theta, \varphi)$ trên quả cầu Bloch cho 4 trạng thái chuẩn: $\lvert 0\rangle, \lvert 1\rangle, \lvert +\rangle, \lvert +i\rangle$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
$\lvert 0\rangle$: cực Bắc ($\theta = 0$); $\lvert 1\rangle$: cực Nam ($\theta = \pi$); $\lvert +\rangle$: trục $+X$ ($\theta = \pi/2, \varphi = 0$); $\lvert +i\rangle$: trục $+Y$ ($\theta = \pi/2, \varphi = \pi/2$).
</details>

## 4. Tài liệu tham khảo
- MITx 8.370x (Isaac Chuang &amp; Peter Shor), [*Phần 1: Qubit &amp; Quả cầu Bloch trên OpenER*](https://opener.com.vn/courses/quantum-information-science).
- Leonard Susskind, [*Quantum Mechanics — The Theoretical Minimum*](https://theoreticalminimum.com/courses/quantum-mechanics/2012/winter).
