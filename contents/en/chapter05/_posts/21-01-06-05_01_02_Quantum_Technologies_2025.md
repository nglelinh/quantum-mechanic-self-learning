---
layout: post
title: 05-01-02 21st-Century Quantum Technologies: Semiconductors, Lasers, MRI & 2025+
chapter: '05'
order: 2
owner: Nguyễn Lê Linh
lang: en
categories:
- chapter05
lesson_type: required
---

Quantum physics already powers semiconductors, lasers, MRI scanners, and atomic clocks ([Caltech Science Exchange](https://scienceexchange.caltech.edu/topics/quantum-science-explained/quantum-technology)), while Quantum 2.0 spans computing, quantum communication/PQC, and quantum sensing ([McKinsey 2025](https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-year-of-quantum-from-concept-to-reality-in-2025)).


<div class="qm-lab" id="lab-laser">
  <div class="qm-lab-title">🔬 Phòng thí nghiệm tương tác: Bức xạ Kích thích Laser (Stimulated Emission) &amp; Đảo ngược Độ tích lũy</div>
  <div class="qm-controls">
    <label>Công suất bơm năng lượng: <input type="range" id="ls-pump" min="0" max="100" value="70"> <span id="ls-pump-v">70%</span></label>
    <button type="button" class="qm-btn" id="ls-fire">Bắn 1 photon kích thích</button>
    <button type="button" class="qm-btn secondary" id="ls-rst">Đặt lại buồng cộng hưởng</button>
  </div>
  <canvas id="ls-canvas" width="760" height="240"></canvas>
  <div class="qm-readout" id="ls-readout"></div>
</div>
<script>
(function () {
  var c = document.getElementById("ls-canvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  var pumpEl = document.getElementById("ls-pump"), out = document.getElementById("ls-readout");
  var atoms = [], photons = [];

  function initAtoms() {
    atoms = []; photons = [];
    var p = parseFloat(pumpEl.value) / 100;
    for (var i = 0; i < 18; i++) {
      atoms.push({ x: 110 + (i % 6) * 95, y: 55 + Math.floor(i / 6) * 65, excited: Math.random() < p });
    }
  }

  function step() {
    var W = c.width, H = c.height;
    document.getElementById("ls-pump-v").textContent = pumpEl.value + "%";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    // Mirrors
    ctx.fillStyle = "#64748b"; ctx.fillRect(28, 18, 12, H - 36);
    ctx.fillStyle = "rgba(100,116,139,0.55)"; ctx.fillRect(W - 40, 18, 12, H - 36);

    var nExc = 0;
    atoms.forEach(function (a) {
      if (a.excited) nExc++;
      ctx.fillStyle = a.excited ? "#f59e0b" : "#334155";
      ctx.strokeStyle = a.excited ? "#fde047" : "#64748b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.x, a.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    var newP = [];
    photons.forEach(function (ph) {
      ph.x += ph.vx;
      if (ph.x < 42) ph.vx = Math.abs(ph.vx);
      if (ph.x > W - 42) {
        if (Math.random() < 0.35) { ph.dead = true; } else { ph.vx = -Math.abs(ph.vx); }
      }
      atoms.forEach(function (a) {
        if (a.excited && Math.hypot(ph.x - a.x, ph.y - a.y) < 18 && photons.length + newP.length < 60) {
          a.excited = false;
          newP.push({ x: a.x, y: a.y + (Math.random() - 0.5) * 8, vx: ph.vx });
        }
      });
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath(); ctx.arc(ph.x, ph.y, 4.5, 0, Math.PI * 2); ctx.fill();
    });
    photons = photons.filter(function (p) { return !p.dead; }).concat(newP);

    out.textContent = "Nguyên tử kích thích: " + nExc + "/18  |  Photon kết hợp trong buồng: " + photons.length + "  |  " +
      (nExc >= 10 ? "Đạt đảo ngược độ tích lũy → Khuếch đại Laser mạnh!" : "Tăng bơm năng lượng để kích thích thêm nguyên tử");
    requestAnimationFrame(step);
  }

  document.getElementById("ls-fire").addEventListener("click", function () {
    photons.push({ x: 48, y: 55 + Math.floor(Math.random() * 3) * 65, vx: 5.5 });
  });
  document.getElementById("ls-rst").addEventListener("click", initAtoms);
  pumpEl.addEventListener("input", initAtoms);
  initAtoms();
  requestAnimationFrame(step);
})();
</script>
