window.EXPLORE_SCENES = {};
(function () {
  const K = window.ExploreKit;

  window.EXPLORE_SCENES["overview"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Quantum Mechanics \u2014 Hilbert Space & Measurement" : "C\u01a1 h\u1ecdc l\u01b0\u1ee3ng t\u1eed \u2014 Kh\u00f4ng gian Hilbert & X\u00e1c su\u1ea5t", L === "en" ? "Click each pillar (\u2197) to inspect wavefunctions and qubits" : "B\u1ea5m t\u1eebng tr\u1ee5 c\u1ed9t (\u2197) \u0111\u1ec3 kh\u00e1m ph\u00e1 ph\u01b0\u01a1ng tr\u00ecnh s\u00f3ng & qubit");
    const c1 = K.card(svg, 42, 102, 274, 466, {
      accent: "#10b981",
      badge: L === "en" ? "PILLAR 1 \u00b7 WAVE" : "TR\u1ee4 C\u1ed8T 1 \u00b7 S\u00d3NG",
      title: L === "en" ? "Wavefunctions & Potential Wells" : "H\u00e0m s\u00f3ng & Gi\u1ebfng th\u1ebf",
      sub: "Born Rule \u00b7 Tunneling",
      formula: "\u0124 \u03c8_n = E_n \u03c8_n",
      targetId: "schrodinger-wave", go: go
    });
    K.block(svg, "pde-heat-wave", 66, 212, 104, 92, { label: "Wave \u03c8(x,t)", targetId: "schrodinger-wave", go: go });
    K.block(svg, "fourier-wave", 188, 212, 104, 92, { label: "Eigenmodes", targetId: "schrodinger-wave", go: go });
    K.block(svg, "bell-curve", 94, 344, 170, 108, { label: "Prob |\u03c8|\u00b2", targetId: "schrodinger-wave", go: go });
    K.mathPill(svg, 179, 498, 224, "P(x) = |\u03c8(x)|\u00b2", { accent: "#10b981" });
    const c2 = K.card(svg, 343, 102, 274, 466, {
      accent: "#2563eb",
      badge: L === "en" ? "PILLAR 2 \u00b7 OPERATORS" : "TR\u1ee4 C\u1ed8T 2 \u00b7 \u0110\u1ea0I S\u1ed0",
      title: L === "en" ? "Hermitian Operators & Spin" : "To\u00e1n t\u1eed Hermite & Spin",
      sub: "[x\u0302, p\u0302] = i\u0127 \u00b7 Pauli Matrices",
      formula: "\u0394x \u00b7 \u0394p \u2265 \u0127 / 2",
      targetId: "operators-spin", go: go
    });
    K.block(svg, "matrix-grid", 367, 212, 104, 92, { label: "Pauli X,Y,Z", targetId: "operators-spin", go: go });
    K.block(svg, "eigen-transform", 489, 212, 104, 92, { label: "Eigenbasis", targetId: "operators-spin", go: go });
    K.block(svg, "inner-product", 395, 344, 170, 108, { label: "Bra-Ket \u27e8\u03c6|\u03c8\u27e9", targetId: "operators-spin", go: go });
    K.mathPill(svg, 480, 498, 224, "A = A\u2020 \u21d2 real eigenvalues", { accent: "#2563eb" });
    const c3 = K.card(svg, 644, 102, 274, 466, {
      accent: "#7c3aed",
      badge: L === "en" ? "PILLAR 3 \u00b7 QUBITS" : "TR\u1ee4 C\u1ed8T 3 \u00b7 QUBIT",
      title: L === "en" ? "Superposition & Entanglement" : "Ch\u1ed3ng ch\u1eadp, Qubit & V\u01b0\u1edbng v\u00edu",
      sub: "Bloch Sphere \u00b7 Bell State \u00b7 CNOT",
      formula: "|\u03c8\u27e9 = \u03b1|0\u27e9 + \u03b2|1\u27e9",
      targetId: "qubits-entanglement", go: go
    });
    K.block(svg, "complex-plane", 668, 212, 104, 92, { label: "Bloch Sphere", targetId: "qubits-entanglement", go: go });
    K.block(svg, "matrix-grid", 790, 212, 104, 92, { label: "H + CNOT", targetId: "qubits-entanglement", go: go });
    K.block(svg, "graph-network", 696, 344, 170, 108, { label: "Entanglement", targetId: "qubits-entanglement", go: go });
    K.mathPill(svg, 781, 498, 224, "|\u03a6\u207a\u27e9 = (|00\u27e9 + |11\u27e9)/\u221a2", { accent: "#7c3aed" });
    K.connector(svg, [[316, 330], [343, 330]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[617, 330], [644, 330]], { arrow: true, flow: true, color: "#2563eb" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Hàm sóng",
                  "en": "Wavefunction"
            },
            "desc": {
                  "vi": "Bình phương mô-đun $|\\psi|^2$ cho mật độ xác suất tìm thấy hạt.",
                  "en": "Modulus squared $|\\psi|^2$ gives probability density."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Toán tử Hermite",
                  "en": "Operators"
            },
            "desc": {
                  "vi": "Đại lượng đo được là trị riêng thực của toán tử tự liên hợp $\\hat{A} = \\hat{A}^\\dagger$.",
                  "en": "Observables are real eigenvalues of Hermitian operators."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Qubit & Entangle",
                  "en": "Qubits"
            },
            "desc": {
                  "vi": "Chồng chập và vướng víu là tài nguyên cốt lõi của điện toán lượng tử.",
                  "en": "Superposition and entanglement power quantum computing."
            }
      }
];
    const groups = [c1, c2, c3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["schrodinger-wave"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Wavefunctions & Potential Wells" : "H\u00e0m s\u00f3ng & Gi\u1ebfng th\u1ebf", L === "en" ? "Energy quantization in wells and quantum tunneling" : "Ph\u01b0\u01a1ng tr\u00ecnh Schr\u00f6dinger d\u1eebng, l\u01b0\u1ee3ng t\u1eed h\u00f3a n\u0103ng l\u01b0\u1ee3ng v\u00e0 hi\u1ec7u \u1ee9ng h\u1ea7m");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Schr\u00f6dinger" : "Ph\u01b0\u01a1ng tr\u00ecnh s\u00f3ng",
      sub: "Ti\u1ebfn h\u00f3a unita",
      formula: "i\u0127 \u2202\u03c8/\u2202t = \u0124\u03c8"
    });
    K.block(svg, "pde-heat-wave", 102, 256, 140, 118, { label: "\u0124\u03c8 = E\u03c8" });
    K.mathPill(svg, 172, 428, 208, "Complex amplitude", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Eigenstates" : "H\u00e0m ri\u00eang",
      sub: "M\u1ee9c r\u1eddi r\u1ea1c E\u2099",
      formula: "sin(n\u03c0x/L)"
    });
    K.block(svg, "fourier-wave", 410, 256, 140, 118, { label: "Modes \u03c8\u2099" });
    K.mathPill(svg, 480, 428, 208, "Quantized energy", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Born Rule" : "X\u00e1c su\u1ea5t Born",
      sub: "M\u1eadt \u0111\u1ed9 \u0111o \u0111\u01b0\u1ee3c",
      formula: "|\u03c8(x)|\u00b2 \u2265 0"
    });
    K.block(svg, "bell-curve", 718, 256, 140, 118, { label: "Prob Density" });
    K.mathPill(svg, 788, 428, 208, "Integral = 1", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "Particle in a box: E_n = n\u00b2 \u03c0\u00b2 \u0127\u00b2 / (2m L\u00b2)", { accent: "#10b981" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Biên độ",
                  "en": "Amplitude"
            },
            "desc": {
                  "vi": "Trạng thái được mô tả bởi biên độ phức $\\psi$, cho phép giao thoa.",
                  "en": "Complex amplitudes interfere constructively and destructively."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Lượng tử hóa",
                  "en": "Quantization"
            },
            "desc": {
                  "vi": "Điều kiện biên giam hạt sinh ra các mức năng lượng rời rạc $E_n$.",
                  "en": "Boundary conditions select discrete standing-wave energies."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Đo đạc",
                  "en": "Measurement"
            },
            "desc": {
                  "vi": "Bình phương mô-đun cho phân phối xác suất vị trí thực tế.",
                  "en": "Squaring the modulus yields observed detection probabilities."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["operators-spin"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Hermitian Operators & Spin" : "To\u00e1n t\u1eed Hermite & Spin", L === "en" ? "Dirac bra-ket notation, commutators, and Heisenberg uncertainty" : "K\u00fd hi\u1ec7u Dirac bra-ket, giao ho\u00e1n t\u1eed v\u00e0 nguy\u00ean l\u00fd b\u1ea5t \u0111\u1ecbnh Heisenberg");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Bra-Ket" : "Bra-Ket \u27e8\u03c6|\u03c8\u27e9",
      sub: "Kh\u00f4ng gian Hilbert",
      formula: "\u27e8\u03c8|\u03c8\u27e9 = 1"
    });
    K.block(svg, "inner-product", 102, 256, 140, 118, { label: "Hilbert" });
    K.mathPill(svg, 172, 428, 208, "Inner product", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Pauli Gates" : "Ma tr\u1eadn Pauli",
      sub: "Spin-1/2",
      formula: "\u03c3_x, \u03c3_y, \u03c3_z"
    });
    K.block(svg, "matrix-grid", 410, 256, 140, 118, { label: "Pauli" });
    K.mathPill(svg, 480, 428, 208, "Hermitian & Unitary", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Uncertainty" : "B\u1ea5t \u0111\u1ecbnh",
      sub: "Kh\u00f4ng giao ho\u00e1n",
      formula: "\u0394x\u0394p \u2265 \u0127/2"
    });
    K.block(svg, "eigen-transform", 718, 256, 140, 118, { label: "Eigenvalues" });
    K.mathPill(svg, 788, 428, 208, "Tradeoff", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "[\u03c3_x, \u03c3_y] = 2i \u03c3_z", { accent: "#2563eb" });
    const steps = [
      {
            "ch": "02",
            "title": {
                  "vi": "Bra-Ket",
                  "en": "Bra-Ket"
            },
            "desc": {
                  "vi": "Tích trong $\\langle \\phi|\\psi\\rangle$ cho biên độ chuyển trạng thái.",
                  "en": "Inner product $\\langle\\phi|\\psi\\rangle$ gives transition amplitude."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Toán tử",
                  "en": "Operators"
            },
            "desc": {
                  "vi": "Toán tử Hermite đảm bảo kết quả đo luôn là số thực.",
                  "en": "Hermiticity guarantees real measurement outcomes."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Bất định",
                  "en": "Uncertainty"
            },
            "desc": {
                  "vi": "Không có trạng thái nào đồng thời sắc nét ở cả vị trí và động lượng.",
                  "en": "No quantum state is simultaneously sharp in position and momentum."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["qubits-entanglement"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Superposition & Entanglement" : "Ch\u1ed3ng ch\u1eadp, Qubit & V\u01b0\u1edbng v\u00edu", L === "en" ? "From single-qubit Bloch states to entangled Bell pairs" : "T\u1eeb bit l\u01b0\u1ee3ng t\u1eed \u0111\u01a1n l\u1ebb \u0111\u1ebfn c\u1eb7p Bell v\u01b0\u1edbng v\u00edu");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Single Qubit" : "Qubit & Bloch",
      sub: "|\u03b1|\u00b2 + |\u03b2|\u00b2 = 1",
      formula: "\u03b1|0\u27e9 + \u03b2|1\u27e9"
    });
    K.block(svg, "complex-plane", 102, 256, 140, 118, { label: "Bloch" });
    K.mathPill(svg, 172, 428, 208, "Phase matters", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "H + CNOT" : "C\u1ed5ng Unita",
      sub: "M\u1ea1ch l\u01b0\u1ee3ng t\u1eed",
      formula: "U\u2020U = I"
    });
    K.block(svg, "matrix-grid", 410, 256, 140, 118, { label: "Gates" });
    K.mathPill(svg, 480, 428, 208, "Reversible ops", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Entanglement" : "V\u01b0\u1edbng v\u00edu Bell",
      sub: "Kh\u00f4ng t\u00e1ch \u0111\u01b0\u1ee3c",
      formula: "(|00\u27e9+|11\u27e9)/\u221a2"
    });
    K.block(svg, "graph-network", 718, 256, 140, 118, { label: "Bell Pair" });
    K.mathPill(svg, 788, 428, 208, "Correlated measure", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "|\u03b1|\u00b2 + |\u03b2|\u00b2 = 1  \u00b7  n qubits = 2^n dim space", { accent: "#7c3aed" });
    const steps = [
      {
            "ch": "03",
            "title": {
                  "vi": "Chồng chập",
                  "en": "Superposition"
            },
            "desc": {
                  "vi": "Qubit mang đồng thời biên độ cho cả $|0\\rangle$ và $|1\\rangle$.",
                  "en": "A qubit carries complex amplitudes for both $|0\\rangle$ and $|1\\rangle$."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Mạch cổng",
                  "en": "Unitary Gates"
            },
            "desc": {
                  "vi": "Các cổng lượng tử đều khả nghịch và bảo toàn chuẩn xác suất.",
                  "en": "Every quantum gate is reversible and norm-preserving."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Vướng víu",
                  "en": "Entanglement"
            },
            "desc": {
                  "vi": "Đo một qubit lập tức tương quan kết quả với qubit kia.",
                  "en": "Measuring one qubit instantly correlates the partner outcome."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.CourseExplorer.init({
    storageKey: "qm-explore-lang",
    brand: { vi: "Kh\u00e1m ph\u00e1 C\u01a1 h\u1ecdc l\u01b0\u1ee3ng t\u1eed", en: "Quantum Mechanics Explorer" },
    docTitle: { vi: "Kh\u00e1m ph\u00e1 C\u01a1 h\u1ecdc l\u01b0\u1ee3ng t\u1eed \u2014 Interactive Explorer", en: "Quantum Mechanics Explorer \u2014 Interactive Concept Map" },
    rootId: "overview"
  });
})();
