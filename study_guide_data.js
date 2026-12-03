// Dữ liệu cẩm nang ôn tập Bài 1 - Bài 9 và Bảng 15 bẫy đề thi thật IT4172
window.DSP_STUDY_GUIDE = {
  lessons: [
    {
      lesson: 1,
      title: "Bài 1: Các khái niệm cơ bản",
      weight: "Phân loại tín hiệu · Chuỗi ADC–DSP–DAC",
      formulas: [
        "\\text{Tín hiệu tương tự } x_a(t) \\xrightarrow{\\text{ADC (Lấy mẫu + Lượng tử + Mã hóa)}} x_q(n) \\xrightarrow{\\text{DSP}} y(n) \\xrightarrow{\\text{DAC}} y_a(t)"
      ],
      bullets: [
        "<b>Tín hiệu</b> là biểu hiện vật lý của thông tin (không phải ngược lại).",
        "<b>Tín hiệu tương tự:</b> thời gian liên tục, biên độ liên tục.",
        "<b>Tín hiệu lượng tử hóa:</b> thời gian liên tục, biên độ rời rạc.",
        "<b>Tín hiệu rời rạc:</b> thời gian rời rạc ($n$ nguyên), <b>biên độ liên tục</b>.",
        "<b>Tín hiệu số:</b> thời gian rời rạc, <b>biên độ rời rạc</b> (biểu diễn số nhị phân)."
      ],
      trap: "Đề rất hay gài bẫy hỏi \"Tín hiệu rời rạc là...\" — đáp án đúng luôn là thời gian rời rạc và biên độ liên tục."
    },
    {
      lesson: 2,
      title: "Bài 2: Chuyển đổi tương tự – số",
      weight: "Lấy mẫu · Nyquist · Trùm phổ · SQNR",
      formulas: [
        "x(n) = x_a(nT_s) = A\\cos\\left(2\\pi\\frac{F}{F_s}n + \\varphi\\right) = A\\cos(2\\pi f n + \\varphi), \\quad f = \\frac{F}{F_s}, \\quad \\omega = \\frac{2\\pi F}{F_s}",
        "F_s \\ge 2F_{\\max} \\quad (\\text{Tần số Nyquist} = 2F_{\\max}), \\qquad \\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02\\,b"
      ],
      bullets: [
        "Hai tần số tương tự $F_1, F_2$ bị <b>trùm phổ (aliasing)</b> tại $F_s$ khi $F_2 = \\pm F_1 + k F_s$ ($k \\in \\mathbb{Z}$).",
        "Đếm đủ 1 chu kỳ $N_0$ mẫu trên đồ thị sóng sin lấy mẫu $\\Rightarrow F = F_s / N_0$, $\\omega_0 = 2\\pi / N_0$.",
        "Bộ lượng tử làm tròn $b$ bit có sai số $|e_q(n)| \\le \\Delta/2$, công suất lỗi $P_q = \\Delta^2/12$. Tăng 1 bit $\\Rightarrow$ SQNR tăng $6.02\\text{ dB}$."
      ],
      trap: "Khi gập phổ hàm $\\sin$ qua $F_s/2$ tạo tần số âm (ví dụ $350 - 400 = -50\\text{ Hz}$), nhớ đổi dấu $\\sin(-\\alpha) = -\\sin(\\alpha)$. Hàm $\\sin$ thuần không bao giờ trùm thành $\\cos$."
    },
    {
      lesson: 3,
      title: "Bài 3: Tín hiệu rời rạc",
      weight: "Dãy cơ bản · Năng lượng & Công suất · Dịch & Đảo trục",
      formulas: [
        "\\mathrm{rect}_N(n) = u(n) - u(n - N) = \\begin{cases}1, & 0 \\le n \\le N - 1\\\\ 0, & \\text{còn lại}\\end{cases}",
        "E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2, \\qquad P = \\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x(n)|^2"
      ],
      bullets: [
        "Mũi tên $\\uparrow$ chỉ vị trí $n=0$; nếu không có mũi tên thì phần tử đầu bên trái là $x(0)$.",
        "Với $x(n) = a^n$, $a = r e^{j\\Phi}$ ($r>0$): mô-đun là $r^n$, góc pha là $n\\Phi$.",
        "Năng lượng vs Công suất cần thuộc: $A e^{j\\omega_0 n} \\to E=\\infty, P=A^2$; $u(n) \\to E=\\infty, P=1/2$; $a^n u(n)$ ($|a|<1$) $\\to E=\\frac{1}{1-a^2}, P=0$.",
        "Sóng rời rạc $\\cos(\\omega_0 n)$ tuần hoàn khi $f_0 = \\omega_0/(2\\pi) = k/N$ hữu tỉ; tổng nhiều sóng lấy $\\mathrm{BCNN}(N_1, N_2)$."
      ],
      trap: "Đọc đồ thị $y(n) = x(1-n)$ hay $x(2n-1)$ đừng đoán bằng mắt — lấy 2 điểm nổi bật của $y(n)$ thay trực tiếp vào các đáp án để kiểm tra."
    },
    {
      lesson: 4,
      title: "Bài 4: Hệ thống TTBB rời rạc",
      weight: "Tuyến tính · Bất biến · Tổng chập · Ghép khối",
      formulas: [
        "y(n) = x(n) * h(n) = \\sum_{k=-\\infty}^{\\infty} x(k)h(n-k) = \\sum_{k=-\\infty}^{\\infty} h(k)x(n-k)",
        "x(n) * \\delta(n - M) = x(n - M), \\qquad h_{\\text{nối tiếp}} = h_1 * h_2, \\qquad h_{\\text{song song}} = h_1 + h_2"
      ],
      bullets: [
        "<b>Tuyến tính:</b> $T[ax_1(n) + bx_2(n)] = aT[x_1(n)] + bT[x_2(n)]$. Mất tuyến tính nếu có $x^2(n), x^3(n), \\cos[x(n)]$ hoặc cộng hằng số $+c \\ne 0$.",
        "<b>Bất biến:</b> dịch đầu vào $n_0$ thì đầu ra dịch $n_0$. Mất bất biến nếu có $n\\cdot x(n)$ hoặc co giãn/phi tuyến trục thời gian $x(n^2), x(n^3), x(2n+1)$.",
        "Tính tổng chập nhanh bằng cách nhân đa thức theo lũy thừa $z^{-k}$ hoặc bảng trượt chỉ số."
      ],
      trap: "$y(n) = x(n^2)$ và $y(n) = x(n^3)$ là <b>tuyến tính và không bất biến</b> (không phải phi tuyến!). $y(n)=2x(n)+2$ là <b>phi tuyến</b>."
    },
    {
      lesson: 5,
      title: "Bài 5: Tính chất hệ thống rời rạc",
      weight: "Có nhớ · Khả đảo · Nhân quả · Ổn định BIBO",
      formulas: [
        "\\text{Nhân quả (LTI)}: h(n) = 0\\ \\forall n < 0 \\qquad | \\qquad \\text{Ổn định BIBO (LTI)}: \\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty"
      ],
      bullets: [
        "<b>Không nhớ:</b> $y(n)$ chỉ phụ thuộc $x(n)$ tại cùng $n$ ($h(n) = c\\delta(n)$).",
        "<b>Nhân quả:</b> $y(n)$ chỉ phụ thuộc $x(k)$ với $k \\le n$. Nếu chỉ phụ thuộc $k > n$ là <b>phản nhân quả</b>.",
        "Hệ FIR ($h(n)$ hữu hạn mẫu) <b>luôn ổn định</b>. Hệ nhân quả $y(n) - ay(n-1) = bx(n)$ ổn định $\\iff |a| < 1$.",
        "Hệ hai phía $h(n) = 0.5^n u(n) + 2^n u(-n-1)$ không nhân quả nhưng vẫn ổn định ($\\sum |h(n)| = 3 < \\infty$)."
      ],
      trap: "Đừng thấy hệ không nhân quả hay thấy $2^n$ mà kết luận ngay là không ổn định; phải kiểm tra miền tồn tại của $n$."
    },
    {
      lesson: 6,
      title: "Bài 6: Thực hiện hệ thống rời rạc",
      weight: "PTSP · FIR/IIR · Sơ đồ khối phần tử trễ D",
      formulas: [
        "\\sum_{k=0}^{N} a_k y(n-k) = \\sum_{r=0}^{M} b_r x(n-r) \\quad (N=0\\text{: không truy hồi FIR};\\ N>0\\text{: truy hồi IIR})"
      ],
      bullets: [
        "Mỗi khối trễ $D$ tạo ra độ trễ 1 mẫu (nhân $z^{-1}$).",
        "Đọc PTSP từ sơ đồ: viết $y(n) = \\text{(các nhánh vào } x) + \\text{(các nhánh hồi tiếp } y)$, rồi chuyển nhánh $y$ sang vế trái nhớ <b>đổi dấu</b>.",
        "<b>Dạng trực tiếp I</b> dùng riêng 2 chuỗi trễ (tối đa $M+N$ khối $D$); <b>Dạng trực tiếp II</b> ghép chung 1 chuỗi trễ ở giữa (tối đa $\\max(M,N)$ khối $D$)."
      ],
      trap: "Nhánh hồi tiếp $+4$ đi qua $D$ cộng vào $y(n)$ nghĩa là $y(n) = \\dots + 4y(n-1)$, chuyển vế thành $y(n) - 4y(n-1)$."
    },
    {
      lesson: 7,
      title: "Bài 7: Phân tích phổ tín hiệu liên tục",
      weight: "Spectrum · Chuỗi Fourier · Biến đổi Fourier",
      formulas: [
        "\\text{Tuần hoàn chu kỳ } T_p \\leftrightarrow \\text{Phổ vạch } (F_0 = 1/T_p) \\qquad | \\qquad \\text{Không tuần hoàn } (T_p \\to \\infty) \\leftrightarrow \\text{Phổ liên tục}"
      ],
      bullets: [
        "<b>Spectrum</b> là sự phân bố tần số của tín hiệu.",
        "Xung chữ nhật độ rộng $\\tau$ có điểm qua $0$ đầu tiên của đường bao phổ tại $F = 1/\\tau$.",
        "Khi giảm $\\tau$ (xung hẹp hơn), phổ giãn rộng ra và năng lượng dịch sang tần số cao hơn."
      ],
      trap: "Giảm $\\tau$ (giữ nguyên $T_p$) KHÔNG làm thay đổi khoảng cách giữa các vạch phổ $F_0 = 1/T_p$."
    },
    {
      lesson: 8,
      title: "Bài 8: Phân tích phổ tín hiệu rời rạc",
      weight: "DTFT · Parseval · DFT N điểm · FFT",
      formulas: [
        "X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}, \\qquad x(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\,d\\omega",
        "X(k) = \\sum_{n=0}^{N-1} x(n)e^{-j\\frac{2\\pi}{N}nk} \\quad (0 \\le k \\le N-1), \\qquad E_x = \\sum_{n}|x(n)|^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|X(e^{j\\omega})|^2 d\\omega"
      ],
      bullets: [
        "DTFT của $a^n u(n)$ là $\\frac{1}{1-ae^{-j\\omega}}$ chỉ khi $|a|<1$; nếu $|a|\\ge 1$ thì tổng phân kỳ ($\\infty$).",
        "Tính chất dịch: $x(n-k) \\leftrightarrow e^{-j\\omega k} X(e^{+j\\omega})$.",
        "Nhẩm DFT 4 điểm của $[x_0, x_1, x_2, x_3]$: $X(0)=\\sum x_i$, $X(1)=(x_0-x_2)-j(x_1-x_3)$, $X(2)=x_0-x_1+x_2-x_3$, $X(3)=X^*(1)$.",
        "Với $x(n)$ thực: $X(N-k) = X(-k) = X^*(k)$. Thuật toán FFT ($N=2^M$) có độ phức tạp $N\\log_2 N$."
      ],
      trap: "Kiểm tra điều kiện $|a|<1$ trước khi chọn công thức phân thức cho DTFT! Và kiểm tra dấu trong $X(e^{+j\\omega})$ ở tính chất dịch."
    },
    {
      lesson: 9,
      title: "Bài 9: Hệ thống trên miền tần số",
      weight: "H(e^jω) · Đáp ứng biên độ & pha · Lọc tần số",
      formulas: [
        "H(e^{j\\omega}) = \\sum_{k=-\\infty}^{\\infty} h(k)e^{-j\\omega k} = |H(e^{j\\omega})|e^{j\\theta(\\omega)} = \\frac{\\sum_{m=0}^M b_m e^{-j\\omega m}}{\\sum_{k=0}^N a_k e^{-j\\omega k}}",
        "x(n) = \\sum_{i} A_i\\cos(\\omega_i n + \\varphi_i) \\implies y(n) = \\sum_{i} A_i|H(\\omega_i)|\\cos(\\omega_i n + \\varphi_i + \\theta(\\omega_i))"
      ],
      bullets: [
        "Phân biệt tên gọi: $X(e^{j\\omega})$ là phổ tín hiệu; $H(e^{j\\omega})$ là đáp ứng tần số, $|H|$ là đáp ứng biên độ, $\\theta(\\omega)$ là đáp ứng pha của hệ thống.",
        "Nhẩm nhanh: $|H(0)| = |\\sum h(n)|$, $|H(\\pi)| = |\\sum (-1)^n h(n)|$.",
        "Từ $y(n)=ay(n-1)+bx(n)$ ($0<a<1$): $H(e^{j\\omega}) = \\frac{b}{1-ae^{-j\\omega}} = \\frac{be^{j\\omega}}{e^{j\\omega}-a}$, cực đại tại $\\omega=0$ là $|b|/(1-a)$.",
        "Tần số nhiễu bị triệt tiêu hoàn toàn thỏa $|H(e^{j\\omega_0})|=0 \\Rightarrow F_0 = \\frac{\\omega_0}{2\\pi}F_s$."
      ],
      trap: "Khi $H(\\omega_0)$ là số thực ÂM (ví dụ $-2$), biên độ $|H|=2$ nhưng góc pha là $\\pi$ làm đảo dấu $\\cos(\\omega_0 n + \\pi) = -\\cos(\\omega_0 n)$!"
    }
  ],
  traps: [
    ["1", "Tín hiệu rời rạc vs số", "Chọn rời rạc có biên độ rời rạc", "Rời rạc: biên độ liên tục; Số: biên độ rời rạc"],
    ["2", "x_a(t) = sin(2π500t), F_s=400 Hz", "Chọn trùng với cos(2π200t)", "sin tại n=0 bằng 0, không thể trùng cos"],
    ["3", "x_a(t) = cos(2π500t), F_s=400 Hz", "Chọn cos(2π100n) hoặc Không có", "500/400 = 1.25 ≡ 0.25 → cos(2π·0.25n)"],
    ["4", "Đồ thị sin F_s=1 kHz, N₀=20", "Đọc nửa chu kỳ 10 mẫu → 100 Hz", "Đủ 1 chu kỳ là 20 mẫu → 1000/20 = 50 Hz"],
    ["5", "Năng lượng của A·e^(jω₀n)", "Chọn A² (nhầm sang công suất)", "Năng lượng E = ∞; Công suất P = A²"],
    ["6", "Pha của aⁿ với a = r·e^(jΦ)", "Chọn Φ hoặc tan⁻¹(nΦ)", "aⁿ = rⁿe^(jnΦ) → góc pha là nΦ"],
    ["7", "Hệ y(n) = x(n²) hoặc x(n³)", "Chọn phi tuyến", "Tuyến tính và Không bất biến"],
    ["8", "Hệ y(n) = 2x(n) + 2", "Chọn tuyến tính", "Có cộng hằng số +2 → Phi tuyến"],
    ["9", "y(n) = 2x(n+1) + x(n+3)", "Chọn không nhân quả chung chung", "Chỉ dùng mẫu tương lai → Phản nhân quả"],
    ["10", "Sơ đồ khối có hồi tiếp +4 qua D", "Viết y(n) + 4y(n−1)", "Chuyển vế đổi dấu → y(n) − 4y(n−1)"],
    ["11", "DTFT của (4/3)ⁿu(n)", "Chọn 1 / (1 − 4e^(-jω)/3)", "|a| = 4/3 > 1 → không hội tụ (∞)"],
    ["12", "DTFT của x(n − k)", "e^(-jωk)·X(e^(-jω))", "Đúng phải là e^(-jωk)·X(e^(+jω))"],
    ["13", "|H(e^(jω))| vs |X(e^(jω))|", "Nhầm tín hiệu ↔ hệ thống", "X thuộc tín hiệu; H thuộc hệ thống"],
    ["14", "Rút gọn b / (1 − ae^(-jω))", "be^(-jω) / (e^(-jω) − a)", "Nhân tử & mẫu cho e^(+jω) → be^(jω)/(e^(jω)−a)"],
    ["15", "Tính |H(π)| khi H(π) = −2", "Viết −2 hoặc quên pha π", "Biên độ luôn ≥ 0: |−2|=2; cộng pha π khi ghép cos"]
  ]
};
