"""Vertical 9:16 Manim reel: Double-Slit Wave-Particle Duality (Vietnamese)."""
import json, os
import numpy as np
from common import *

# Math verification block
h = 6.626e-34
m_e = 9.11e-31
K_100eV = 100 * 1.602e-19
p_e = np.sqrt(2 * m_e * K_100eV)
lam_e_nm = (h / p_e) * 1e9
assert 0.12 < lam_e_nm < 0.13, f"Unexpected de Broglie wavelength: {lam_e_nm}"


class DoubleSlitReel(Scene):
    def construct(self):
        vo_durs = {}
        if os.environ.get("VO_DUR_JSON") and os.path.exists(os.environ["VO_DUR_JSON"]):
            vo_durs = json.load(open(os.environ["VO_DUR_JSON"], encoding="utf-8"))
        timeline = []

        def start_vo(sid):
            t0 = float(self.time)
            timeline.append((sid, t0))
            return t0

        def end_vo(sid, t0, fallback=2.5):
            if sid in vo_durs:
                rem = vo_durs[sid] - (float(self.time) - t0) + 0.8
                self.wait(max(0.5, rem))
            else:
                self.wait(fallback)

        # S1: Hook
        t0 = start_vo("s1")
        c = cap("Thí nghiệm Hai Khe & Lưỡng tính Sóng–Hạt", size=34, color=GOLD)
        sub = para("Bắn từng electron một qua hai khe hẹp\nnhưng trên màn lại hiện vân giao thoa sóng!", size=30, color=WHITE, y=3.6)
        src = Dot([-3.2, 0.2, 0], radius=0.18, color=GOLD)
        wall1 = Line([-0.6, 2.2, 0], [-0.6, 0.8, 0], color=DIM, stroke_width=8)
        wall2 = Line([-0.6, 0.3, 0], [-0.6, -0.3, 0], color=DIM, stroke_width=8)
        wall3 = Line([-0.6, -0.8, 0], [-0.6, -2.2, 0], color=DIM, stroke_width=8)
        scr = Line([3.1, 2.2, 0], [3.1, -2.2, 0], color=BLUE, stroke_width=6)
        self.play(FadeIn(c), FadeIn(sub), Create(src), Create(VGroup(wall1, wall2, wall3, scr)), run_time=1.3)
        end_vo("s1", t0)

        # S2: Quantum amplitude addition
        t0 = start_vo("s2")
        c = swap_cap(self, c, cap("Cộng biên độ phức trước khi bình phương", size=32, color=BLUE))
        wipe(self, keep=[c])
        eq1 = para("Không đặt máy dò:\nP(y) = |ψ1(y) + ψ2(y)|²", size=32, color=GOLD, y=4.0)
        eq2 = para("= |ψ1|² + |ψ2|² + 2 Re(ψ1* ψ2)", size=30, color=GREEN, y=2.1)
        note = para("Số hạng chéo 2 Re(ψ1* ψ2) tạo ra\ncác vân sáng và vân tối xen kẽ!", size=28, color=WHITE, y=0.2)
        # Draw interference curve
        xs = np.linspace(-3.4, 3.4, 160)
        pts = [np.array([x, -4.4 + 2.4 * np.exp(-0.22 * x * x) * (np.cos(2.6 * x) ** 2), 0]) for x in xs]
        curve = VMobject(color=BLUE, stroke_width=4).set_points_smoothly(pts)
        axis = Line([-3.6, -4.4, 0], [3.6, -4.4, 0], color=DIM)
        self.play(FadeIn(eq1), FadeIn(eq2), Create(axis), Create(curve), run_time=1.5)
        self.play(FadeIn(note), run_time=0.8)
        end_vo("s2", t0)

        # S3: Detector collapse & de Broglie number
        t0 = start_vo("s3")
        c = swap_cap(self, c, cap("Đặt máy dò khe → Mất vân giao thoa!", size=32, color=RED))
        wipe(self, keep=[c])
        p_det = para("Khi đo xem hạt qua khe nào:\nP(y) = |ψ1|² + |ψ2|²  (hết giao thoa!)", size=30, color=RED, y=3.6)
        pts_cl = [np.array([x, -0.4 + 2.2 * (np.exp(-0.7 * (x - 1.1) ** 2) + np.exp(-0.7 * (x + 1.1) ** 2)) * 0.65, 0]) for x in xs]
        curve_cl = VMobject(color=RED, stroke_width=4).set_points_smoothly(pts_cl)
        ax2 = Line([-3.6, -0.4, 0], [3.6, -0.4, 0], color=DIM)
        ex = para(f"Ví dụ de Broglie (λ = h / p):\nElectron 100 eV → λ ≈ {lam_e_nm:.3f} nm\n(đúng bằng cỡ mạng tinh thể!)", size=28, color=GOLD, y=-3.6)
        self.play(FadeIn(p_det), Create(ax2), Create(curve_cl), run_time=1.4)
        self.play(FadeIn(ex), run_time=1.0)
        end_vo("s3", t0)

        # S4: Summary
        t0 = start_vo("s4")
        c = swap_cap(self, c, cap("Tóm tắt cốt lõi", size=36, color=GOLD))
        wipe(self, keep=[c])
        box = RoundedRectangle(width=7.8, height=5.8, corner_radius=0.3, color=BLUE, fill_color=CELL, fill_opacity=0.95)
        summary = para(
            "1. Hạt lượng tử mang hàm sóng phức ψ(x, t)\n\n"
            "2. Không đo đường đi → cộng biên độ phức\n    nên xuất hiện giao thoa sóng\n\n"
            "3. Đo đường đi → phá vỡ kết hợp pha,\n    chỉ còn tổng xác suất cổ điển",
            size=27, color=WHITE, y=0.0, w=7.2
        )
        self.play(FadeIn(box), FadeIn(summary), run_time=1.2)
        end_vo("s4", t0)

        if os.environ.get("VO_TIMELINE_JSON"):
            json.dump({"timeline": timeline, "total": float(self.time)}, open(os.environ["VO_TIMELINE_JSON"], "w"))
