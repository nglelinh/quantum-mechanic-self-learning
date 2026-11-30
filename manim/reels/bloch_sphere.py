"""Vertical 9:16 Manim reel: Qubit, Bloch Sphere & Quantum Gates (Vietnamese)."""
import json, os
import numpy as np
from common import *

# Verify H * Z * H = X
H_mat = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
Z_mat = np.array([[1, 0], [0, -1]])
X_mat = np.array([[0, 1], [1, 0]])
assert np.allclose(H_mat @ Z_mat @ H_mat, X_mat)


class BlochSphereReel(Scene):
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
        c = cap("Qubit & Quả cầu Bloch", size=38, color=GOLD)
        eq = para("|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩", size=28, color=BLUE, y=3.9)
        circle = Circle(radius=2.5, color=DIM, stroke_width=3).move_to([0, -0.8, 0])
        eq_ell = Ellipse(width=5.0, height=1.3, color=DIM, stroke_width=2).move_to([0, -0.8, 0])
        l0 = para("|0⟩", size=28, color=BLUE, y=2.1)
        l1 = para("|1⟩", size=28, color=RED, y=-3.7)
        vec = Arrow([0, -0.8, 0], [0, 1.7, 0], buff=0, color=GOLD, stroke_width=6)
        self.play(FadeIn(c, eq), Create(circle), Create(eq_ell), FadeIn(l0, l1), Create(vec), run_time=1.4)
        end_vo("s1", t0)

        t0 = start_vo("s2")
        c = swap_cap(self, c, cap("Cổng lượng tử = Phép quay trên mặt cầu!", size=30, color=GREEN))
        step_lbl = para("1. Bắt đầu từ |0⟩ (cực Bắc)\n2. Cổng H quay sang |+⟩ (xích đạo)\n3. Cổng Z đảo pha sang |−⟩\n4. Cổng H lần 2 đưa xuống |1⟩!", size=26, color=WHITE, y=-5.1)
        self.play(FadeIn(step_lbl), run_time=0.8)
        # Animate |0> -> |+> -> |-> -> |1>
        v_plus = Arrow([0, -0.8, 0], [2.4, -0.8, 0], buff=0, color=GREEN, stroke_width=6)
        v_minus = Arrow([0, -0.8, 0], [-2.4, -0.8, 0], buff=0, color=RED, stroke_width=6)
        v_one = Arrow([0, -0.8, 0], [0, -3.3, 0], buff=0, color=GOLD, stroke_width=6)
        self.play(Transform(vec, v_plus), run_time=1.1)
        self.play(Transform(vec, v_minus), run_time=1.1)
        self.play(Transform(vec, v_one), run_time=1.1)
        end_vo("s2", t0)

        t0 = start_vo("s3")
        c = swap_cap(self, c, cap("Đồng nhất thức H · Z · H = X", size=34, color=GOLD))
        wipe(self, keep=[c])
        box = RoundedRectangle(width=7.8, height=5.4, corner_radius=0.3, color=BLUE, fill_color=CELL, fill_opacity=0.95)
        summary = para(
            "• Cổng lượng tử là ma trận Unita (U† U = I)\n"
            "  → luôn khả nghịch và bảo toàn độ dài\n\n"
            "• H · Z · H = X: biến đảo pha thành đảo bit!\n\n"
            "• Khi đo ở xích đạo |+⟩: P(0) = P(1) = 50%",
            size=27, color=WHITE, y=0.0, w=7.2
        )
        self.play(FadeIn(box, summary), run_time=1.2)
        end_vo("s3", t0)

        if os.environ.get("VO_TIMELINE_JSON"):
            json.dump({"timeline": timeline, "total": float(self.time)}, open(os.environ["VO_TIMELINE_JSON"], "w"))
