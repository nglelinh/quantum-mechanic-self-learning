---
layout: post
title: 02-01-02 Hiệu ứng Đường hầm Lượng tử & Dao động tử Điều hòa
chapter: '02'
order: 2
owner: Nguyễn Lê Linh
lang: vi
categories:
- chapter02
lesson_type: required
---

> **Vì sao Mặt Trời có thể tỏa sáng?** Nhiệt độ lõi Mặt Trời ($\sim 1{,}5\times 10^7\text{ K}$) thực ra **không đủ cao** để hai proton thắng được lực đẩy tĩnh điện Coulomb theo vật lý cổ điển! Mặt Trời chỉ cháy được nhờ các proton "chui xuyên" qua hàng rào thế bằng **hiệu ứng đường hầm lượng tử (quantum tunneling)**.

## 1. Bản đồ kiến thức nền

1. **Rào thế hữu hạn & Suy giảm mũ:** Khi hạt có năng lượng $E < V_0$ gặp rào thế rộng $a$, bên trong rào phương trình Schrödinger cho nghiệm thực suy giảm theo hàm mũ $\psi(x) \sim e^{-\kappa x}$ với $\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}$. Vì hàm sóng chưa kịp tắt hẳn về $0$ tại mép bên kia của rào, hạt có xác suất khác không xuất hiện phía sau rào:
   $$T = \left[1 + \frac{V_0^2 \sinh^2(\kappa a)}{4E(V_0 - E)}\right]^{-1} \approx e^{-2\kappa a} \quad (\kappa a \gg 1)$$
2. **Ứng dụng thực tiễn:** Phản ứng nhiệt hạch trong Mặt Trời, kính hiển vi quét đường hầm **STM** (chụp ảnh từng nguyên tử), bộ nhớ **Flash/SSD** và đi-ốt đường hầm.
3. **Dao động tử điều hòa lượng tử (QHO):** Thế năng $V(x) = \frac{1}{2}m\omega^2 x^2$. Dùng cặp toán tử bậc thang (*ladder operators*) $\hat{a}, \hat{a}^\dagger$ thoả $[\hat{a}, \hat{a}^\dagger] = 1$, Hamiltonian trở thành:
   $$\hat{H} = \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right) \quad\Longrightarrow\quad E_n = \hbar\omega\left(n + \frac{1}{2}\right),\quad n = 0, 1, 2, \dots$$


<div class="qm-lab" id="lab-tunnel">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Hiệu ứng Đường hầm Lượng tử (Quantum Tunneling)</div>
  <div class="qm-controls">
    <label>Năng lượng hạt $E$: <input type="range" id="tn-e" min="1" max="9.5" step="0.2" value="4.5"> <span id="tn-e-v">4.5</span></label>
    <label>Chiều cao rào $V_0$: <input type="range" id="tn-v0" min="3" max="10" step="0.2" value="7.0"> <span id="tn-v0-v">7.0</span></label>
    <label>Bề rộng rào $a$: <input type="range" id="tn-a" min="0.4" max="3.0" step="0.1" value="1.2"> <span id="tn-a-v">1.2</span></label>
  </div>
  <canvas id="tn-canvas" width="760" height="270"></canvas>
  <div class="qm-readout" id="tn-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("tn-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var eEl = document.getElementById("tn-e"), vEl = document.getElementById("tn-v0"), aEl = document.getElementById("tn-a");
  var out = document.getElementById("tn-readout");
  var phase = 0;

  function draw() {
    var E = parseFloat(eEl.value), V0 = parseFloat(vEl.value), a = parseFloat(aEl.value);
    document.getElementById("tn-e-v").textContent = E.toFixed(1);
    document.getElementById("tn-v0-v").textContent = V0.toFixed(1);
    document.getElementById("tn-a-v").textContent = a.toFixed(1);

    var T;
    if (E < V0) {
      var kap = Math.sqrt(2 * (V0 - E));
      var sh = Math.sinh(kap * a);
      T = 1 / (1 + (V0 * V0 * sh * sh) / (4 * E * (V0 - E)));
    } else {
      var k2 = Math.sqrt(2 * Math.max(0.01, E - V0));
      var sn = Math.sin(k2 * a);
      T = 1 / (1 + (V0 * V0 * sn * sn) / (4 * E * Math.max(0.01, E - V0)));
    }
    var R = 1 - T;

    var W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    var bStart = 300, bW = a * 75, bEnd = bStart + bW;
    var baseY = H - 30, scaleY = 20;
    // Barrier rectangle
    ctx.fillStyle = "rgba(245,158,11,0.22)";
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
    ctx.fillRect(bStart, baseY - V0 * scaleY, bW, V0 * scaleY);
    ctx.strokeRect(bStart, baseY - V0 * scaleY, bW, V0 * scaleY);

    // Energy line E
    var eY = baseY - E * scaleY;
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#94a3b8";
    ctx.beginPath(); ctx.moveTo(0, eY); ctx.lineTo(W, eY); ctx.stroke(); ctx.restore();

    // Wavefunction real part across 3 regions
    var k1 = Math.sqrt(2 * E) * 0.045;
    var ampT = Math.sqrt(T);
    var ampR = Math.sqrt(R);
    ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var x = 0; x < W; x += 2) {
      var yVal;
      if (x < bStart) {
        yVal = Math.cos(k1 * x - phase) + ampR * 0.55 * Math.cos(-k1 * x - phase);
      } else if (x <= bEnd) {
        var frac = (x - bStart) / Math.max(1, bW);
        if (E < V0) {
          yVal = Math.exp(-frac * Math.sqrt(2 * (V0 - E)) * a) * Math.cos(k1 * bStart - phase);
        } else {
          yVal = Math.cos(k1 * bStart + frac * Math.sqrt(2 * (E - V0)) * a * 2 - phase);
        }
      } else {
        yVal = ampT * Math.cos(k1 * (x - bEnd) - phase);
      }
      var py = eY - yVal * 28;
      if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0"; ctx.font = "12px monospace";
    ctx.fillText("Sóng tới + phản xạ", 20, 24);
    ctx.fillText("Rào thế V₀", bStart + 6, 24);
    ctx.fillText("Sóng xuyên hầm", bEnd + 14, 24);

    out.textContent = "Xác suất xuyên hầm T = " + (T * 100).toFixed(2) + "%  |  Phản xạ R = " + (R * 100).toFixed(2) + "%  |  " +
      (E < V0 ? "E < V₀: Cổ điển cấm (T=0%), Lượng tử vẫn xuyên qua!" : "E ≥ V₀: Miền truyền tự do");
  }

  function loop() { phase += 0.08; draw(); requestAnimationFrame(loop); }
  [eEl, vEl, aEl].forEach(function (e) { e.addEventListener("input", draw); });
  requestAnimationFrame(loop);
})();
</script>


## 2. Ví dụ tính tay kiểm chứng được

**Bài toán:** Một electron có năng lượng $E = 2\text{ eV}$ đập vào rào thế cao $V_0 = 5\text{ eV}$, rộng $a = 0{,}5\text{ nm}$. Ước lượng xác suất xuyên hầm $T \approx e^{-2\kappa a}$.

**Lời giải từng bước:**
1. Hiệu thế $V_0 - E = 3\text{ eV}$.
2. Hệ số suy giảm:
   $$\kappa = \frac{\sqrt{2(mc^2)(V_0 - E)}}{\hbar c} = \frac{\sqrt{2(0{,}511\times 10^6)(3)}}{197{,}3} \approx \frac{1751}{197{,}3} \approx 8{,}87\text{ nm}^{-1}$$
3. Xác suất xuyên hầm: $2\kappa a = 2(8{,}87)(0{,}5) = 8{,}87 \Rightarrow T \approx e^{-8{,}87} \approx 1{,}4\times 10^{-4}$ ($0{,}014\%$). Nếu giảm bề rộng rào xuống một nửa ($a = 0{,}25\text{ nm}$), $T$ vọt lên $e^{-4{,}44} \approx 1{,}18\%$ — tăng gần **85 lần**! Chính độ nhạy mũ này giúp kính hiển vi STM đo độ cao bề mặt chính xác tới phần trăm đường kính nguyên tử.

## 3. Bài tập tự luyện

1. Với dao động tử điều hòa lượng tử $\hat{H} = \hbar\omega(\hat{a}^\dagger\hat{a} + 1/2)$, hãy kiểm chứng $\hat{H}(\hat{a}^\dagger\lvert n\rangle) = (E_n + \hbar\omega)(\hat{a}^\dagger\lvert n\rangle)$ bằng giao hoán tử $[\hat{a}, \hat{a}^\dagger] = 1$.
<details class="qm-solution"><summary>Xem lời giải gợi ý</summary>
Ta có $\hat{a}^\dagger\hat{a}\hat{a}^\dagger = \hat{a}^\dagger(\hat{a}^\dagger\hat{a} + 1) = \hat{a}^\dagger(\hat{N} + 1)$. Nhân vào $\lvert n\rangle$ cho $(n + 1)\hat{a}^\dagger\lvert n\rangle$, nên năng lượng tăng đúng một lượng tử $\hbar\omega$.
</details>

## 4. Tài liệu tham khảo
- MIT OCW 8.04, [*Quantum Physics I (Barton Zwiebach, Spring 2016)*](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/).
- University of St Andrews, [*QuVis Quantum Tunneling*](https://www.st-andrews.ac.uk/physics/quvis/).
