// Bộ 45 câu hỏi đồ thị & sơ đồ mới ở 3 mức Dễ (15) - Vừa (15) - Khó (15) cho IT4172 (Bài 1 - Bài 9)
(function (global) {
  "use strict";

  const GRAPH_QUESTIONS = [
    // ==================== MỨC DỄ: G01 - G15 (15 câu) ====================
    {
      id: "G01",
      lesson: 1,
      lessonTitle: "Bài 1: Các khái niệm cơ bản",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "signal_wave",
        mode: "discrete_stem",
        amp: 1,
        cycles: 1,
        nMax: 16,
        xStep: 2,
        title: "Biểu diễn tín hiệu x(n) theo chỉ số mẫu n",
        xLabel: "Chỉ số mẫu (n)",
        yLabel: "Biên độ (V)"
      },
      question: "Quan sát đồ thị tín hiệu dưới đây (biên độ nhận giá trị thực tùy ý, trục hoành chỉ xác định tại các mẫu nguyên $n$). Đây là loại tín hiệu nào?",
      options: [
        "Tín hiệu rời rạc",
        "Tín hiệu liên tục (tương tự)",
        "Tín hiệu lượng tử hóa",
        "Tín hiệu số nhị phân"
      ],
      answer: 0,
      explanation: "Tín hiệu chỉ xác định tại các thời điểm rời rạc $n = 0, 1, 2, \\dots$ nhưng biên độ không bị chia thành các mức hữu hạn $\\implies$ thuộc nhóm <b>Tín hiệu rời rạc</b>.",
      trapNote: "Không nhầm với tín hiệu số (phải có cả hai trục thời gian và biên độ đều rời rạc)."
    },
    {
      id: "G02",
      lesson: 1,
      lessonTitle: "Bài 1: Các khái niệm cơ bản",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "signal_wave",
        mode: "digital_stem",
        amp: 2,
        cycles: 1,
        nMax: 16,
        xStep: 2,
        title: "Tín hiệu đã lấy mẫu và làm tròn về 5 mức {-2, -1, 0, 1, 2}",
        xLabel: "Chỉ số mẫu (n)",
        yLabel: "Biên độ lượng tử"
      },
      question: "Đồ thị dưới đây biểu diễn tín hiệu đã được lấy mẫu tại các chỉ số nguyên $n$ và làm tròn biên độ về các mức rời rạc (đường nét đứt). Tín hiệu này được phân loại là:",
      options: [
        "Tín hiệu tương tự",
        "Tín hiệu số (digital)",
        "Tín hiệu lượng tử hóa (thời gian liên tục)",
        "Tín hiệu liên tục tuần hoàn"
      ],
      answer: 1,
      explanation: "Cả trục thời gian ($n$ nguyên) và trục biên độ (chỉ nhận 5 mức rời rạc $\\{-2, -1, 0, 1, 2\\}$) đều rời rạc $\\implies$ đây chính là <b>tín hiệu số</b>.",
      trapNote: "Nếu biên độ rời rạc nhưng thời gian liên tục mới gọi là tín hiệu lượng tử hóa."
    },
    {
      id: "G03",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "sin",
        f: 0.125,
        amp: 10,
        nMax: 24,
        xStep: 2,
        title: "Tín hiệu sin lấy mẫu với Fs = 800 Hz (n = 0..24)"
      },
      question: "Một tín hiệu hình sin có tần số $F < F_s/2$ được lấy mẫu với $F_s = 800\\text{ Hz}$ cho ra đồ thị như hình vẽ. Tần số $F$ của tín hiệu tương tự gốc là:",
      options: [
        "$200\\text{ Hz}$",
        "$50\\text{ Hz}$",
        "$100\\text{ Hz}$",
        "$400\\text{ Hz}$"
      ],
      answer: 2,
      explanation: "Đếm từ $n = 0$ (qua $0$ đi lên) đến $n = 8$ (qua $0$ đi lên trở lại): chu kỳ là $N_0 = 8$ mẫu. Suy ra $F = \\frac{F_s}{N_0} = \\frac{800}{8} = 100\\text{ Hz}$.",
      trapNote: "Đừng đếm nhầm nửa chu kỳ ($4$ mẫu) thành $1$ chu kỳ."
    },
    {
      id: "G04",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "cos",
        f: 0.1,
        amp: 5,
        nMax: 20,
        xStep: 2,
        title: "Dãy tín hiệu cos rời rạc x(n) = A cos(2πf₀n)"
      },
      question: "Quan sát đồ thị của dãy $x(n) = A\\cos(2\\pi f_0 n)$ bên dưới. Biên độ $A$ và tần số số $f_0$ của dãy bằng bao nhiêu?",
      options: [
        "$A = 5,\\ f_0 = 0.2$",
        "$A = 10,\\ f_0 = 0.1$",
        "$A = 5,\\ f_0 = 0.05$",
        "$A = 5,\\ f_0 = 0.1$"
      ],
      answer: 3,
      explanation: "Đỉnh tại $n=0$ bằng $5 \\Rightarrow A = 5$. Đỉnh kế tiếp xuất hiện tại $n = 10$, tức chu kỳ $N_0 = 10$ mẫu $\\Rightarrow f_0 = \\frac{1}{N_0} = 0.1$ chu kỳ/mẫu.",
      trapNote: "Kiểm tra đồng thời cả giá trị đỉnh $A$ và khoảng cách giữa hai đỉnh cùng pha $N_0$."
    },
    {
      id: "G05",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { 0: 1, 1: 1, 2: 1, 3: 1 },
        nMin: -2,
        nMax: 5,
        yMin: 0,
        yMax: 2,
        yStep: 1,
        title: "Đồ thị tín hiệu xung chữ nhật x(n)",
        yLabel: "x(n)",
        showValues: true
      },
      question: "Tín hiệu rời rạc $x(n)$ biểu diễn trên đồ thị dưới đây có công thức ký hiệu nào đúng theo quy ước giáo trình IT4172?",
      options: [
        "$x(n) = \\mathrm{rect}_4(n)$",
        "$x(n) = \\mathrm{rect}_3(n)$",
        "$x(n) = \\mathrm{rect}_4(n - 1)$",
        "$x(n) = u(n) - u(n - 3)$"
      ],
      answer: 0,
      explanation: "$x(n) = 1$ với $0 \\le n \\le 3$ (gồm $4$ mẫu bắt đầu từ $n=0$) và bằng $0$ với mọi $n$ khác, đúng định nghĩa $x(n) = \\mathrm{rect}_4(n) = u(n) - u(n - 4)$.",
      trapNote: "Dãy $\\mathrm{rect}_N(n)$ có $N$ mẫu khác $0$ từ $0$ đến $N-1$, nên điểm cuối là $n=3$ ứng với $N=4$."
    },
    {
      id: "G06",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { "-1": 2, 1: -1, 2: 3 },
        nMin: -3,
        nMax: 4,
        yMin: -2,
        yMax: 4,
        yStep: 1,
        title: "Đồ thị tín hiệu rời rạc x(n)",
        yLabel: "x(n)",
        showValues: true
      },
      question: "Biểu diễn tín hiệu $x(n)$ trong đồ thị dưới đây dưới dạng tổ hợp các xung đơn vị $\\delta(n)$ là:",
      options: [
        "$x(n) = 2\\delta(n - 1) - \\delta(n + 1) + 3\\delta(n + 2)$",
        "$x(n) = 2\\delta(n + 1) - \\delta(n - 1) + 3\\delta(n - 2)$",
        "$x(n) = 2\\delta(n + 1) + \\delta(n - 1) + 3\\delta(n - 2)$",
        "$x(n) = 2\\delta(n + 1) - \\delta(n) + 3\\delta(n - 1)$"
      ],
      answer: 1,
      explanation: "Tại $n=-1$: $x(-1)=2 \\to 2\\delta(n+1)$; tại $n=1$: $x(1)=-1 \\to -\\delta(n-1)$; tại $n=2$: $x(2)=3 \\to 3\\delta(n-2)$.",
      trapNote: "Tại $n = -1$ thì xung đơn vị viết là $\\delta(n - (-1)) = \\delta(n + 1)$, rất hay bị viết ngược dấu thành $\\delta(n - 1)$."
    },
    {
      id: "G07",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { "-2": 1, "-1": 2, 0: 3, 1: 2, 2: 1 },
        nMin: -3,
        nMax: 3,
        yMin: 0,
        yMax: 4,
        yStep: 1,
        title: "Đồ thị tín hiệu rời rạc x(n)",
        yLabel: "x(n)",
        showValues: true
      },
      question: "Quan sát đồ thị tín hiệu $x(n)$ dưới đây. Kết luận nào đúng về tính đối xứng và năng lượng $E$ của $x(n)$?",
      options: [
        "$x(n)$ là tín hiệu lẻ và $E = 9$",
        "$x(n)$ là tín hiệu chẵn và $E = 9$",
        "$x(n)$ là tín hiệu chẵn và $E = 19$",
        "$x(n)$ không chẵn không lẻ và $E = 19$"
      ],
      answer: 2,
      explanation: "Ta thấy $x(-n) = x(n)$ với mọi $n$ nên $x(n)$ là <b>tín hiệu chẵn</b>. Năng lượng $E = \\sum |x(n)|^2 = 1^2 + 2^2 + 3^2 + 2^2 + 1^2 = 1 + 4 + 9 + 4 + 1 = 19$.",
      trapNote: "Năng lượng phải bình phương từng mẫu rồi cộng lại, không phải cộng thẳng $1+2+3+2+1=9$."
    },
    {
      id: "G08",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { 0: 2, 1: 3, 2: 1 },
        yMap: { 2: 2, 3: 3, 4: 1 },
        nMin: -1,
        nMax: 5,
        yMin: 0,
        yMax: 4,
        yStep: 1,
        xTitle: "Tín hiệu gốc x(n)",
        yTitle: "Tín hiệu sau biến đổi y(n)",
        showValues: true
      },
      question: "Mối quan hệ giữa hai tín hiệu $x(n)$ và $y(n)$ trên hai đồ thị dưới đây là gì?",
      options: [
        "$y(n) = x(n + 2)$",
        "$y(n) = x(2 - n)$",
        "$y(n) = x(n - 1)$",
        "$y(n) = x(n - 2)$"
      ],
      answer: 3,
      explanation: "Đỉnh $x(1) = 3$ dịch sang phải $2$ bước thành $y(3) = 3$, tức $y(n) = x(n - 2)$. Thử kiểm: $y(2) = x(0) = 2$, $y(4) = x(2) = 1$.",
      trapNote: "Dịch sang PHẢI $k$ bước ứng với $x(n - k)$, dịch sang TRÁI ứng với $x(n + k)$."
    },
    {
      id: "G09",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { "-1": 1, 0: 2, 1: 3, 2: -1 },
        yMap: { "-2": -1, "-1": 3, 0: 2, 1: 1 },
        nMin: -3,
        nMax: 3,
        yMin: -2,
        yMax: 4,
        yStep: 1,
        xTitle: "Tín hiệu gốc x(n)",
        yTitle: "Tín hiệu sau biến đổi y(n)",
        showValues: true
      },
      question: "Từ hai đồ thị $x(n)$ và $y(n)$ bên dưới, biểu thức đúng của $y(n)$ là:",
      options: [
        "$y(n) = x(-n)$",
        "$y(n) = -x(n)$",
        "$y(n) = x(1 - n)$",
        "$y(n) = x(n - 1)$"
      ],
      answer: 0,
      explanation: "Đồ thị $y(n)$ đối xứng gương với $x(n)$ qua trục $n=0$: $y(-2)=-1=x(2)$, $y(-1)=3=x(1)$, $y(0)=2=x(0)$, $y(1)=1=x(-1) \\implies y(n) = x(-n)$.",
      trapNote: "Phép đảo trục $x(-n)$ lật trục hoành $n$, khác với $-x(n)$ là lật ngược biên độ theo trục tung."
    },
    {
      id: "G10",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "block_interconnect",
        layout: "parallel_2",
        labels: ["h₁(n)", "h₂(n)"]
      },
      question: "Hai hệ thống TTBB mắc song song như hình với $h_1(n) = \\delta(n) + \\delta(n - 1)$ và $h_2(n) = 2\\delta(n) - \\delta(n - 1)$. Đáp ứng xung tương đương $h(n)$ của toàn hệ là:",
      options: [
        "$h(n) = 2\\delta(n) + \\delta(n - 1) - \\delta(n - 2)$",
        "$h(n) = 3\\delta(n)$",
        "$h(n) = 3\\delta(n) + 2\\delta(n - 1)$",
        "$h(n) = -\\delta(n) + 2\\delta(n - 1)$"
      ],
      answer: 1,
      explanation: "Mắc song song thì cộng hai đáp ứng xung: $h(n) = h_1(n) + h_2(n) = (1+2)\\delta(n) + (1-1)\\delta(n-1) = 3\\delta(n)$.",
      trapNote: "Mắc song song dùng phép CỘNG ($h_1 + h_2$), không lấy tích chập ($h_1 * h_2$)."
    },
    {
      id: "G11",
      lesson: 5,
      lessonTitle: "Bài 5: Tính chất hệ thống rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { "-1": 1, 0: 2, 1: -1, 2: 1 },
        nMin: -3,
        nMax: 4,
        yMin: -2,
        yMax: 3,
        yStep: 1,
        title: "Đáp ứng xung h(n) của hệ thống TTBB",
        yLabel: "h(n)",
        showValues: true
      },
      question: "Một hệ thống TTBB có đáp ứng xung $h(n)$ biểu diễn như đồ thị dưới đây (bằng $0$ ngoài đoạn hiển thị). Hệ thống này có tính chất gì?",
      options: [
        "Nhân quả và ổn định BIBO",
        "Phản nhân quả và ổn định BIBO",
        "Không nhân quả nhưng ổn định BIBO",
        "Không nhân quả và không ổn định"
      ],
      answer: 2,
      explanation: "Vì $h(-1) = 1 \\neq 0$ tại $n < 0$ (và cũng có mẫu tại $n \\ge 0$) nên hệ <b>không nhân quả</b>. Tổng $\\sum |h(n)| = 1 + 2 + 1 + 1 = 5 < \\infty$ nên hệ <b>ổn định BIBO</b>.",
      trapNote: "Không nhân quả là khi $h(n)$ khác $0$ ở cả vùng $n<0$ và $n\\ge 0$, khác với phản nhân quả."
    },
    {
      id: "G12",
      lesson: 5,
      lessonTitle: "Bài 5: Tính chất hệ thống rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { "-3": 1, "-2": 2, "-1": -1 },
        nMin: -4,
        nMax: 3,
        yMin: -2,
        yMax: 3,
        yStep: 1,
        title: "Đáp ứng xung h(n) của hệ thống TTBB",
        yLabel: "h(n)",
        showValues: true
      },
      question: "Quan sát đáp ứng xung $h(n)$ dưới đây (bằng $0$ với mọi $n \\ge 0$ và mọi $n < -3$). Nhận xét nào chính xác nhất về hệ TTBB này?",
      options: [
        "Hệ thống nhân quả và ổn định",
        "Hệ thống không nhớ và ổn định",
        "Hệ thống phản nhân quả và không ổn định",
        "Hệ thống phản nhân quả và ổn định BIBO"
      ],
      answer: 3,
      explanation: "Vì $h(n) = 0$ với mọi $n \\ge 0$ và chỉ khác $0$ khi $n < 0$ nên hệ chỉ phụ thuộc các mẫu tương lai $\\implies$ <b>phản nhân quả</b>. Chiều dài hữu hạn ($\\sum |h(n)| = 4 < \\infty$) nên hệ <b>ổn định BIBO</b>.",
      trapNote: "Hệ $h(n)$ chỉ tồn tại ở $n < 0$ gọi chính xác là phản nhân quả."
    },
    {
      id: "G13",
      lesson: 6,
      lessonTitle: "Bài 6: Thực hiện hệ thống rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "delay_diagram",
        layout: "fir",
        b: [2, -1, 4]
      },
      question: "Đọc phương trình sai phân của hệ thống không truy hồi được thực hiện theo sơ đồ khối phần tử trễ $D$ dưới đây:",
      options: [
        "$y(n) = 2x(n) - x(n - 1) + 4x(n - 2)$",
        "$y(n) = 2x(n) + x(n - 1) + 4x(n - 2)$",
        "$y(n) = 2x(n - 1) - x(n - 2) + 4x(n - 3)$",
        "$y(n) = 4x(n) - x(n - 1) + 2x(n - 2)$"
      ],
      answer: 0,
      explanation: "Nhánh $x(n)$ đi qua hệ số $2$, nhánh qua 1 khối $D$ đi qua hệ số $-1$, nhánh qua 2 khối $D$ đi qua hệ số $4$. Cộng lại được $y(n) = 2x(n) - x(n-1) + 4x(n-2)$.",
      trapNote: "Kiểm tra kỹ dấu âm trên khối tam giác ở nhánh giữa."
    },
    {
      id: "G14",
      lesson: 8,
      lessonTitle: "Bài 8: Phân tích phổ tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "dft_stem",
        values: [3, 1, 1, 1],
        yMax: 4,
        yTicks: [0, 1, 2, 3],
        title: "Phổ biên độ DFT 4 điểm |X(k)| của tín hiệu thực không âm x(n)"
      },
      question: "Cho đồ thị phổ biên độ DFT $4$ điểm $|X(k)|$ của một tín hiệu thực không âm $x(n)$ ($n=0..3$) như hình vẽ. Tổng các mẫu $\\sum_{n=0}^{3} x(n)$ bằng bao nhiêu?",
      options: [
        "$4$",
        "$3$",
        "$6$",
        "$1$"
      ],
      answer: 1,
      explanation: "Tại $k = 0$, công thức DFT là $X(0) = \\sum_{n=0}^{N-1} x(n) e^{0} = \\sum_{n=0}^{3} x(n)$. Vì $x(n) \\ge 0$ nên $X(0) = |X(0)| = 3$.",
      trapNote: "Thành phần DFT tại $k=0$ luôn chính là tổng của toàn bộ các mẫu tín hiệu trong cửa sổ $N$ điểm."
    },
    {
      id: "G15",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "chuan",
      graphLevel: "de",
      source: "Đồ thị mới · Mức Dễ",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_only",
        b: [1, 1],
        a: [1],
        yMax: 2.2,
        marks: [0, Math.PI, -Math.PI],
        title: "Đáp ứng biên độ |H(e^(jω))| của hệ thống trên [-π, π]"
      },
      question: "Quan sát đồ thị đáp ứng biên độ $|H(e^{j\\omega})|$ trên $[-\\pi, \\pi]$ dưới đây. Hệ thống này có đặc tính lọc như thế nào?",
      options: [
        "Bộ lọc thông cao (cho tần số quanh $\\pm\\pi$ đi qua, chặn $\\omega=0$)",
        "Bộ lọc thông dải (chỉ cho dải quanh $\\pm\\pi/2$ đi qua)",
        "Bộ lọc thông thấp (cho tần số thấp quanh $0$ đi qua, triệt tiêu tại $\\pm\\pi$)",
        "Bộ lọc thông toàn bộ (biên độ không đổi trên toàn dải tần)"
      ],
      answer: 2,
      explanation: "Đáp ứng biên độ đạt cực đại $= 2$ tại $\\omega = 0$ (tần số thấp nhất) và giảm dần về $0$ tại $\\omega = \\pm\\pi$ (tần số cao nhất) $\\implies$ đây là <b>bộ lọc thông thấp</b>.",
      trapNote: "Trong miền tần số rời rạc chuẩn hóa $[-\\pi, \\pi]$, vùng tần số thấp nằm quanh $\\omega = 0$, vùng tần số cao nằm quanh $\\omega = \\pm\\pi$."
    },

    // ==================== MỨC VỪA: G16 - G30 (15 câu) ====================
    {
      id: "G16",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "cos",
        f: 0.25,
        overlayF: 1.25,
        amp: 1,
        nMax: 12,
        xStep: 2,
        title: "Hai sóng cos tần số khác nhau đi qua cùng các điểm mẫu (Fs = 40 Hz)"
      },
      question: "Đồ thị minh họa sóng tương tự $x_1(t) = \\cos(2\\pi \\cdot 10t)$ (nét liền mờ) và sóng $x_2(t) = \\cos(2\\pi F_2 t)$ (nét đứt cam) cho cùng các điểm mẫu tròn khi lấy mẫu ở $F_s = 40\\text{ Hz}$. Biết $F_2 \\in (40, 60)\\text{ Hz}$, giá trị của $F_2$ và phương trình dãy mẫu $x(n)$ là:",
      options: [
        "$F_2 = 50\\text{ Hz}$, $x(n) = \\cos\\left(\\frac{\\pi}{2}n\\right)$",
        "$F_2 = 30\\text{ Hz}$, $x(n) = \\cos\\left(\\frac{\\pi}{2}n\\right)$",
        "$F_2 = 50\\text{ Hz}$, $x(n) = \\sin\\left(\\frac{\\pi}{2}n\\right)$",
        "$F_2 = 45\\text{ Hz}$, $x(n) = \\cos\\left(\\frac{\\pi}{4}n\\right)$"
      ],
      answer: 0,
      explanation: "Chu kỳ mẫu là $4$ mẫu, giá trị tại $n=0$ bằng $1 \\implies x(n) = \\cos\\left(\\frac{2\\pi}{4}n\\right) = \\cos\\left(\\frac{\\pi}{2}n\\right)$ (ứng với $10\\text{ Hz}$). Tần số trùm phổ trong $(40, 60)\\text{ Hz}$ là $F_2 = 10 + 1\\cdot 40 = 50\\text{ Hz}$.",
      trapNote: "Kiểm tra điều kiện $F_2 \\in (40, 60)\\text{ Hz}$ và giá trị tại $n=0$ bằng $1$ (hàm $\\cos$)."
    },
    {
      id: "G17",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "sin",
        f: 0.0625,
        amp: 4,
        nMax: 32,
        xStep: 4,
        title: "Tín hiệu sin lấy mẫu với Fs = 1600 Hz (n = 0..32)"
      },
      question: "Một tín hiệu tương tự $x_a(t)$ có tần số $F < F_s/2$ được lấy mẫu với $F_s = 1600\\text{ Hz}$ tạo ra dãy $x(n)$ như hình vẽ. Biểu thức đúng của $x(n)$ và tần số gốc $F$ là:",
      options: [
        "$x(n) = 4\\sin\\left(\\frac{\\pi}{16}n\\right),\\ F = 50\\text{ Hz}$",
        "$x(n) = 4\\sin\\left(\\frac{\\pi}{8}n\\right),\\ F = 100\\text{ Hz}$",
        "$x(n) = 4\\cos\\left(\\frac{\\pi}{8}n\\right),\\ F = 100\\text{ Hz}$",
        "$x(n) = 4\\sin\\left(\\frac{\\pi}{4}n\\right),\\ F = 200\\text{ Hz}$"
      ],
      answer: 1,
      explanation: "Tại $n=0$, $x(0)=0$ và đi lên đỉnh $A=4$ ở $n=4$, quay lại một chu kỳ ở $n=16$ ($N_0 = 16$). Vậy $\\omega_0 = \\frac{2\\pi}{16} = \\frac{\\pi}{8} \\Rightarrow x(n) = 4\\sin(\\frac{\\pi}{8}n)$ và $F = \\frac{1600}{16} = 100\\text{ Hz}$.",
      trapNote: "Chú ý trục hoành chia bước nhảy là $4$ mẫu, không phải $2$ mẫu."
    },
    {
      id: "G18",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: { "-1": 2, 0: 4, 1: 0, 2: 2 },
        nMin: -3,
        nMax: 3,
        yMin: 0,
        yMax: 5,
        yStep: 1,
        title: "Đồ thị tín hiệu x(n)",
        yLabel: "x(n)",
        showValues: true
      },
      question: "Cho tín hiệu $x(n)$ như đồ thị dưới đây. Tách $x(n)$ thành thành phần chẵn $x_e(n)$ và thành phần lẻ $x_o(n)$. Cặp giá trị $(x_e(1),\\ x_o(1))$ bằng bao nhiêu?",
      options: [
        "$(0,\\ 2)$",
        "$(1,\\ 1)$",
        "$(1,\\ -1)$",
        "$(-1,\\ 1)$"
      ],
      answer: 2,
      explanation: "Từ đồ thị: $x(1) = 0$ và $x(-1) = 2$. Áp dụng công thức Bài 3: $x_e(1) = \\frac{1}{2}[x(1) + x(-1)] = \\frac{0+2}{2} = 1$; $x_o(1) = \\frac{1}{2}[x(1) - x(-1)] = \\frac{0-2}{2} = -1$.",
      trapNote: "Thứ tự phép trừ trong $x_o(n) = \\frac{1}{2}[x(n) - x(-n)]$ là $x(1) - x(-1)$, rất dễ viết ngược thành $x(-1) - x(1)$."
    },
    {
      id: "G19",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { 0: 1, 1: 2, 2: 3, 3: 1 },
        yMap: { "-1": 1, 0: 3, 1: 2, 2: 1 },
        nMin: -2,
        nMax: 4,
        yMin: 0,
        yMax: 4,
        yStep: 1,
        xTitle: "Tín hiệu x(n)",
        yTitle: "Tín hiệu y(n)",
        showValues: true
      },
      question: "Quan sát hai đồ thị $x(n)$ và $y(n)$ dưới đây. Biểu thức nào biểu diễn chính xác $y(n)$ theo $x(n)$?",
      options: [
        "$y(n) = x(n - 2)$",
        "$y(n) = x(-n - 2)$",
        "$y(n) = x(1 - n)$",
        "$y(n) = x(2 - n)$"
      ],
      answer: 3,
      explanation: "Lấy đỉnh $y(0) = 3$ và $y(-1) = 1$, $y(1) = 2$. So với $x(2)=3, x(3)=1, x(1)=2$: thay vào $x(2 - n)$ thấy $x(2 - (-1))=x(3)=1$, $x(2-0)=x(2)=3$, $x(2-1)=x(1)=2$. Hoàn toàn khớp!",
      trapNote: "Với phép $x(k - n)$ vừa đảo trục vừa dịch, luôn thay thử $n=0$ vào biểu thức để đối chiếu."
    },
    {
      id: "G20",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { "-1": 2, 0: 1, 1: 3, 2: 1 },
        yMap: { "-3": 1, "-2": 3, "-1": 1, 0: 2 },
        nMin: -4,
        nMax: 3,
        yMin: 0,
        yMax: 4,
        yStep: 1,
        xTitle: "Tín hiệu x(n)",
        yTitle: "Tín hiệu y(n)",
        showValues: true
      },
      question: "Cho hai tín hiệu $x(n)$ và $y(n)$ như đồ thị dưới đây. Hãy xác định quan hệ đúng giữa $y(n)$ và $x(n)$:",
      options: [
        "$y(n) = x(-n - 1)$",
        "$y(n) = x(1 - n)$",
        "$y(n) = x(-n + 1)$",
        "$y(n) = x(n + 2)$"
      ],
      answer: 0,
      explanation: "Kiểm tra đỉnh $y(-2) = 3$ và điểm $y(0) = 2$. Ở $x(n)$, $x(1) = 3$ và $x(-1) = 2$. Thay $n=-2$ vào $x(-n-1)$ được $x(2-1)=x(1)=3$; thay $n=0$ được $x(-1)=2$.",
      trapNote: "Dễ nhầm giữa $x(-n-1)$ (lật rồi dịch trái $1$) với $x(1-n)$ (lật rồi dịch phải $1$)."
    },
    {
      id: "G21",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Slide Bài 3 (Bài tập về nhà x(2n))",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { "-2": 1, "-1": 3, 0: 2, 1: 4, 2: 1, 3: 2, 4: 3 },
        yMap: { "-1": 1, 0: 2, 1: 1, 2: 3 },
        nMin: -3,
        nMax: 5,
        yMin: 0,
        yMax: 5,
        yStep: 1,
        xTitle: "Tín hiệu gốc x(n)",
        yTitle: "Tín hiệu biến đổi y(n)",
        showValues: true
      },
      question: "Từ đồ thị tín hiệu $x(n)$ và $y(n)$ dưới đây, $y(n)$ được tạo từ phép toán nào tác động lên $x(n)$?",
      options: [
        "$y(n) = x(2n - 1)$",
        "$y(n) = x(2n)$",
        "$y(n) = x(2n + 1)$",
        "$y(n) = x(n / 2)$"
      ],
      answer: 1,
      explanation: "Đọc giá trị của $y$: $y(-1) = 1 = x(-2)$, $y(0) = 2 = x(0)$, $y(1) = 1 = x(2)$, $y(2) = 3 = x(4)$. Đây chính là phép giảm mẫu $y(n) = x(2n)$ (chỉ giữ các mẫu $n$ chẵn của $x$).",
      trapNote: "Đừng nhầm $x(2n)$ (nén/giảm mẫu) với $x(n/2)$ (giãn/nội suy mẫu)."
    },
    {
      id: "G22",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { 0: 2, 1: 1, 2: 1 },
        yMap: { "-1": 1, 0: 1, 1: 1 },
        nMin: -2,
        nMax: 3,
        yMin: 0,
        yMax: 3,
        yStep: 1,
        xTitle: "Tín hiệu vào x(n)",
        yTitle: "Đáp ứng xung h(n)",
        xLabelY: "x(n)",
        yLabelY: "h(n)",
        showValues: true
      },
      question: "Cho đồ thị tín hiệu vào $x(n)$ và đáp ứng xung $h(n)$ của một hệ thống TTBB như hình dưới. Tính cặp giá trị đầu ra $(y(0),\\ y(1))$ của phép tổng chập $y(n) = x(n) * h(n)$.",
      options: [
        "$(2,\\ 3)$",
        "$(3,\\ 2)$",
        "$(3,\\ 4)$",
        "$(4,\\ 3)$"
      ],
      answer: 2,
      explanation: "$x = \\{2, 1, 1\\}$ tại $n=0,1,2$; $h = \\{1, 1, 1\\}$ tại $n=-1,0,1$. Khi đó $y(0) = x(0)h(0) + x(1)h(-1) = 2(1) + 1(1) = 3$; $y(1) = x(0)h(1) + x(1)h(0) + x(2)h(-1) = 2 + 1 + 1 = 4$.",
      trapNote: "Chú ý $h(n)$ bắt đầu từ $n = -1$ chứ không phải $n = 0$!"
    },
    {
      id: "G23",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "block_interconnect",
        layout: "parallel_2_sub",
        labels: ["h₁(n)", "h₂(n)"]
      },
      question: "Cho hai hệ thống TTBB ghép theo sơ đồ có bộ trừ ở nhánh dưới ($y = y_1 - y_2$). Biết $h_1(n) = \\delta(n) + 2\\delta(n - 1) + \\delta(n - 2)$ và $h_2(n) = \\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng xung toàn hệ $h(n)$ là:",
      options: [
        "$h(n) = 2\\delta(n) + \\delta(n - 1) + 2\\delta(n - 2)$",
        "$h(n) = 3\\delta(n)$",
        "$h(n) = \\delta(n - 1)$",
        "$h(n) = 3\\delta(n - 1)$"
      ],
      answer: 3,
      explanation: "Do nhánh dưới đi qua dấu trừ ($-$) ở bộ cộng: $h(n) = h_1(n) - h_2(n) = (1-1)\\delta(n) + (2 - (-1))\\delta(n-1) + (1-1)\\delta(n-2) = 3\\delta(n - 1)$.",
      trapNote: "Quan sát thật kỹ dấu $+$ và $-$ trên các nhánh đi vào bộ cộng!"
    },
    {
      id: "G24",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "block_interconnect",
        layout: "series_then_parallel",
        labels: ["h₁(n)", "h₂(n)", "h₃(n)"]
      },
      question: "Cho 3 hệ thống TTBB mắc theo sơ đồ như hình vẽ với $h_1(n) = \\delta(n) - \\delta(n - 1)$, $h_2(n) = 2\\delta(n) + \\delta(n - 1)$ và $h_3(n) = -\\delta(n) + \\delta(n - 1)$. Tìm đáp ứng xung $h(n)$ của hệ thống.",
      options: [
        "$h(n) = \\delta(n) + \\delta(n - 1) - 2\\delta(n - 2)$",
        "$h(n) = \\delta(n) + 3\\delta(n - 1) - 2\\delta(n - 2)$",
        "$h(n) = \\delta(n) - \\delta(n - 1) + 2\\delta(n - 2)$",
        "$h(n) = 3\\delta(n) - \\delta(n - 1) - 2\\delta(n - 2)$"
      ],
      answer: 0,
      explanation: "Nhánh song song: $h_{23}(n) = h_2(n) + h_3(n) = \\delta(n) + 2\\delta(n-1)$. Nối tiếp với $h_1(n)$: $(1 - z^{-1})(1 + 2z^{-1}) = 1 + z^{-1} - 2z^{-2} \\implies h(n) = \\delta(n) + \\delta(n - 1) - 2\\delta(n - 2)$.",
      trapNote: "Nhớ dấu $-1$ trong $h_1$ nhân với $+2$ trong $h_{23}$ ra $-2\\delta(n-2)$."
    },
    {
      id: "G25",
      lesson: 6,
      lessonTitle: "Bài 6: Thực hiện hệ thống rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "delay_diagram",
        layout: "iir_df1",
        b: [1, 2],
        fb: [-0.5]
      },
      question: "Cho hệ thống TTBB nhân quả thực hiện theo sơ đồ khối phần tử trễ $D$ dưới đây. Phương trình sai phân đúng của hệ thống là:",
      options: [
        "$y(n) - 0.5y(n - 1) = x(n) + 2x(n - 1)$",
        "$y(n) + 0.5y(n - 1) = x(n) + 2x(n - 1)$",
        "$y(n) + 0.5y(n - 1) = x(n) - 2x(n - 1)$",
        "$y(n) + 2y(n - 1) = x(n) - 0.5x(n - 1)$"
      ],
      answer: 1,
      explanation: "Bộ cộng cho ra $y(n) = x(n) + 2x(n-1) - 0.5y(n-1)$. Chuyển $-0.5y(n-1)$ sang vế trái đổi dấu thành $+0.5y(n-1)$: $y(n) + 0.5y(n-1) = x(n) + 2x(n-1)$.",
      trapNote: "Nhánh hồi tiếp có hệ số âm $-0.5$, khi chuyển sang vế của $y(n)$ sẽ đổi thành dấu CỘNG."
    },
    {
      id: "G26",
      lesson: 7,
      lessonTitle: "Bài 7: Phân tích phổ tín hiệu liên tục",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Slide Bài 7 (Phổ xung vuông tuần hoàn)",
      diagramId: null,
      diagramSpec: {
        type: "cont_spectrum",
        layout: "line_spectrum",
        f0: 4,
        fZero: 20,
        amp0: 0.2,
        fMax: 28,
        fStep: 4,
        title: "Phổ vạch của dãy xung vuông tuần hoàn (biên độ |c_k|)"
      },
      question: "Cho phổ vạch của một dãy xung vuông liên tục tuần hoàn như đồ thị dưới đây (khoảng cách giữa hai vạch phổ $F_0 = 4\\text{ Hz}$, điểm qua $0$ đầu tiên của đường bao tại $20\\text{ Hz}$). Chu kỳ $T_p$ và độ rộng xung $\\tau$ của dãy xung vuông đó là:",
      options: [
        "$T_p = 0.05\\text{ s},\\ \\tau = 0.25\\text{ s}$",
        "$T_p = 0.25\\text{ s},\\ \\tau = 0.2\\text{ s}$",
        "$T_p = 0.25\\text{ s},\\ \\tau = 0.05\\text{ s}$",
        "$T_p = 0.5\\text{ s},\\ \\tau = 0.05\\text{ s}$"
      ],
      answer: 2,
      explanation: "Khoảng cách vạch phổ $F_0 = 1/T_p = 4\\text{ Hz} \\implies T_p = 1/4 = 0.25\\text{ s}$. Điểm cắt $0$ đầu tiên của đường bao là $1/\\tau = 20\\text{ Hz} \\implies \\tau = 1/20 = 0.05\\text{ s}$.",
      trapNote: "Không nhầm lẫn giữa $F_0 = 1/T_p$ (khoảng cách vạch) và $1/\\tau$ (vị trí cắt $0$ của đường bao)."
    },
    {
      id: "G27",
      lesson: 7,
      lessonTitle: "Bài 7: Phân tích phổ tín hiệu liên tục",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Slide Bài 7 (Phổ xung vuông đơn)",
      diagramId: null,
      diagramSpec: {
        type: "cont_spectrum",
        layout: "sinc_spectrum",
        fZero: 5,
        amp0: 0.6,
        fMax: 12.5,
        fStep: 2.5,
        title: "Phổ biên độ liên tục |X(F)| của xung chữ nhật đơn"
      },
      question: "Một xung chữ nhật liên tục đơn có biên độ $A$ và độ rộng $\\tau$ ($x(t) = A$ khi $|t| \\le \\tau/2$) có phổ $|X(F)| = A\\tau|\\mathrm{sinc}(F\\tau)|$ như đồ thị bên dưới (đỉnh tại $F=0$ bằng $0.6$, cắt $0$ lần đầu ở $5\\text{ Hz}$). Giá trị của $\\tau$ và $A$ là:",
      options: [
        "$\\tau = 0.5\\text{ s},\\ A = 1.2$",
        "$\\tau = 0.2\\text{ s},\\ A = 0.12$",
        "$\\tau = 5\\text{ s},\\ A = 3$",
        "$\\tau = 0.2\\text{ s},\\ A = 3$"
      ],
      answer: 3,
      explanation: "Điểm qua $0$ đầu tiên là $1/\\tau = 5\\text{ Hz} \\implies \\tau = 1/5 = 0.2\\text{ s}$. Đỉnh tại $F = 0$ bằng $X(0) = A\\tau = 0.6 \\implies A = 0.6 / 0.2 = 3$.",
      trapNote: "Giá trị phổ tại $F=0$ chính là diện tích xung chữ nhật $A\\cdot\\tau$."
    },
    {
      id: "G28",
      lesson: 8,
      lessonTitle: "Bài 8: Phân tích phổ tín hiệu rời rạc",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "dft_stem",
        values: [4, 2.5, 1.4, 0.8, 0.5],
        yMax: 4.6,
        yTicks: [0, 1, 2, 3, 4],
        title: "Nửa đầu phổ biên độ DFT 8 điểm |X(k)| (k = 0..4) của tín hiệu thực x(n)"
      },
      question: "Hình dưới chỉ hiển thị nửa đầu ($k = 0..4$) của phổ biên độ DFT $N = 8$ điểm của một tín hiệu <b>thực</b> $x(n)$. Theo tính chất đối xứng của DFT thực, cặp giá trị $(|X(5)|,\\ |X(7)|)$ bằng:",
      options: [
        "$(0.8,\\ 2.5)$",
        "$(2.5,\\ 0.8)$",
        "$(1.4,\\ 2.5)$",
        "$(0.5,\\ 2.5)$"
      ],
      answer: 0,
      explanation: "Với tín hiệu thực $x(n)$, $X(N - k) = X^*(k) \\implies |X(N - k)| = |X(k)|$. Với $N = 8$: $|X(5)| = |X(8 - 5)| = |X(3)| = 0.8$, và $|X(7)| = |X(8 - 7)| = |X(1)| = 2.5$.",
      trapNote: "Chỉ số đối xứng là $N - k$ (với $N=8$ thì $5 \\leftrightarrow 3$ và $7 \\leftrightarrow 1$), không phải $4 - k$!"
    },
    {
      id: "G29",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Đồ thị mới · Mức Vừa",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_and_phase",
        b: [1, -1],
        a: [1],
        yMax: 2.2,
        marks: [0, Math.PI, -Math.PI],
        title: "Đáp ứng biên độ |H(ω)| của hệ thống h(n) = {1, -1}",
        phaseTitle: "Đáp ứng pha θ(ω) (rad)"
      },
      question: "Cho hệ thống thực $h(n) = \\{1, -1\\}$ có đồ thị $|H(\\omega)|$ và $\\theta(\\omega)$ như hình vẽ. Nếu đưa vào tín hiệu $x(n) = 5 + 3\\cos(\\pi n)$, đầu ra $y(n)$ của hệ thống là:",
      options: [
        "$y(n) = 5 + 6\\cos(\\pi n)$",
        "$y(n) = 6\\cos(\\pi n)$",
        "$y(n) = 10 + 3\\cos(\\pi n)$",
        "$y(n) = -6\\cos(\\pi n)$"
      ],
      answer: 1,
      explanation: "Đọc từ đồ thị (hoặc tính từ $H(\\omega) = 1 - e^{-j\\omega}$): tại $\\omega=0$, $|H(0)| = 0$ nên hằng số $5$ bị triệt tiêu thành $0$. Tại $\\omega=\\pi$, $|H(\\pi)| = 2$ và $\\theta(\\pi) = 0$ nên đầu ra là $3\\cdot 2\\cos(\\pi n) = 6\\cos(\\pi n)$.",
      trapNote: "Hệ $h = \\{1, -1\\}$ là bộ lọc thông cao, chặn hoàn toàn thành phần một chiều $\\omega=0$."
    },
    {
      id: "G30",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "chuan",
      graphLevel: "vua",
      source: "Slide Bài 8 & Bài 9",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_and_phase",
        b: [0, 0, 1],
        a: [1],
        yMax: 1.5,
        marks: [],
        title: "Đáp ứng biên độ |H(ω)| của hệ thống TTBB",
        phaseTitle: "Đáp ứng pha θ(ω) (rad, gói trong [-π, π])"
      },
      question: "Quan sát đáp ứng biên độ và đáp ứng pha trên $[-\\pi, \\pi]$ dưới đây ($|H(\\omega)| = 1$ không đổi, $\\theta(\\omega)$ giảm tuyến tính với độ dốc $-2$ và nhảy $2\\pi$ tại $\\pm\\pi/2$). Đáp ứng xung $h(n)$ nào tạo ra đồ thị này?",
      options: [
        "$h(n) = \\delta(n - 1)$",
        "$h(n) = -\\delta(n - 2)$",
        "$h(n) = \\delta(n - 2)$",
        "$h(n) = \\delta(n + 2)$"
      ],
      answer: 2,
      explanation: "Khi $h(n) = \\delta(n - 2)$ thì $H(\\omega) = e^{-j2\\omega}$, có $|H(\\omega)| = 1$ và pha $-2\\omega$ (chạm $-\\pi$ tại $\\omega = \\pi/2$ rồi vòng lên $+\\pi$). Nếu là $\\delta(n-1)$ thì độ dốc là $-1$ (chỉ 1 đoạn thẳng trên $(-\\pi, \\pi)$); nếu là $\\delta(n+2)$ thì độ dốc dương $+2$.",
      trapNote: "Nhìn số lần đường pha cắt trục hoặc độ dốc $\\theta(\\omega)/\\omega = -2$ để phân biệt trễ $1$ mẫu vs $2$ mẫu vs sớm $2$ mẫu."
    },

    // ==================== MỨC KHÓ: G31 - G45 (15 câu) ====================
    {
      id: "G31",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "sin",
        f: 0.1,
        amp: 2,
        nMax: 20,
        xStep: 2,
        title: "Dãy mẫu rời rạc lấy mẫu ở Fs = 1000 Hz (n = 0..20)"
      },
      question: "Một tín hiệu tương tự dạng $x_a(t) = 2\\sin(2\\pi F t)$ (pha ban đầu $0$, $F > 0$) được lấy mẫu ở $F_s = 1000\\text{ Hz}$ cho ra dãy mẫu như đồ thị dưới đây. Nếu biết tần số gốc nằm trong khoảng $1000\\text{ Hz} < F < 1500\\text{ Hz}$, giá trị chính xác của $F$ là:",
      options: [
        "$F = 1400\\text{ Hz}$",
        "$F = 1200\\text{ Hz}$",
        "$F = 1050\\text{ Hz}$",
        "$F = 1100\\text{ Hz}$"
      ],
      answer: 3,
      explanation: "Từ đồ thị: $N_0 = 10$ mẫu và đi lên dương ($+\\sin$), nên dãy mẫu là $2\\sin(2\\pi \\cdot 0.1 n)$. Vì $F > 0$ và $\\sin(2\\pi\\frac{F}{1000}n) = \\sin(2\\pi \\cdot 0.1 n)$ với $F \\in (1000, 1500)$, ta có $\\frac{F}{1000} = 1 + 0.1 = 1.1 \\implies F = 1100\\text{ Hz}$.",
      trapNote: "Tại sao không phải $900\\text{ Hz}$ hay $1900\\text{ Hz}$? Vì $900 = 1000 - 100$ đổi dấu thành $-\\sin$ (đi xuống âm tại $n=1$) và đề cho $F \\in (1000, 1500)$!"
    },
    {
      id: "G32",
      lesson: 2,
      lessonTitle: "Bài 2: Chuyển đổi tương tự – số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Bẫy trùm phổ hàm sin)",
      diagramId: null,
      diagramSpec: {
        type: "sampled_sine",
        wave: "sin",
        f: -0.125,
        amp: 3,
        nMax: 20,
        xStep: 2,
        title: "Dãy mẫu x(n) lấy mẫu với Fs = 400 Hz (chú ý dấu âm ở n = 1, 2)"
      },
      question: "Đưa tín hiệu tương tự $x_a(t) = 3\\sin(2\\pi F t)$ qua bộ lấy mẫu $F_s = 400\\text{ Hz}$ thu được dãy $x(n)$ như đồ thị (đi xuống giá trị âm ngay tại $n = 1, 2$, chu kỳ $8$ mẫu). Biết $200\\text{ Hz} < F < 400\\text{ Hz}$, tần số gốc $F$ là:",
      options: [
        "$F = 350\\text{ Hz}$",
        "$F = 250\\text{ Hz}$",
        "$F = 300\\text{ Hz}$",
        "$F = 225\\text{ Hz}$"
      ],
      answer: 0,
      explanation: "Chu kỳ $N_0 = 8$ mẫu và mẫu $n=1$ âm ($-3\\sin(\\pi/4)$), suy ra $x(n) = -3\\sin(2\\pi \\cdot 0.125 n) = 3\\sin(2\\pi(1 - 0.125)n) = 3\\sin(2\\pi \\cdot 0.875 n)$. Với $F_s = 400\\text{ Hz}$: $F = 0.875 \\times 400 = 350\\text{ Hz} \\in (200, 400)\\text{ Hz}$.",
      trapNote: "Hàm $\\sin$ đi xuống âm chứng tỏ tần số đã gập ngược pha qua $F_s/2$, tức $F = F_s - F_{\\text{quan sát}} = 400 - 50 = 350\\text{ Hz}$."
    },
    {
      id: "G33",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { "-2": 1, "-1": 2, 0: 3, 1: 1, 2: 2, 3: 1, 4: 4 },
        yMap: { "-1": 4, 0: 2, 1: 3, 2: 1 },
        nMin: -3,
        nMax: 5,
        yMin: 0,
        yMax: 5,
        yStep: 1,
        xTitle: "Tín hiệu gốc x(n)",
        yTitle: "Tín hiệu biến đổi y(n)",
        showValues: true
      },
      question: "Quan sát đồ thị $x(n)$ và $y(n)$ dưới đây. Phép biến đổi nào trên biến thời gian đã tạo ra $y(n)$ từ $x(n)$?",
      options: [
        "$y(n) = x(2n - 2)$",
        "$y(n) = x(2 - 2n)$",
        "$y(n) = x(1 - 2n)$",
        "$y(n) = x(4 - 2n)$"
      ],
      answer: 1,
      explanation: "Thử các điểm của $y$: $y(-1) = 4 = x(4)$, $y(0) = 2 = x(2)$, $y(1) = 3 = x(0)$, $y(2) = 1 = x(-2)$. Đối chiếu $x(2 - 2n)$: $n=-1 \\to x(4)$; $n=0 \\to x(2)$; $n=1 \\to x(0)$; $n=2 \\to x(-2)$.",
      trapNote: "Đây là tổ hợp 3 phép toán: đảo trục, dịch và nén 2 lần — luôn thay thử 2 điểm bất kỳ như $n=-1, 0$ để chốt nhanh."
    },
    {
      id: "G34",
      lesson: 3,
      lessonTitle: "Bài 3: Tín hiệu rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { 0: 2, 1: 1, 2: -1 },
        yMap: { "-1": -1, 0: 1, 1: 4, 2: 1, 3: -1 },
        nMin: -2,
        nMax: 4,
        yMin: -2,
        yMax: 5,
        yStep: 1,
        xTitle: "Tín hiệu gốc x(n)",
        yTitle: "Tín hiệu tổng hợp y(n)",
        showValues: true
      },
      question: "Cho đồ thị tín hiệu $x(n)$ và $y(n)$ bên dưới. $y(n)$ là kết quả của tổ hợp biểu thức nào sau đây?",
      options: [
        "$y(n) = x(n) + x(-n)$",
        "$y(n) = x(n - 1) - x(1 - n)$",
        "$y(n) = x(1 - n) + x(n - 1)$",
        "$y(n) = x(n + 1) + x(-n - 1)$"
      ],
      answer: 2,
      explanation: "Tính $x(n-1)$: $\\{1:2,\\ 2:1,\\ 3:-1\\}$; tính $x(1-n)$: $\\{-1:-1,\\ 0:1,\\ 1:2\\}$. Cộng hai dãy lại: $y(-1)=-1,\\ y(0)=1,\\ y(1)=2+2=4,\\ y(2)=1,\\ y(3)=-1$, khớp hoàn toàn đồ thị $y(n)$.",
      trapNote: "Chú ý điểm đối xứng chẵn của $y(n)$ nằm tại $n = 1$ (đỉnh cao $= 4$), gợi ý dịch tâm đối xứng từ $0$ sang $1$."
    },
    {
      id: "G35",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "stem_pair",
        xMap: { "-2": 1, "-1": -2, 0: 3, 1: 1, 2: -1 },
        yMap: { "-1": 1, 0: 2, 1: -1, 2: 1 },
        nMin: -3,
        nMax: 3,
        yMin: -3,
        yMax: 4,
        yStep: 1,
        xTitle: "Tín hiệu vào x(n)",
        yTitle: "Đáp ứng xung h(n)",
        xLabelY: "x(n)",
        yLabelY: "h(n)",
        showValues: true
      },
      question: "Cho $x(n)$ và $h(n)$ có đồ thị như hai hình dưới đây. Gọi $y(n) = x(n) * h(n)$. Tính cặp giá trị $(y(1),\\ \\sum_{n=-\\infty}^{\\infty} y(n))$:",
      options: [
        "$(4,\\ 6)$",
        "$(-4,\\ 5)$",
        "$(-2,\\ 6)$",
        "$(-4,\\ 6)$"
      ],
      answer: 3,
      explanation: "Dùng tính chất tổng tích chập: $\\sum y(n) = (\\sum x(n))(\\sum h(n)) = (1-2+3+1-1)\\times(1+2-1+1) = 2 \\times 3 = 6$. Tính $y(1) = \\sum_k x(k)h(1-k) = x(-1)h(2)+x(0)h(1)+x(1)h(0)+x(2)h(-1) = (-2)(1) + 3(-1) + 1(2) + (-1)(1) = -4$.",
      trapNote: "Mẹo cực nhanh cho tổng tất cả các mẫu đầu ra: $\\sum y(n) = (\\sum x(n))\\cdot(\\sum h(n))$."
    },
    {
      id: "G36",
      lesson: 4,
      lessonTitle: "Bài 4: Hệ thống TTBB rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Sơ đồ 4 khối)",
      diagramId: null,
      diagramSpec: {
        type: "block_interconnect",
        layout: "four_block_mix",
        labels: ["h₁(n)", "h₂(n)", "h₃(n)", "h₄(n)"]
      },
      question: "Cho sơ đồ 4 hệ thống TTBB như hình vẽ với $h_1(n) = \\delta(n+1)$, $h_2(n) = \\delta(n) - \\delta(n-1)$, $h_3(n) = 2\\delta(n-1) + \\delta(n-2)$, $h_4(n) = \\delta(n) + \\delta(n-1)$. Nếu đưa đầu vào $x(n) = \\delta(n) - \\delta(n - 1)$, giá trị của $y(2)$ bằng bao nhiêu?",
      options: [
        "$y(2) = -1$",
        "$y(2) = 1$",
        "$y(2) = 2$",
        "$y(2) = -3$"
      ],
      answer: 2,
      explanation: "$h_1 * h_2 = \\delta(n+1) - \\delta(n)$. Cộng song song với $h_3$ được $h_{123} = \\delta(n+1) - \\delta(n) + 2\\delta(n-1) + \\delta(n-2)$. Chập với $h_4 = \\delta(n)+\\delta(n-1)$ được $h_{\\text{tđ}} = \\delta(n+1) + \\delta(n-1) + 3\\delta(n-2) + \\delta(n-3)$ (tại $n=0$ triệt tiêu bằng $0$). Với $x(n)=\\delta(n)-\\delta(n-1)$, $y(2) = h_{\\text{tđ}}(2) - h_{\\text{tđ}}(1) = 3 - 1 = 2$.",
      trapNote: "Phép dịch sớm $h_1(n) = \\delta(n+1)$ tương ứng nhân với $z^{+1}$ trong phép tính đa thức tổng chập."
    },
    {
      id: "G37",
      lesson: 5,
      lessonTitle: "Bài 5: Tính chất hệ thống rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "stem_single",
        map: {
          "-1": 2,
          0: 1,
          1: -0.5,
          2: 0.25,
          3: -0.125,
          4: 0.0625,
          5: -0.03125
        },
        nMin: -2,
        nMax: 5,
        yMin: -1,
        yMax: 2.5,
        yStep: 0.5,
        title: "Đáp ứng xung h(n) = 2δ(n+1) + (-0.5)ⁿ u(n)",
        yLabel: "h(n)",
        showValues: false
      },
      question: "Hệ thống TTBB có đáp ứng xung $h(n) = 2\\delta(n + 1) + (-0.5)^n u(n)$ (đoạn $n \\in [-2, 5]$ vẽ ở hình dưới). Tính chất nhân quả và độ đo tổng tuyệt đối $S = \\sum_{n=-\\infty}^{\\infty} |h(n)|$ của hệ là:",
      options: [
        "Nhân quả, ổn định BIBO với $S = 4$",
        "Không nhân quả, ổn định BIBO với $S = 4$",
        "Không nhân quả, ổn định BIBO với $S = \\frac{8}{3}$",
        "Không nhân quả và không ổn định vì $S = \\infty$"
      ],
      answer: 1,
      explanation: "Vì $h(-1) = 2 \\neq 0$ (nằm ở $n<0$) nên hệ <b>không nhân quả</b>. Tổng trị tuyệt đối $S = |h(-1)| + \\sum_{n=0}^{\\infty} |-0.5|^n = 2 + \\frac{1}{1 - 0.5} = 2 + 2 = 4 < \\infty \\implies$ hệ <b>ổn định BIBO</b>.",
      trapNote: "Khi tính $S = \\sum |h(n)|$ phải lấy trị tuyệt đối $|-0.5|^n = (+0.5)^n$, không phải tổng $\\sum (-0.5)^n = 2/3$!"
    },
    {
      id: "G38",
      lesson: 6,
      lessonTitle: "Bài 6: Thực hiện hệ thống rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Bài 6 & Bài 9)",
      diagramId: null,
      diagramSpec: {
        type: "delay_diagram",
        layout: "iir_df1",
        b: [2, -1],
        fb: [0.5, 0.25]
      },
      question: "Cho hệ thống TTBB nhân quả thực hiện bởi sơ đồ khối bên dưới. Phương trình sai phân và giá trị đáp ứng biên độ $|H(e^{j\\omega})|$ tại $\\omega = 0$ là:",
      options: [
        "$y(n) + 0.5y(n-1) + 0.25y(n-2) = 2x(n) - x(n-1)$ và $|H(e^{j0})| = \\frac{4}{7}$",
        "$y(n) - 0.5y(n-1) - 0.25y(n-2) = 2x(n) + x(n-1)$ và $|H(e^{j0})| = 12$",
        "$y(n) - 0.5y(n-1) - 0.25y(n-2) = 2x(n) - x(n-1)$ và $|H(e^{j0})| = 4$",
        "$y(n) - 0.5y(n-1) + 0.25y(n-2) = 2x(n) - x(n-1)$ và $|H(e^{j0})| = \\frac{4}{3}$"
      ],
      answer: 2,
      explanation: "Từ sơ đồ: $y(n) = 2x(n) - x(n-1) + 0.5y(n-1) + 0.25y(n-2) \\implies y(n) - 0.5y(n-1) - 0.25y(n-2) = 2x(n) - x(n-1)$. Khi $\\omega = 0$: $H(e^{j0}) = \\frac{2 - 1}{1 - 0.5 - 0.25} = \\frac{1}{0.25} = 4$.",
      trapNote: "Cả hai nhánh hồi tiếp đều cộng dương vào $y(n)$, nên chuyển sang vế trái đều đổi thành dấu TRỪ."
    },
    {
      id: "G39",
      lesson: 6,
      lessonTitle: "Bài 6: Thực hiện hệ thống rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Dạng trực tiếp II)",
      diagramId: null,
      diagramSpec: {
        type: "delay_diagram",
        layout: "iir_df2",
        b: [1, 0, -1],
        fb: [-0.4, 0.2]
      },
      question: "Hệ thống IIR thực hiện theo <b>Dạng trực tiếp II (chuẩn tắc)</b> như hình dưới. Phương trình sai phân đúng và đặc điểm đáp ứng biên độ tại $\\omega = 0$ và $\\omega = \\pi$ là:",
      options: [
        "$y(n) - 0.4y(n-1) + 0.2y(n-2) = x(n) - x(n-2)$ và $|H(0)| = |H(\\pi)| = 2$",
        "$y(n) + 0.4y(n-1) - 0.2y(n-2) = x(n) + x(n-2)$ và $|H(0)| = 2$",
        "$y(n) + 0.4y(n-1) - 0.2y(n-2) = x(n) - x(n-1) - x(n-2)$ và $|H(\\pi)| = 0$",
        "$y(n) + 0.4y(n-1) - 0.2y(n-2) = x(n) - x(n-2)$ và $|H(0)| = |H(\\pi)| = 0$"
      ],
      answer: 3,
      explanation: "Tại nút giữa: $w(n) = x(n) - 0.4w(n-1) + 0.2w(n-2) \\Rightarrow w(n)+0.4w(n-1)-0.2w(n-2)=x(n)$. Đầu ra $y(n) = w(n) - w(n-2)$ (vì nhánh $b_1=0$). Vậy $y(n)+0.4y(n-1)-0.2y(n-2)=x(n)-x(n-2)$. Tử số của $H(e^{j\\omega})$ là $1 - e^{-j2\\omega}$, triệt tiêu tại cả $\\omega=0$ và $\\omega=\\pi$!",
      trapNote: "Ở Dạng trực tiếp II, chuỗi trễ giữa dùng chung cho cả hồi tiếp (bên trái, đổi dấu khi chuyển vế) và nhánh tiến (bên phải)."
    },
    {
      id: "G40",
      lesson: 8,
      lessonTitle: "Bài 8: Phân tích phổ tín hiệu rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Slide Bài 8 (Định lý Parseval)",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "rect_mag",
        amp: 3,
        wc: Math.PI / 3,
        wcLabel: "π/3",
        title: "Phổ biên độ DTFT |X(e^(jω))| trên [-π, π]"
      },
      question: "Một tín hiệu rời rạc $x(n)$ có phổ biên độ DTFT $|X(e^{j\\omega})|$ dạng xung chữ nhật cao $3$ trên $[-\\pi/3, \\pi/3]$ như hình vẽ. Áp dụng định lý Parseval, năng lượng $E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$ của tín hiệu bằng:",
      options: [
        "$E_x = 3$",
        "$E_x = 6$",
        "$E_x = 1$",
        "$E_x = 9$"
      ],
      answer: 0,
      explanation: "Theo Parseval: $E_x = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2\\,d\\omega = \\frac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3} 3^2\\,d\\omega = \\frac{9}{2\\pi}\\cdot\\frac{2\\pi}{3} = 3$.",
      trapNote: "Quên bình phương $|X(\\omega)|^2$ (lấy $3$ thay vì $9$) sẽ tính nhầm ra $1$; quên chia $2\\pi$ sẽ ra $6\\pi$."
    },
    {
      id: "G41",
      lesson: 8,
      lessonTitle: "Bài 8: Phân tích phổ tín hiệu rời rạc",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Parseval DFT)",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "dft_stem",
        values: [4, 2, 0, 2],
        yMax: 4.8,
        yTicks: [0, 1, 2, 3, 4],
        title: "Phổ biên độ DFT 4 điểm |X(k)| (k = 0..3)"
      },
      question: "Cho phổ biên độ DFT $N = 4$ điểm $|X(k)| = \\{4,\\ 2,\\ 0,\\ 2\\}$ của một dãy $x(n)$ dài $4$ mẫu như hình dưới. Tính năng lượng $E_x = \\sum_{n=0}^{3} |x(n)|^2$ của dãy $x(n)$.",
      options: [
        "$E_x = 24$",
        "$E_x = 6$",
        "$E_x = 8$",
        "$E_x = 4$"
      ],
      answer: 1,
      explanation: "Theo định lý Parseval cho DFT $N$ điểm: $\\sum_{n=0}^{N-1}|x(n)|^2 = \\frac{1}{N}\\sum_{k=0}^{N-1}|X(k)|^2 = \\frac{1}{4}(4^2 + 2^2 + 0^2 + 2^2) = \\frac{24}{4} = 6$.",
      trapNote: "Nhớ chia cho $N = 4$ trong hệ thức Parseval của DFT!"
    },
    {
      id: "G42",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_and_phase",
        b: [0.2],
        a: [1, -0.8],
        yMax: 1.15,
        marks: [0, Math.PI, -Math.PI],
        title: "Đáp ứng biên độ |H(ω)| của H(ω) = 0.2 / (1 - 0.8e^(-jω))",
        phaseTitle: "Đáp ứng pha θ(ω) (rad)"
      },
      question: "Hệ thống TTBB nhân quả $H(e^{j\\omega}) = \\frac{0.2}{1 - 0.8e^{-j\\omega}}$ có đồ thị biên độ và pha như hình vẽ (tại $\\omega=0$ biên độ bằng $1$, tại $\\omega=\\pi$ biên độ bằng $1/9$). Đầu ra $y(n)$ ứng với $x(n) = 10 + 18\\cos(\\pi n)$ là:",
      options: [
        "$y(n) = 10 + 2\\cos(\\pi n + \\pi)$",
        "$y(n) = 2 + 18\\cos(\\pi n)$",
        "$y(n) = 10 + 2\\cos(\\pi n)$",
        "$y(n) = 10 + 18\\cos(\\pi n)$"
      ],
      answer: 2,
      explanation: "Tại $\\omega = 0$: $H(0) = \\frac{0.2}{1-0.8} = 1 \\Rightarrow y_1(n) = 10\\cdot 1 = 10$. Tại $\\omega = \\pi$: $H(\\pi) = \\frac{0.2}{1+0.8} = \\frac{1}{9} > 0$, pha $\\theta(\\pi)=0$ nên $y_2(n) = 18\\cdot\\frac{1}{9}\\cos(\\pi n) = 2\\cos(\\pi n)$.",
      trapNote: "Đọc trực tiếp từ đồ thị pha thấy tại $\\omega = \\pm\\pi$ thì $\\theta(\\pi) = 0$, nên không đổi dấu $\\cos(\\pi n)$."
    },
    {
      id: "G43",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Bài 2 + Bài 9)",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_only",
        b: [1, 0, 1],
        a: [1],
        yMax: 2.3,
        marks: [-Math.PI / 2, Math.PI / 2],
        title: "Đáp ứng biên độ |H(ω)| của hệ y(n) = x(n) + x(n - 2)"
      },
      question: "Hệ thống $y(n) = x(n) + x(n - 2)$ có đáp ứng biên độ $|H(e^{j\\omega})| = 2|\\cos\\omega|$ như hình (bằng $0$ tại $\\pm\\pi/2$). Nếu đầu vào $x(n)$ được lấy mẫu ở $F_s = 2000\\text{ Hz}$ từ $x_a(t) = 3 + 4\\cos(2\\pi\\cdot 500t) + 2\\cos(2\\pi\\cdot 1000t)$, đầu ra $y(n)$ sẽ là:",
      options: [
        "$y(n) = 6 + 8\\cos\\left(\\frac{\\pi}{2}n\\right)$",
        "$y(n) = 3 + 2\\cos(\\pi n)$",
        "$y(n) = 6 - 4\\cos(\\pi n)$",
        "$y(n) = 6 + 4\\cos(\\pi n)$"
      ],
      answer: 3,
      explanation: "Đổi sang tần số rời rạc $\\omega = 2\\pi F / F_s$: thành phần $0\\text{ Hz} \\to \\omega=0$ có $H(0) = 2 \\Rightarrow 3\\cdot 2 = 6$; thành phần $500\\text{ Hz} \\to \\omega=\\pi/2$ rơi đúng điểm $0$ của bộ lọc nên bị triệt thành $0$; thành phần $1000\\text{ Hz} \\to \\omega=\\pi$ có $H(\\pi) = 1 + e^{-j2\\pi} = 2 \\Rightarrow 2\\cdot 2\\cos(\\pi n) = 4\\cos(\\pi n)$.",
      trapNote: "Tính cả pha: $H(\\pi) = 1 + e^{-j2\\pi} = +2$ (số thực dương, $\\theta(\\pi)=0$) nên giữ dấu dương $+4\\cos(\\pi n)$."
    },
    {
      id: "G44",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Bẫy biên độ & pha)",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_and_phase",
        b: [1, -2, 1],
        a: [1],
        yMax: 4.4,
        marks: [0, Math.PI / 2, Math.PI],
        title: "Đáp ứng biên độ |H(ω)| của h(n) = {1, -2, 1}",
        phaseTitle: "Đáp ứng pha θ(ω) (rad)"
      },
      question: "Hệ thống TTBB thực $h(n) = \\delta(n) - 2\\delta(n - 1) + \\delta(n - 2)$ có đồ thị biên độ và pha như hình vẽ. Xác định đầu ra $y(n)$ khi đưa vào tín hiệu $x(n) = 5 + 3\\cos\\left(\\frac{\\pi}{2}n\\right) - \\cos(\\pi n)$:",
      options: [
        "$y(n) = 6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{2}\\right) - 4\\cos(\\pi n)$",
        "$y(n) = 5 + 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) - 4\\cos(\\pi n)$",
        "$y(n) = 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) + 4\\cos(\\pi n)$",
        "$y(n) = 6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{2}\\right) + 4\\cos(\\pi n)$"
      ],
      answer: 0,
      explanation: "$H(\\omega) = 1 - 2e^{-j\\omega} + e^{-j2\\omega}$. Tại $\\omega = 0$: $H(0) = 0$ (mất hằng số $5$). Tại $\\omega = \\pi/2$: $H(\\pi/2) = 1 - 2(-j) + (-1) = 2j = 2e^{j\\pi/2} \\Rightarrow 6\\cos(\\frac{\\pi}{2}n + \\frac{\\pi}{2})$. Tại $\\omega = \\pi$: $H(\\pi) = 1 + 2 + 1 = 4$, pha $0 \\Rightarrow -1\\cdot 4\\cos(\\pi n) = -4\\cos(\\pi n)$.",
      trapNote: "Kiểm tra dấu của phần ảo ở $\\omega=\\pi/2$: $-2e^{-j\\pi/2} = -2(-j) = +2j$, nên góc pha là $+\\pi/2$ chứ không phải $-\\pi/2$."
    },
    {
      id: "G45",
      lesson: 9,
      lessonTitle: "Bài 9: Hệ thống trên miền tần số",
      difficulty: "nang_cao",
      graphLevel: "kho",
      source: "Đồ thị mới · Mức Khó (Đọc đồ thị thiết kế lọc)",
      diagramId: null,
      diagramSpec: {
        type: "freq_response",
        layout: "mag_only",
        b: [1, 0, -1],
        a: [1],
        yMax: 2.3,
        marks: [-Math.PI / 2, 0, Math.PI / 2],
        title: "Đáp ứng biên độ |H(ω)| của hệ y(n) = x(n) - x(n - 2)"
      },
      question: "Cho hệ thống $y(n) = x(n) - x(n - 2)$ có đồ thị đáp ứng biên độ $|H(e^{j\\omega})| = 2|\\sin\\omega|$ như hình vẽ, hoạt động ở tần số lấy mẫu $F_s = 800\\text{ Hz}$. Nếu xét các tín hiệu hình sin trong băng gốc $[0, F_s/2]$, tần số tương tự nào <b>đi qua mạnh nhất</b> và những tần số nào bị <b>triệt tiêu hoàn toàn</b>?",
      options: [
        "Qua mạnh nhất ở $400\\text{ Hz}$ (hệ số $2$); triệt tiêu tại $0\\text{ Hz}$ và $200\\text{ Hz}$",
        "Qua mạnh nhất ở $200\\text{ Hz}$ (hệ số $2$); triệt tiêu tại $0\\text{ Hz}$ và $400\\text{ Hz}$",
        "Qua mạnh nhất ở $100\\text{ Hz}$ (hệ số $\\sqrt{2}$); triệt tiêu tại $400\\text{ Hz}$",
        "Qua mạnh nhất ở $0\\text{ Hz}$ (hệ số $2$); triệt tiêu tại $200\\text{ Hz}$"
      ],
      answer: 1,
      explanation: "Đồ thị $|H(\\omega)| = 2|\\sin\\omega|$ đạt cực đại $= 2$ tại $\\omega = \\pm\\pi/2 \\iff F = \\frac{\\pi/2}{2\\pi}\\cdot 800 = 200\\text{ Hz}$ (bộ lọc thông dải). Đồ thị chạm $0$ tại $\\omega = 0$ ($0\\text{ Hz}$) và $\\omega = \\pm\\pi$ ($F_s/2 = 400\\text{ Hz}$).",
      trapNote: "Đây là hệ lọc thông dải đơn giản nhất: triệt cả thành phần một chiều ($0\\text{ Hz}$) lẫn tần số Nyquist ($400\\text{ Hz}$), cho dải giữa $200\\text{ Hz}$ qua mạnh nhất."
    }
  ];

  global.DSP_GRAPH_QUESTIONS = GRAPH_QUESTIONS;
  if (Array.isArray(global.DSP_QUESTIONS)) {
    global.DSP_QUESTIONS = global.DSP_QUESTIONS.concat(GRAPH_QUESTIONS);
  } else {
    global.DSP_QUESTIONS = GRAPH_QUESTIONS.slice();
  }
})(window);
