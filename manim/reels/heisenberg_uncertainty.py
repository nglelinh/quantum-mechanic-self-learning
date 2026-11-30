"""Vertical 9:16 Manim reel: Heisenberg Uncertainty Principle (Vietnamese)."""
import json, os
import numpy as np
from common import *

hbar = 1.0546e-34
du = 1.0e-3
dx_e_cm = (hbar / (2 * 9.11e-31 * du)) * 100
dx_ball = hbar / (2 * 6.0 * du)
assert 5.5 < dx_e_cm < 6.1
assert dx_ball < 1e-32


class HeisenbergReel(Scene):
    def construct(self):
        vo_durs = {}
        if os.environ.get("VO_DUR_JSON") and os.path.exists(os.environ["VO_DUR_JSON"]):
            vo_durs = json.load(open(os.environ["VO_DUR_JSON"], encoding="utf-8"))
        timeline = []

        def start_vo(sid):
            t0 = float(self.time); timeline.append((sid, t0)); return t0

        def end_vo(sid, t0, fallback=2.5):
            if sid in vo_durs:
                self.wait(max(0.5, vo_durs[sid] - (float(self.time) - t0) + 0.8))
            else:
                self.wait(fallback)

        t0 = start_vo("s1")
        c = cap("Nguyên lý Bất định Heisenberg", size=36, color=GOLD)
        eq = para("Δx · Δp ≥ ħ / 2", size=44, color=BLUE, y=3.6)
        sub = para("Không phải lỗi do thước đo thô sơ!\nĐó là bản chất Fourier của sóng vật chất.", size=28, color=WHITE, y=1.2)
        self.play(FadeIn(c), FadeIn(eq), FadeIn(sub), run_time=1.3)
        end_vo("s1", t0)

        t0 = start_vo("s2")
        c = swap_cap(self, c, cap("Ép hẹp vị trí Δx → Động lượng Δp phình to", size=30, color=BLUE))
        wipe(self, keep=[c])
        xs = np.linspace(-3.5, 3.5, 160)
        # Wide x, narrow p -> narrow x, wide p
        lbl_x = para("Không gian vị trí |ψ(x)|²", size=26, color=BLUE, y=4.6)
        lbl_p = para("Không gian động lượng |φ(p)|²", size=26, color=GOLD, y=-0.4)
        ax1 = Line([-3.6, 1.5, 0], [3.6, 1.5, 0], color=DIM)
        ax2 = Line([-3.6, -3.5, 0], [3.6, -3.5, 0], color=DIM)

        def gauss_curve(y0, sig, col):
            pts = [np.array([x, y0 + 2.3 * np.exp(-(x * x) / (2 * sig * sig)), 0]) for x in xs]
            return VMobject(color=col, stroke_width=4).set_points_smoothly(pts)

        cx1 = gauss_curve(1.5, 1.35, BLUE)
        cp1 = gauss_curve(-3.5, 0.38, GOLD)
        cx2 = gauss_curve(1.5, 0.38, BLUE)
        cp2 = gauss_curve(-3.5, 1.35, GOLD)
        self.play(FadeIn(lbl_x, lbl_p), Create(ax1), Create(ax2), Create(cx1), Create(cp1), run_time=1.3)
        self.play(Transform(cx1, cx2), Transform(cp1, cp2), run_time=1.8)
        end_vo("s2", t0)

        t0 = start_vo("s3")
        c = swap_cap(self, c, cap("Ví dụ: Electron vs Quả bowling 6 kg", size=32, color=GREEN))
        wipe(self, keep=[c])
        txt = para(
            f"Cùng sai số tốc độ Δv = 0,001 m/s:\n\n"
            f"• Electron: Δx ≥ {dx_e_cm:.1f} cm\n"
            f"  (vị trí nhòe rộng gần 6 cm!)\n\n"
            f"• Quả bowling 6 kg: Δx ≥ 8,8 × 10⁻³³ m\n"
            f"  (nhỏ vô cùng → thế giới cổ điển)\n\n"
            f"• Nguyên tử Hydro (L ≈ 0,1 nm):\n"
            f"  áp suất bất định giữ E0 ≈ 1 eV > 0!",
            size=26, color=WHITE, y=0.2, w=7.6
        )
        self.play(FadeIn(txt), run_time=1.4)
        end_vo("s3", t0)

        if os.environ.get("VO_TIMELINE_JSON"):
            json.dump({"timeline": timeline, "total": float(self.time)}, open(os.environ["VO_TIMELINE_JSON"], "w"))
