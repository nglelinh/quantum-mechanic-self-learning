window.EXPLORE_CHAPTERS = {
  "01": {
    "vi": "Hàm sóng & Schrödinger",
    "en": "Wavefunctions & Schrödinger"
  },
  "02": {
    "vi": "Toán tử, Trị riêng & Spin",
    "en": "Operators, Eigenvalues & Spin"
  },
  "03": {
    "vi": "Chồng chập & Vướng víu (Qubit)",
    "en": "Superposition & Entanglement"
  }
};

window.EXPLORE_NODES = {
  "overview": {
    "id": "overview",
    "level": 1,
    "parent": null,
    "scene": "overview",
    "children": [
      "schrodinger-wave",
      "operators-spin",
      "qubits-entanglement"
    ],
    "rel": [],
    "chapters": [
      "01",
      "02",
      "03"
    ],
    "title": {
      "vi": "Bản đồ Cơ học lượng tử",
      "en": "Quantum Mechanics Concept Map"
    },
    "lead": {
      "vi": "Từ hàm sóng Schrödinger và quy tắc Born qua đại số toán tử Hermite đến Qubit và vướng víu lượng tử.",
      "en": "From Schrödinger wavefunctions and Born's rule through Hermitian operators to qubits and entanglement."
    },
    "what": {
      "vi": "Hệ lượng tử sống trong không gian Hilbert phức; trạng thái $|\\psi\\rangle$ tiến hóa tất định cho đến khi đo đạc xác suất.",
      "en": "Quantum states live in complex Hilbert spaces, evolving unitarily until probabilistic measurement."
    },
    "how": {
      "vi": "Phương trình Schrödinger phụ thuộc thời gian: $$i\\hbar \\frac{\\partial}{\\partial t} |\\psi(t)\\rangle = \\hat{H} |\\psi(t)\\rangle$$",
      "en": "Time-dependent Schrödinger equation: $$i\\hbar \\frac{\\partial}{\\partial t} |\\psi(t)\\rangle = \\hat{H} |\\psi(t)\\rangle$$"
    },
    "why": {
      "vi": "Nền tảng của bán dẫn, laser, hóa học tính toán và máy tính lượng tử.",
      "en": "Foundation of semiconductors, lasers, quantum chemistry, and quantum computing."
    },
    "specs": [
      [
        {
          "vi": "Quy tắc Born",
          "en": "Born rule"
        },
        "$P(x) = |\\psi(x)|^2$, $\\int |\\psi|^2 dx = 1$"
      ],
      [
        {
          "vi": "Bất định",
          "en": "Uncertainty"
        },
        "$\\Delta x \\cdot \\Delta p \\ge \\hbar/2$"
      ]
    ],
    "fact": {
      "vi": "Khi bị nhốt trong giếng thế, năng lượng của hạt tự động rời rạc hóa (lượng tử hóa).",
      "en": "Confining a particle in a potential well forces its energy into discrete quantized levels."
    }
  },
  "schrodinger-wave": {
    "id": "schrodinger-wave",
    "level": 2,
    "parent": "overview",
    "scene": "schrodinger-wave",
    "children": [],
    "rel": [
      "operators-spin",
      "qubits-entanglement"
    ],
    "chapters": [
      "01"
    ],
    "title": {
      "vi": "Hàm sóng & Giếng thế",
      "en": "Wavefunctions & Potential Wells"
    },
    "lead": {
      "vi": "Giao thoa sóng tạo nên vân sáng–tối, còn điều kiện biên tạo nên các mức năng lượng rời rạc.",
      "en": "Wave interference creates fringes while boundary conditions discretize energy levels."
    },
    "what": {
      "vi": "Phương trình dừng $\\hat{H}\\psi = E\\psi$ là bài toán trị riêng cho năng lượng; hàm sóng suy giảm mũ trong rào thế (tunneling).",
      "en": "Stationary Schrödinger equation solves for energy eigenstates; waves tunnel exponentially through barriers."
    },
    "how": {
      "vi": "Mức năng lượng giếng thế vô hạn: $$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2m L^2},\\quad n = 1, 2, 3, \\dots$$",
      "en": "Infinite well energies: $$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2m L^2},\\quad n = 1, 2, 3, \\dots$$"
    },
    "why": {
      "vi": "Giải thích phổ vạch nguyên tử, bộ nhớ flash (tunneling) và kính hiển vi STM.",
      "en": "Explains atomic spectra, flash memory tunneling, and STM imaging."
    },
    "specs": [
      [
        {
          "vi": "Chuẩn hóa",
          "en": "Normalization"
        },
        "$\\int_{-\\infty}^{\\infty} |\\psi(x)|^2 dx = 1$"
      ],
      [
        {
          "vi": "Dao động tử điều hòa",
          "en": "Harmonic osc"
        },
        "$E_n = \\hbar\\omega(n + \\frac{1}{2})$"
      ]
    ],
    "fact": {
      "vi": "Năng lượng điểm không $E_0 = \\frac{1}{2}\\hbar\\omega > 0$ không bao giờ bằng 0 vì nguyên lý bất định.",
      "en": "Zero-point energy $\\frac{1}{2}\\hbar\\omega$ stays strictly positive due to uncertainty."
    }
  },
  "operators-spin": {
    "id": "operators-spin",
    "level": 2,
    "parent": "overview",
    "scene": "operators-spin",
    "children": [],
    "rel": [
      "schrodinger-wave",
      "qubits-entanglement"
    ],
    "chapters": [
      "02"
    ],
    "title": {
      "vi": "Toán tử Hermite & Spin",
      "en": "Hermitian Operators & Spin"
    },
    "lead": {
      "vi": "Hai đại lượng có toán tử KHÔNG giao hoán ($[\\hat{A}, \\hat{B}] \\ne 0$) không thể đo đồng thời chính xác.",
      "en": "Non-commuting observables ($[\\hat{A},\\hat{B}] \\ne 0$) cannot be simultaneously sharp."
    },
    "what": {
      "vi": "Ký hiệu Dirac dùng tích trong $\\langle \\phi | \\psi \\rangle$; Spin-1/2 được biểu diễn chính xác bằng ma trận Pauli $2\\times 2$.",
      "en": "Dirac notation uses Hilbert inner products $\\langle\\phi|\\psi\\rangle$; spin-1/2 uses $2\\times 2$ Pauli matrices."
    },
    "how": {
      "vi": "Hệ thức giao hoán chuẩn vị trí–động lượng: $$[\\hat{x}, \\hat{p}] = i\\hbar \\implies \\Delta x\\, \\Delta p \\ge \\frac{\\hbar}{2}$$",
      "en": "Canonical commutation: $$[\\hat{x}, \\hat{p}] = i\\hbar \\implies \\Delta x\\, \\Delta p \\ge \\frac{\\hbar}{2}$$"
    },
    "why": {
      "vi": "Đại số tuyến tính hữu hạn chiều cho ta công cụ hoàn chỉnh tính spin và mạch lượng tử.",
      "en": "Finite-dimensional linear algebra gives the complete calculus of spin and qubits."
    },
    "specs": [
      [
        {
          "vi": "Ma trận Pauli",
          "en": "Pauli"
        },
        "$\\sigma_x, \\sigma_y, \\sigma_z$ vừa Hermite vừa Unita"
      ],
      [
        {
          "vi": "Kỳ vọng",
          "en": "Expectation"
        },
        "$\\langle \\hat{A} \\rangle = \\langle \\psi | \\hat{A} | \\psi \\rangle$"
      ]
    ],
    "fact": {
      "vi": "Spin là mô-men động lượng nội tại thuần lượng tử — không có tương đương quay cơ học cổ điển.",
      "en": "Spin is an intrinsic quantum angular momentum with no classical spinning counterpart."
    }
  },
  "qubits-entanglement": {
    "id": "qubits-entanglement",
    "level": 2,
    "parent": "overview",
    "scene": "qubits-entanglement",
    "children": [],
    "rel": [
      "schrodinger-wave",
      "operators-spin"
    ],
    "chapters": [
      "03"
    ],
    "title": {
      "vi": "Chồng chập, Qubit & Vướng víu",
      "en": "Superposition & Entanglement"
    },
    "lead": {
      "vi": "Trạng thái vướng víu không thể tách thành tích tensor của từng hạt riêng rẽ.",
      "en": "Entangled states cannot be factored as a tensor product of individual qubits."
    },
    "what": {
      "vi": "Cổng Hadamard đưa $|0\\rangle$ vào chồng chập; kết hợp CNOT tạo nên cặp Bell $|\\Phi^+\\rangle$.",
      "en": "Hadamard creates superposition; pairing it with CNOT builds an entangled Bell pair."
    },
    "how": {
      "vi": "Mạch tạo cặp Bell: $$\\mathrm{CNOT}(H \\otimes I)|00\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}}$$",
      "en": "Bell state circuit: $$\\mathrm{CNOT}(H \\otimes I)|00\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}}$$"
    },
    "why": {
      "vi": "Cơ sở của mật mã lượng tử (QKD), dịch chuyển trạng thái và thuật toán Shor/Grover.",
      "en": "Powers QKD cryptography, teleportation, Shor's and Grover's algorithms."
    },
    "specs": [
      [
        {
          "vi": "Số chiều $n$ qubit",
          "en": "n-qubit dim"
        },
        "$2^n$ (50 qubit $\\approx 10^{15}$ biên độ)"
      ],
      [
        {
          "vi": "No-cloning",
          "en": "No-cloning"
        },
        "Không thể sao chép trạng thái lượng tử bất kỳ"
      ]
    ],
    "fact": {
      "vi": "Vi phạm bất đẳng thức Bell đã được kiểm chứng thực nghiệm (Nobel Vật lý 2022).",
      "en": "Experimental Bell-inequality violations earned the 2022 Nobel Prize in Physics."
    }
  }
};
