"""Vertical 9:16 Manim reel: Schrödinger Equation & 1D Infinite Well (Vietnamese)."""
import json, os
import numpy as np
from common import *

# Verify probability in [L/4, 3L/4] for n=1
p_mid = 0.5 + 1.0 / np.pi
assert abs(p_mid - 0.8183) < 0.002


class SchrodingerWellReel(Scene):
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
        c = cap("Phương trình Schrödinger & Giếng Thế 1D", size=32, color=GOLD)
        eq = para("iħ ∂ψ/∂t = [ −(ħ²/2m) ∂²/∂x² + V(x) ] ψ", size=28, color=BLUE, y=3.8)
        sub = para("Sóng nhốt giữa hai vách cứng x = 0 và x = L\nchỉ tồn tại dưới dạng sóng dừng rời rạc!", size=27, color=WHITE, y=1.6)
        wL = Line([-3.2, 0.2, 0], [-3.2, -4.5, 0], color=DIM, stroke_width=8)
        wR = Line([3.2, 0.2, 0], [3.2, -4.5, 0], color=DIM, stroke_width=8)
        wB = Line([-3.2, -4.5, 0], [3.2, -4.5, 0], color=DIM, stroke_width=8)
        self.play(FadeIn(c, eq, sub), Create(VGroup(wL, wR, wB)), run_time=1.4)
        end_vo("s1", t0)

        t0 = start_vo("s2")
        c = swap_cap(self, c, cap("Ba mức năng lượng lượng tử hóa đầu tiên", size=30, color=GREEN))
        wipe(self, keep=[c])
        xs = np.linspace(-3.0, 3.0, 140)
        levels = [
            (1, -3.8, BLUE, "n = 1 → E1 (năng lượng điểm không)"),
            (2, -0.5, GREEN, "n = 2 → E2 = 4 E1"),
            (3, 2.8, GOLD, "n = 3 → E3 = 9 E1"),
        ]
        for n, y0, col, lbl in levels:
            ax = Line([-3.0, y0, 0], [3.0, y0, 0], color=DIM)
            pts = [np.array([x, y0 + 1.15 * np.sin(n * np.pi * (x + 3.0) / 6.0), 0]) for x in xs]
            wv = VMobject(color=col, stroke_width=4).set_points_smoothly(pts)
            t = para(lbl, size=24, color=col, y=y0 + 1.55)
            self.play(Create(ax), Create(wv), FadeIn(t), run_time=0.9)
        end_vo("s2", t0)

        t0 = start_vo("s3")
        c = swap_cap(self, c, cap("Ví dụ tính tay: Xác suất ở giữa giếng", size=31, color=GOLD))
        wipe(self, keep=[c])
        box = RoundedRectangle(width=7.8, height=5.8, corner_radius=0.3, color=BLUE, fill_color=CELL, fill_opacity=0.95)
        calc = para(
            f"Với trạng thái cơ bản n = 1:\n"
            f"ψ1(x) = √(2/L) · sin(πx / L)\n\n"
            f"Xác suất trong đoạn [L/4, 3L/4]:\n"
            f"P = 1/2 + 1/π ≈ {p_mid*100:.1f}%\n\n"
            f"• Hạt cổ điển: chỉ 50%\n"
            f"• Hạt lượng tử tập trung mạnh ở giữa!",
            size=27, color=WHITE, y=0.0, w=7.2
        )
        self.play(FadeIn(box, calc), run_time=1.3)
        end_vo("s3", t0)

        if os.environ.get("VO_TIMELINE_JSON"):
            json.dump({"timeline": timeline, "total": float(self.time)}, open(os.environ["VO_TIMELINE_JSON"], "w"))
