// Ngân hàng 65 câu hỏi trắc nghiệm ôn tập Giữa kỳ IT4172 (Bài 1 - Bài 9)
window.DSP_QUESTIONS = [
  {
    "id": "Q01",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241",
    "diagramId": null,
    "question": "Mối quan hệ đúng giữa <b>tín hiệu</b> và <b>thông tin</b> là gì?",
    "options": [
      "Thông tin là biểu hiện vật lý của tín hiệu",
      "Tín hiệu là biểu hiện vật lý của thông tin",
      "Thông tin và tín hiệu đều là các dãy số rời rạc",
      "Không có đáp án nào đúng"
    ],
    "answer": 1,
    "explanation": "Theo định nghĩa ở Bài 1, thông tin được truyền tải hoặc lưu trữ thông qua đại lượng vật lý (điện áp, âm thanh, ánh sáng...), nên <b>tín hiệu là biểu hiện vật lý của thông tin</b>.",
    "trapNote": "Cẩn thận đọc lướt dễ chọn nhầm câu đảo ngược \"Thông tin là biểu hiện vật lý của tín hiệu\"."
  },
  {
    "id": "Q02",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231",
    "diagramId": null,
    "question": "Phát biểu nào sau đây <b>đúng và đầy đủ</b> khi phân biệt <i>tín hiệu rời rạc</i> và <i>tín hiệu số</i>?",
    "options": [
      "Tín hiệu rời rạc có thời gian rời rạc, biên độ liên tục; tín hiệu số có thời gian rời rạc, biên độ rời rạc",
      "Cả tín hiệu rời rạc và tín hiệu số đều có thời gian rời rạc và biên độ rời rạc",
      "Tín hiệu rời rạc có thời gian rời rạc, biên độ rời rạc; tín hiệu số có thời gian rời rạc, biên độ liên tục",
      "Tín hiệu rời rạc có thời gian liên tục, biên độ rời rạc; tín hiệu số có thời gian rời rạc, biên độ liên tục"
    ],
    "answer": 0,
    "explanation": "Bảng phân loại 2×2 ở Bài 1: Tín hiệu rời rạc $x(n)$ chỉ lấy mẫu theo trục thời gian $n$ nguyên, biên độ vẫn là số thực liên tục. Sau khi lượng tử hóa và mã hóa, biên độ cũng rời rạc thì gọi là tín hiệu số.",
    "trapNote": "Đây là bẫy kinh điển ở đề 20231 & 20241: rất nhiều sinh viên nhầm \"tín hiệu rời rạc\" cũng có biên độ rời rạc như \"tín hiệu số\"."
  },
  {
    "id": "Q03",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241",
    "diagramId": "continuous_wave",
    "question": "Tín hiệu có dạng biểu diễn như hình dưới đây thuộc loại tín hiệu nào?",
    "options": [
      "Tín hiệu số",
      "Tín hiệu rời rạc",
      "Tín hiệu lượng tử hóa",
      "Tín hiệu liên tục (tương tự)"
    ],
    "answer": 3,
    "explanation": "Đường cong nối liền trơn tru trên toàn trục thời gian (s) và biên độ (V) nhận mọi giá trị thực liên tục nên đây là tín hiệu liên tục (tương tự).",
    "trapNote": "Quan sát nhãn trục hoành là Thời gian (s) hay Mẫu (n) và đường đồ thị liền nét hay rời rạc."
  },
  {
    "id": "Q04",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "nang_cao",
    "source": "Nâng cao Bài 1",
    "diagramId": "quantized_wave",
    "question": "Quan sát đồ thị tín hiệu bên dưới (trục thời gian liên tục (s), trục biên độ bị phân thành các mức bậc thang hữu hạn). Đây là loại tín hiệu nào?",
    "options": [
      "Tín hiệu tương tự",
      "Tín hiệu rời rạc",
      "Tín hiệu lượng tử hóa",
      "Tín hiệu số nhị phân"
    ],
    "answer": 2,
    "explanation": "Tín hiệu vẫn xác định tại mọi thời điểm $t$ liên tục nhưng biên độ chỉ nhận một tập rời rạc các mức $\\implies$ thuộc ô (Thời gian liên tục, Biên độ rời rạc), gọi là <b>tín hiệu lượng tử hóa</b>.",
    "trapNote": "Phân biệt với tín hiệu số (vừa rời rạc thời gian, vừa rời rạc biên độ)."
  },
  {
    "id": "Q05",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241",
    "diagramId": null,
    "question": "Cho tín hiệu tương tự $x_a(t) = 2\\cos(50\\pi t) + 5\\sin(300\\pi t) - 3\\cos(100\\pi t)$. Hãy xác định tần số lấy mẫu Nyquist (Shannon) đối với tín hiệu này?",
    "options": [
      "$F_s = 100\\text{ Hz}$",
      "$F_s = 300\\text{ Hz}$",
      "$F_s = 600\\text{ Hz}$",
      "$F_s = 150\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Ba thành phần có tần số $F_1 = 25\\text{ Hz}$, $F_2 = 150\\text{ Hz}$, $F_3 = 50\\text{ Hz}$. Vậy $F_{\\max} = 150\\text{ Hz}$. Tần số lấy mẫu Nyquist là $F_{\\text{Nyquist}} = 2 F_{\\max} = 2 \\times 150 = 300\\text{ Hz}$.",
    "trapNote": "Đề Kíp 2 từng khoanh nhầm $150\\text{ Hz}$ (quên nhân $2$, tức nhầm tần số Nyquist với $F_{\\max}$)."
  },
  {
    "id": "Q06",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241",
    "diagramId": null,
    "question": "Cho tín hiệu tương tự $x_a(t) = 2\\sin(120\\pi t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ và chu kỳ cơ bản $N_0$ của nó là:",
    "options": [
      "$x(n) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$, chu kỳ $6$ mẫu",
      "$x(n) = 2\\sin(3\\pi n)$, chu kỳ $2$ mẫu",
      "$x(n) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$, chu kỳ $3$ mẫu",
      "$x(n) = 6\\sin\\left(\\frac{\\pi n}{3}\\right)$, chu kỳ $6$ mẫu"
    ],
    "answer": 0,
    "explanation": "Thay $t = n/F_s = n/360$: $x(n) = 2\\sin\\left(\\frac{120\\pi}{360}n\\right) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$. Ta có $f_0 = \\frac{1}{6} = \\frac{k}{N_0}$ tối giản nên chu kỳ cơ bản $N_0 = 6$ mẫu.",
    "trapNote": "Đừng quên $2\\pi f_0 n = \\frac{\\pi}{3}n \\Rightarrow f_0 = \\frac{1}{6}$ chứ không phải $\\frac{1}{3}$!"
  },
  {
    "id": "Q07",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "source": "Nâng cao Bài 2 & Bài 3",
    "diagramId": null,
    "question": "Cho tín hiệu tương tự $x_a(t) = 2\\sin(50\\pi t) + 3\\cos(80\\pi t)$ được lấy mẫu với $F_s = 250\\text{ Hz}$ thu được $x(n)$. Chu kỳ tuần hoàn cơ bản của $x(n)$ là bao nhiêu?",
    "options": [
      "$25$ mẫu",
      "$10$ mẫu",
      "$x(n)$ không tuần hoàn",
      "$50$ mẫu"
    ],
    "answer": 3,
    "explanation": "Hai tần số số tương ứng là $f_1 = \\frac{25}{250} = \\frac{1}{10} \\Rightarrow N_1 = 10$ mẫu, và $f_2 = \\frac{40}{250} = \\frac{4}{25} \\Rightarrow N_2 = 25$ mẫu. Chu kỳ chung của tổng hai tín hiệu tuần hoàn là $\\text{BCNN}(10, 25) = 50$ mẫu.",
    "trapNote": "Phải rút gọn phân số $f_2 = 40/250 = 4/25$ trước khi lấy mẫu số làm chu kỳ $N_2 = 25$, rồi mới tìm BCNN."
  },
  {
    "id": "Q08",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#9c274)",
    "diagramId": "sine_20_samples",
    "question": "Một tín hiệu hình sin được lấy mẫu với tần số lấy mẫu $F_s = 1\\text{ kHz}$ và có dạng biểu diễn như hình dưới. Tần số của tín hiệu sin gốc là bao nhiêu (giả sử không có trùm phổ)?",
    "options": [
      "$100\\pi\\text{ Hz}$",
      "$200\\text{ Hz}$",
      "$50\\text{ Hz}$",
      "$100\\text{ Hz}$"
    ],
    "answer": 2,
    "explanation": "Trên đồ thị, từ $n = 0$ (đi qua $0$ đi lên) đến $n = 20$ (lặp lại qua $0$ đi lên) là đủ 1 chu kỳ $N_0 = 20$ mẫu. Suy ra $F = \\frac{F_s}{N_0} = \\frac{1000}{20} = 50\\text{ Hz}$.",
    "trapNote": "Cả Kíp 1 và Kíp 2 đều khoanh nhầm $100\\text{ Hz}$ do nhìn nhầm nửa chu kỳ $10$ mẫu!"
  },
  {
    "id": "Q09",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "source": "Nâng cao đồ thị lấy mẫu",
    "diagramId": "sine_12_samples",
    "question": "Một tín hiệu hình sin lấy mẫu ở tần số $F_s = 600\\text{ Hz}$ có đồ thị như hình vẽ. Tần số tương tự $F$ và tần số góc rời rạc $\\omega_0$ của dãy mẫu là:",
    "options": [
      "$F = 60\\text{ Hz}$, $\\omega_0 = \\frac{\\pi}{5}\\text{ rad/mẫu}$",
      "$F = 50\\text{ Hz}$, $\\omega_0 = \\frac{\\pi}{6}\\text{ rad/mẫu}$",
      "$F = 100\\text{ Hz}$, $\\omega_0 = \\frac{\\pi}{3}\\text{ rad/mẫu}$",
      "$F = 50\\text{ Hz}$, $\\omega_0 = \\frac{\\pi}{12}\\text{ rad/mẫu}$"
    ],
    "answer": 1,
    "explanation": "Đếm 1 chu kỳ đầy đủ từ $n = 0$ đến $n = 12$ ($N_0 = 12$ mẫu). Vậy $F = F_s / N_0 = 600 / 12 = 50\\text{ Hz}$, và $\\omega_0 = \\frac{2\\pi}{N_0} = \\frac{2\\pi}{12} = \\frac{\\pi}{6}\\text{ rad/mẫu}$.",
    "trapNote": "Nhớ $\\omega_0 = 2\\pi / N_0$ chứ không phải $\\pi / N_0$."
  },
  {
    "id": "Q10",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241)",
    "diagramId": null,
    "question": "Một tín hiệu tương tự chứa các thành phần tần số lên đến $10\\text{ kHz}$. Lấy mẫu tín hiệu này ở tần số $F_s = 8\\text{ kHz}$. Thành phần tần số $F_1 = 9\\text{ kHz}$ sẽ bị trùm phổ với thành phần tần số nào sau đây trong băng gốc $[0, F_s/2]$?",
    "options": [
      "$F_2 = 1\\text{ kHz}$",
      "$F_2 = 2\\text{ kHz}$",
      "$F_2 = 3\\text{ kHz}$",
      "$F_2 = 4\\text{ kHz}$"
    ],
    "answer": 0,
    "explanation": "Áp dụng công thức trùm phổ $F_2 = |F_1 - k F_s|$: với $k = 1$, $F_2 = |9 - 8| = 1\\text{ kHz} \\in [0, 4\\text{ kHz}]$.",
    "trapNote": "Luôn đưa tần số alias về trong dải Nyquist $[0, F_s/2]$."
  },
  {
    "id": "Q11",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "source": "Đề Quá trình 20241 (#7ca8e8)",
    "diagramId": null,
    "question": "Cho tín hiệu $x_a(t) = \\cos(2\\pi \\cdot 500 t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra sẽ trùng với biểu thức nào dưới đây?",
    "options": [
      "$s(n) = \\cos(2\\pi \\cdot 500n)$",
      "$s(n) = \\cos(2\\pi \\cdot 0.5n)$",
      "$s(n) = \\cos(2\\pi \\cdot 100n)$",
      "$s(n) = \\cos(2\\pi \\cdot 0.25n)$"
    ],
    "answer": 3,
    "explanation": "Thay $t = n / 400$: $x(n) = \\cos\\left(2\\pi \\frac{500}{400}n\\right) = \\cos(2\\pi \\cdot 1.25n) = \\cos(2\\pi n + 2\\pi \\cdot 0.25n) = \\cos(2\\pi \\cdot 0.25n)$.",
    "trapNote": "Trong Kíp 1 & 2, đáp án hay bị khoanh nhầm là \"Không có đáp án nào đúng\" vì quên tách $1.25 = 1 + 0.25$."
  },
  {
    "id": "Q12",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "source": "Bẫy đề Quá trình 20241 (#e4ce95) & Nâng cao",
    "diagramId": null,
    "question": "Cho tín hiệu $x_a(t) = 3\\sin(2\\pi \\cdot 350t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc thu được tương đương với tín hiệu tương tự nào dưới đây khi cùng lấy mẫu ở $F_s = 400\\text{ Hz}$?",
    "options": [
      "$s(t) = -3\\cos(2\\pi \\cdot 50t)$",
      "$s(t) = 3\\sin(2\\pi \\cdot 50t)$",
      "$s(t) = -3\\sin(2\\pi \\cdot 50t)$",
      "$s(t) = 3\\cos(2\\pi \\cdot 50t)$"
    ],
    "answer": 2,
    "explanation": "$x(n) = 3\\sin\\left(2\\pi\\frac{350}{400}n\\right) = 3\\sin\\left(2\\pi\\left(1 - \\frac{50}{400}\\right)n\\right) = 3\\sin\\left(-2\\pi\\frac{50}{400}n\\right) = -3\\sin\\left(2\\pi\\frac{50}{400}n\\right)$, chính là mẫu của $-3\\sin(2\\pi \\cdot 50t)$.",
    "trapNote": "Bẫy hàm lẻ $\\sin(-\\alpha) = -\\sin(\\alpha)$ khi gập tần số qua $F_s/2$! Ngoài ra hàm $\\sin$ thuần túy ($x(0)=0$) không thể trùm thành $\\cos$ ($s(0)\\ne 0$)."
  },
  {
    "id": "Q13",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "source": "Slide Bài 2 (SQNR)",
    "diagramId": null,
    "question": "Một bộ ADC lượng tử hóa theo luật làm tròn (rounding) cho tín hiệu hình sin toàn thang. Nếu tăng độ phân giải bộ lượng tử từ $b = 8\\text{ bit}$ lên $b = 10\\text{ bit}$, tỷ lệ tín hiệu trên nhiễu lượng tử $\\mathrm{SQNR}$ thay đổi như thế nào?",
    "options": [
      "Tăng thêm xấp xỉ $6.02\\text{ dB}$ (lên mức $\\approx 55.94\\text{ dB}$)",
      "Tăng thêm xấp xỉ $12.04\\text{ dB}$ (lên mức $\\approx 61.96\\text{ dB}$)",
      "Tăng gấp $2$ lần tính theo dB",
      "Giảm đi $12.04\\text{ dB}$ do tăng số mức lượng tử"
    ],
    "answer": 1,
    "explanation": "Theo công thức $\\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$: khi tăng thêm $2\\text{ bit}$, $\\Delta \\mathrm{SQNR} = 6.02 \\times 2 = 12.04\\text{ dB}$; tại $b = 10$ ta được $1.76 + 60.2 = 61.96\\text{ dB}$.",
    "trapNote": "Mỗi 1 bit lượng tử tăng thêm giúp cải thiện SQNR thêm $6.02\\text{ dB}$ (công suất nhiễu $P_q = \\Delta^2/12$ giảm $4$ lần)."
  },
  {
    "id": "Q14",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#6dab2)",
    "diagramId": null,
    "question": "Cho dãy biểu diễn tín hiệu $x(n) = \\{1,\\ 3,\\ 4.5,\\ 2,\\ 1\\}$ với vị trí gốc $n=0$ (mũi tên $\\uparrow$) đặt dưới giá trị $3$. Kết luận nào sau đây đúng?",
    "options": [
      "$x(-1)=1;\\ x(0)=3;\\ x(1)=4.5;\\ x(2)=2;\\ x(3)=1$",
      "$x(-2)=1;\\ x(-1)=3;\\ x(0)=4.5;\\ x(1)=2;\\ x(2)=1$",
      "$x(1)=1;\\ x(2)=3;\\ x(3)=4.5;\\ x(4)=2;\\ x(5)=1$",
      "$x(0)=1;\\ x(1)=3;\\ x(2)=4.5;\\ x(3)=2;\\ x(4)=1$"
    ],
    "answer": 0,
    "explanation": "Mũi tên $\\uparrow$ chỉ vị trí $n = 0$, do đó $x(0) = 3$. Bên trái $x(0)$ lùi về $n = -1$ ($x(-1)=1$), bên phải tăng dần $n = 1, 2, 3$.",
    "trapNote": "Chỉ khi dãy KHÔNG có mũi tên mới mặc định phần tử đầu tiên bên trái là $x(0)$."
  },
  {
    "id": "Q15",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241)",
    "diagramId": null,
    "question": "Tín hiệu $x(n) = \\delta(n - 2) + \\delta(n - 3)$ trùng với biểu thức nào sau đây?",
    "options": [
      "$u(n - 1) - u(n - 3)$",
      "$u(n - 2) - u(n - 5)$",
      "$u(n) - u(n - 4)$",
      "$u(n - 2) - u(n - 4)$"
    ],
    "answer": 3,
    "explanation": "$u(n - 2) - u(n - 4)$ bằng $1$ khi $2 \\le n < 4$ (tức $n = 2$ và $n = 3$) và bằng $0$ ở mọi $n$ khác, đúng bằng $\\delta(n-2) + \\delta(n-3)$ (hay $\\mathrm{rect}_2(n-2)$).",
    "trapNote": "Cẩn thận cận trên: $u(n-2) - u(n-5)$ có $3$ mẫu ($n = 2, 3, 4$), không phải $2$ mẫu."
  },
  {
    "id": "Q16",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#9bd76b)",
    "diagramId": null,
    "question": "Xác định góc pha của tín hiệu rời rạc $x(n) = a^n$ với $a = r e^{j\\Phi}$ ($r > 0$ là số thực dương).",
    "options": [
      "$\\tan^{-1}(n\\Phi)$",
      "$\\Phi$",
      "$n\\Phi$",
      "$\\tan(n\\Phi)$"
    ],
    "answer": 2,
    "explanation": "$x(n) = (re^{j\\Phi})^n = r^n e^{jn\\Phi}$. Vì $r > 0$ nên $r^n > 0$ là biên độ, và số mũ $n\\Phi$ chính là góc pha của $x(n)$.",
    "trapNote": "Cả Kíp 1 và Kíp 2 đều có người chọn nhầm $\\tan^{-1}(n\\Phi)$ hoặc $\\Phi$!"
  },
  {
    "id": "Q17",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#7e79ae)",
    "diagramId": null,
    "question": "Năng lượng $E$ và công suất trung bình $P$ của tín hiệu $x(n) = A e^{j\\omega_0 n}$ ($A > 0$) lần lượt là:",
    "options": [
      "$E = A^2$ và $P = 0$",
      "$E = \\infty$ và $P = A^2$",
      "$E = \\infty$ và $P = \\frac{A^2}{2}$",
      "$E = A^2$ và $P = \\infty$"
    ],
    "answer": 1,
    "explanation": "$|x(n)|^2 = |A e^{j\\omega_0 n}|^2 = A^2$ với mọi $n$. Tổng vô hạn $\\sum_{n=-\\infty}^{\\infty} A^2 = \\infty$, còn công suất trung bình $P = \\lim_{N\\to\\infty}\\frac{1}{2N+1}(2N+1)A^2 = A^2$.",
    "trapNote": "Hàm mũ phức $Ae^{j\\omega_0 n}$ có $|x(n)| = A$, nên công suất là $A^2$ (khác $A\\cos(\\omega_0 n)$ có công suất $A^2/2$)."
  },
  {
    "id": "Q18",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#5ab36e)",
    "diagramId": null,
    "question": "Công suất trung bình của tín hiệu nhảy bậc đơn vị $u(n)$ sẽ là:",
    "options": [
      "$\\frac{1}{2}$",
      "$\\infty$",
      "$1$",
      "$0$"
    ],
    "answer": 0,
    "explanation": "$P = \\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|u(n)|^2 = \\lim_{N\\to\\infty}\\frac{N+1}{2N+1} = \\frac{1}{2}$.",
    "trapNote": "Năng lượng của $u(n)$ là $\\infty$, còn công suất trung bình là $1/2$ (vì một nửa trục âm bằng $0$, một nửa trục dương bằng $1$)."
  },
  {
    "id": "Q19",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Nâng cao Bài 3",
    "diagramId": null,
    "question": "Tính năng lượng $E$ của tín hiệu $x(n) = \\left(-\\frac{1}{2}\\right)^{n-1} u(n - 1)$.",
    "options": [
      "$E = \\frac{1}{3}$",
      "$E = \\frac{16}{3}$",
      "$E = 2$",
      "$E = \\frac{4}{3}$"
    ],
    "answer": 3,
    "explanation": "Với $n \\ge 1$, đặt $m = n - 1 \\ge 0$: $E = \\sum_{n=1}^{\\infty} \\left|\\left(-\\frac{1}{2}\\right)^{n-1}\\right|^2 = \\sum_{m=0}^{\\infty} \\left(\\frac{1}{4}\\right)^m = \\frac{1}{1 - 1/4} = \\frac{4}{3}$.",
    "trapNote": "Nhớ bình phương $|x(n)|^2$ nên $(-1/2)^2 = +1/4$, và đặt lại chỉ số từ $m=0$."
  },
  {
    "id": "Q20",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#cfdc1e)",
    "diagramId": null,
    "question": "Cho hai tín hiệu $x_1(n) = \\left(\\frac{1}{2}\\right)^n u(n)$ và $x_2(n) = 2^n u(n)$. Phát biểu nào sau đây đúng và đủ?",
    "options": [
      "Tín hiệu $x_1(n)$ không bị chặn, tín hiệu $x_2(n)$ bị chặn",
      "Cả hai tín hiệu đều không bị chặn",
      "Tín hiệu $x_1(n)$ bị chặn, tín hiệu $x_2(n)$ không bị chặn",
      "Cả hai tín hiệu đều bị chặn"
    ],
    "answer": 2,
    "explanation": "$|x_1(n)| \\le 1$ với mọi $n$ nên $x_1(n)$ bị chặn. Với $x_2(n)$, khi $n \\to +\\infty$ thì $2^n \\to +\\infty$ nên không bị chặn.",
    "trapNote": "Chú ý câu biến thể khác trong 20231 là $x_2(n) = 7 u(n)$ thì cả hai đều bị chặn ($|7u(n)| \\le 7$)."
  },
  {
    "id": "Q21",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#dcd0)",
    "diagramId": "stem_flip_1_minus_n",
    "question": "Cho hai tín hiệu $x(n)$ và $y(n)$ như đồ thị dưới đây. Mối quan hệ đúng giữa $x(n)$ và $y(n)$ là:",
    "options": [
      "$y(n) = x(-n - 1)$",
      "$y(n) = x(1 - n)$",
      "$y(n) = x(n + 1)$",
      "$y(n) = x(n - 1)$"
    ],
    "answer": 1,
    "explanation": "Lấy đỉnh $y(-2) = 3$ và $y(-1) = 2$. So với gốc $x(3) = 3$ và $x(2) = 2$: thay $n = -2$ vào $x(1 - n)$ được $x(1 - (-2)) = x(3) = 3$; thay $n = -1$ được $x(2) = 2$.",
    "trapNote": "Không bao giờ đoán bằng mắt thuần túy! Chỉ cần thử $1$–$2$ điểm biên như $n=-2$ là loại được hết các đáp án nhiễu."
  },
  {
    "id": "Q22",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Slide Bài 3 (Bài tập về nhà)",
    "diagramId": "stem_downsample_2n_minus_1",
    "question": "Cho tín hiệu gốc $x(n)$ và tín hiệu biến đổi $y(n)$ như hai đồ thị dưới đây. Biểu thức nào biểu diễn đúng $y(n)$ theo $x(n)$?",
    "options": [
      "$y(n) = x(2n - 1)$",
      "$y(n) = x(2n)$",
      "$y(n) = x(2n + 1)$",
      "$y(n) = x(1 - 2n)$"
    ],
    "answer": 0,
    "explanation": "Kiểm tra các giá trị khác $0$ của $y(n)$: $y(0) = 2 = x(-1)$, $y(1) = 3 = x(1)$, $y(2) = 1 = x(3)$. Chỉ có $x(2n - 1)$ khớp cả $3$ điểm: $2(0)-1=-1$, $2(1)-1=1$, $2(2)-1=3$.",
    "trapNote": "Phép co trục $x(2n - 1)$ tương ứng với dịch phải $1$ mẫu trước rồi nén trục $2$ lần (hoặc thay trực tiếp từng $n$)."
  },
  {
    "id": "Q23",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#adcbfa)",
    "diagramId": null,
    "question": "Đối với một hệ thống rời rạc, nếu $y(n)$ là đáp ứng đối với $x(n)$ và $y(n - n_0)$ luôn là đáp ứng đối với $x(n - n_0)$ với mọi $n_0$ nguyên, thì hệ thống đó có tính chất gì?",
    "options": [
      "Hệ thống nhân quả",
      "Hệ thống ổn định",
      "Hệ thống tuyến tính",
      "Hệ thống bất biến theo thời gian"
    ],
    "answer": 3,
    "explanation": "Đây là định nghĩa nguyên văn của <b>hệ thống bất biến theo thời gian</b> (Time-Invariant): dịch thời gian đầu vào bao nhiêu thì đầu ra dịch y hệt bấy nhiêu.",
    "trapNote": "Đề Kíp 2 từng có người chọn nhầm \"Hệ thống tuyến tính\" cho định nghĩa này!"
  },
  {
    "id": "Q24",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "source": "Đề Quá trình 20241 (#b5af5b)",
    "diagramId": null,
    "question": "Hệ thống mô tả bởi quan hệ đầu vào – ra $y(n) = x(n^3)$ là hệ thống gì?",
    "options": [
      "Tuyến tính và bất biến",
      "Không tuyến tính và không bất biến",
      "Tuyến tính và không bất biến",
      "Không tuyến tính và bất biến"
    ],
    "answer": 2,
    "explanation": "Với $ax_1(n) + bx_2(n)$, đầu ra là $ax_1(n^3) + bx_2(n^3)$ nên <b>tuyến tính</b>. Tuy nhiên dịch vào $n_0$ cho $x((n)^3 - n_0) \\neq x((n-n_0)^3)$ nên <b>không bất biến</b>.",
    "trapNote": "Rất dễ nhầm thành \"phi tuyến\" vì thấy số mũ $3$, nhưng mũ $3$ nằm ở biến thời gian $n$, không phải ở biên độ $x(n)$!"
  },
  {
    "id": "Q25",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#6cc6a1)",
    "diagramId": null,
    "question": "Hệ thống mô tả bởi quan hệ $y(n) = n\\,x^2(n)$ là hệ thống gì?",
    "options": [
      "Không tuyến tính và bất biến",
      "Không tuyến tính và không bất biến",
      "Tuyến tính và không bất biến",
      "Tuyến tính và bất biến"
    ],
    "answer": 1,
    "explanation": "Chứa $x^2(n)$ (bậc 2 theo biên độ) nên <b>không tuyến tính</b>; chứa hệ số $n$ biến thiên theo thời gian nên <b>không bất biến</b>.",
    "trapNote": "So sánh kỹ với $y(n) = x^3(n)$ (không tuyến tính nhưng BẤT BIẾN) và $y(n) = n\\cdot x(n)$ (tuyến tính nhưng KHÔNG BẤT BIẾN)."
  },
  {
    "id": "Q26",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#3ca749)",
    "diagramId": null,
    "question": "Cho hai hệ thống: Hệ 1 là $y(n) = 2x(n) + x(n-1)$; Hệ 2 là $y(n) = 2x(n) + 2$. Phát biểu nào đúng?",
    "options": [
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến",
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống đều phi tuyến",
      "Cả hai hệ thống đều tuyến tính"
    ],
    "answer": 0,
    "explanation": "Hệ 2 có số hạng hằng $+2$: khi $x(n)=0$ thì $y(n)=2 \\neq 0$ (vi phạm điều kiện đáp ứng không $T[0]=0$ của hệ tuyến tính) nên là hệ <b>phi tuyến</b>.",
    "trapNote": "Phương trình $y = Ax + B$ với $B \\neq 0$ luôn là <b>phi tuyến</b> (chỉ gọi là affine, không phải linear)."
  },
  {
    "id": "Q27",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#ad831a)",
    "diagramId": null,
    "question": "Phép tổng chập $y(n) = x(n) * \\delta(n - M)$ cho kết quả là tín hiệu nào dưới đây?",
    "options": [
      "$y(n) = x(M)$",
      "$y(n) = \\delta(n - M)$",
      "$y(n) = x(n + M)$",
      "$y(n) = x(n - M)$"
    ],
    "answer": 3,
    "explanation": "Theo định nghĩa tổng chập, $\\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - M - k)$ chỉ khác $0$ khi $k = n - M$, nên cho $y(n) = x(n - M)$.",
    "trapNote": "Dấu của $M$ giữ nguyên: chập với $\\delta(n - M)$ thì dịch thành $x(n - M)$."
  },
  {
    "id": "Q28",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#eaccb8)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB có đáp ứng xung $h(n) = \\delta(n - 1) + 3\\delta(n - 2)$. Với tín hiệu vào $x(n) = \\delta(n) + 2\\delta(n - 1) + \\delta(n - 2)$, hãy tính $y(n)$.",
    "options": [
      "$y(n) = \\delta(n) + 5\\delta(n - 1) + 7\\delta(n - 2) + 3\\delta(n - 3)$",
      "$y(n) = \\delta(n - 1) + 3\\delta(n - 2) + 4\\delta(n - 3)$",
      "$y(n) = \\delta(n - 1) + 5\\delta(n - 2) + 7\\delta(n - 3) + 3\\delta(n - 4)$",
      "$y(n) = \\delta(n) + 3\\delta(n - 1) + 4\\delta(n - 2)$"
    ],
    "answer": 2,
    "explanation": "Nhân đa thức: $(z^{-1} + 3z^{-2})(1 + 2z^{-1} + z^{-2}) = z^{-1} + 5z^{-2} + 7z^{-3} + 3z^{-4}$, suy ra $y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$.",
    "trapNote": "Để ý $h(n)$ bắt đầu từ $\\delta(n-1)$ chứ không phải $\\delta(n)$, nên $y(0) = 0$!"
  },
  {
    "id": "Q29",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "source": "Ngân hàng 20231 (#f08 biến thể)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB có $h(n) = \\frac{n}{2} - 1$ với $0 \\le n \\le 4$ và bằng $0$ với các $n$ còn lại. Với tín hiệu vào $x(n) = 2\\delta(n) + \\delta(n - 1) - \\delta(n - 3)$, giá trị của $y(3)$ là bao nhiêu?",
    "options": [
      "$y(3) = 0$",
      "$y(3) = 2$",
      "$y(3) = -1$",
      "$y(3) = 1$"
    ],
    "answer": 1,
    "explanation": "Ta có $h(0)=-1,\\ h(1)=-0.5,\\ h(2)=0,\\ h(3)=0.5,\\ h(4)=1$. Áp dụng $y(n) = 2h(n) + h(n-1) - h(n-3)$: $y(3) = 2h(3) + h(2) - h(0) = 2(0.5) + 0 - (-1) = 2$.",
    "trapNote": "Đừng quên dấu trừ trước $\\delta(n-3)$ trong $x(n)$ và dấu trừ của $h(0) = -1$."
  },
  {
    "id": "Q30",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241 - Câu 5 & 6)",
    "diagramId": null,
    "question": "Cho $x(n) = |n|$ khi $-3 \\le n \\le 3$ và $0$ với $n$ còn lại. Khi đưa $x(n)$ qua hệ $y_A(n) = \\frac{1}{3}[x(n+1) + x(n) + x(n-1)]$ và hệ $y_B(n) = \\sum_{k=-\\infty}^{n} x(k)$, cặp giá trị $(y_A(3),\\ y_B(1))$ bằng:",
    "options": [
      "$(5/3,\\ 7)$",
      "$(2/3,\\ 7)$",
      "$(1,\\ 6)$",
      "$(5/3,\\ 6)$"
    ],
    "answer": 0,
    "explanation": "Dãy $x(n)$ tại $n=-3..3$ là $\\{3, 2, 1, 0, 1, 2, 3\\}$. Vậy $y_A(3) = \\frac{1}{3}[x(4) + x(3) + x(2)] = \\frac{0+3+2}{3} = \\frac{5}{3}$. Và $y_B(1) = x(-3)+x(-2)+x(-1)+x(0)+x(1) = 3+2+1+0+1 = 7$.",
    "trapNote": "Kiểm tra kỹ cận trên của $x(n)$ tại $n=4$ bằng $0$, và $x(0) = 0$ trong tổng tích lũy."
  },
  {
    "id": "Q31",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "source": "Mã đề 02 (Câu 14 đã hiệu đính chuẩn)",
    "diagramId": "ma02_c14",
    "question": "Cho các hệ thống TTBB mắc như sơ đồ với $h_1(n) = \\mathrm{rect}_3(n)$, $h_2(n) = 0.5\\delta(n) + \\delta(n - 1)$ và $h_3(n) = 0.5\\delta(n) + 0.5\\delta(n - 1)$. Nếu $x(n) = \\delta(n) + \\delta(n - 2)$, hãy tính $y(3)$.",
    "options": [
      "$y(3) = 1.5$",
      "$y(3) = 2.5$",
      "$y(3) = 3$",
      "$y(3) = 4$"
    ],
    "answer": 3,
    "explanation": "Song song: $h_{23}(n) = h_2(n)+h_3(n) = \\delta(n)+1.5\\delta(n-1)$. Nối tiếp với $h_1(n) = \\{1, 1, 1\\}$ cho $h_{\\text{tđ}} = \\{1, 2.5, 2.5, 1.5\\}$ tại $n=0..3$. Với $x(n)=\\delta(n)+\\delta(n-2)$, $y(3) = h_{\\text{tđ}}(3) + h_{\\text{tđ}}(1) = 1.5 + 2.5 = 4$.",
    "trapNote": "Đây chính là câu lỗi in ở Mã đề 02 gốc (đề gốc in $1.5$ là chỉ mới tính $h_{\\text{tđ}}(3)$ mà quên nhân với $x(n)$!)."
  },
  {
    "id": "Q32",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "source": "Cuối kỳ 20211 (Câu 1 chuyển thể)",
    "diagramId": "ck20211_c1",
    "question": "Cho sơ đồ ghép 4 khối TTBB như hình với $h_1(n)=\\delta(n+1)$, $h_2(n)=\\mathrm{rect}_3(n-1)$, $h_3(n)=u(n-1)-u(n-5)$, $h_4(n)=\\delta(n-2)+\\delta(n-3)$. Giá trị $h(4)$ của đáp ứng xung toàn hệ là bao nhiêu?",
    "options": [
      "$h(4) = 3$",
      "$h(4) = 5$",
      "$h(4) = 4$",
      "$h(4) = 2$"
    ],
    "answer": 2,
    "explanation": "$h_1 * h_2 = \\delta(n+1)*\\mathrm{rect}_3(n-1) = \\mathrm{rect}_3(n)$ (bằng $1$ tại $n=0,1,2$). Nhánh $h_3(n)$ bằng $1$ tại $n=1,2,3,4$. Tổng nhánh song song $h_{123}$ tại $n=0..4$ là $\\{1, 2, 2, 1, 1\\}$. Chập với $h_4(n)=\\delta(n-2)+\\delta(n-3)$ cho $h(4) = h_{123}(4-2) + h_{123}(4-3) = h_{123}(2) + h_{123}(1) = 2 + 2 = 4$.",
    "trapNote": "Chú ý $\\delta(n+1)$ dịch SỚM sang trái $1$ bước nên $\\mathrm{rect}_3(n-1) * \\delta(n+1) = \\mathrm{rect}_3(n)$."
  },
  {
    "id": "Q33",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#5e08ae)",
    "diagramId": null,
    "question": "Cho Hệ 1: $y(n) = x(n) + 3x(n - 2)$; Hệ 2: $y(n) = 2x(n + 1) + x(n + 3)$. Nhận xét nào đúng về tính nhân quả của hai hệ thống?",
    "options": [
      "Cả hai hệ thống đều nhân quả",
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai phản nhân quả",
      "Cả hai hệ thống đều không nhân quả",
      "Hệ thống thứ nhất không nhân quả, hệ thống thứ hai nhân quả"
    ],
    "answer": 1,
    "explanation": "Hệ 1 chỉ dùng hiện tại $x(n)$ và quá khứ $x(n-2)$ nên <b>nhân quả</b>. Hệ 2 chỉ dùng các mẫu tương lai $x(n+1), x(n+3)$ (chỉ số $> n$) nên là hệ <b>phản nhân quả</b>.",
    "trapNote": "Phân biệt: phản nhân quả là trường hợp đặc biệt của không nhân quả khi chỉ phụ thuộc hoàn toàn vào tương lai ($k > n$)."
  },
  {
    "id": "Q34",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "source": "Mã đề 02 (20241 - Câu 10)",
    "diagramId": null,
    "question": "Cho Hệ 1: $y(n) = x(n)\\,u(n)$ và Hệ 2: $y(n) = x(n^2)$. Phát biểu nào đúng về tính nhân quả?",
    "options": [
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai không nhân quả",
      "Cả hai hệ thống đều nhân quả",
      "Hệ thống thứ nhất không nhân quả, hệ thống thứ hai là nhân quả",
      "Cả hai hệ thống đều không nhân quả"
    ],
    "answer": 0,
    "explanation": "Hệ 1 tại thời điểm $n$ chỉ cần $x(n)$ nên nhân quả. Hệ 2 tại $n = -2$ cần $x((-2)^2) = x(4)$ (mẫu tương lai vì $4 > -2$), hoặc tại $n = 2$ cần $x(4)$, nên <b>không nhân quả</b>.",
    "trapNote": "Với biến đổi thời gian $x(g(n))$, chỉ cần tồn tại một giá trị $n$ sao cho $g(n) > n$ là hệ mất tính nhân quả."
  },
  {
    "id": "Q35",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#92093c & #9674ad)",
    "diagramId": null,
    "question": "Đáp ứng xung $h(n)$ nào sau đây mô tả một hệ thống TTBB <b>nhân quả</b>?",
    "options": [
      "$h(n) = -u(-n - 1)$",
      "$h(n) = u(-n)$",
      "$h(n) = u(n + 1)$",
      "$h(n) = -u(n - 1)$"
    ],
    "answer": 3,
    "explanation": "Hệ LTI nhân quả khi và chỉ khi $h(n) = 0$ với mọi $n < 0$. Chỉ có $-u(n-1)$ thỏa điều kiện này (chỉ khác $0$ khi $n \\ge 1$). Cả ba dãy còn lại đều khác $0$ tại $n = -1$.",
    "trapNote": "Đừng bị dấu trừ bên ngoài của $-u(n-1)$ đánh lừa, chỉ cần kiểm tra tập các $n$ mà $h(n) \\neq 0$."
  },
  {
    "id": "Q36",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241 - Câu 13)",
    "diagramId": null,
    "question": "Cho Hệ 1: $y(n) = \\cos[x(n)]$ và Hệ 2: $y(n) = x(n)\\cos(\\omega_0 n)$. Phát biểu nào đúng về tính ổn định BIBO?",
    "options": [
      "Cả hai hệ thống đều không ổn định",
      "Hệ thứ nhất ổn định, hệ thứ hai không ổn định",
      "Cả hai hệ thống đều ổn định",
      "Hệ thứ nhất không ổn định, hệ thứ hai ổn định"
    ],
    "answer": 2,
    "explanation": "Hệ 1 luôn có $|y(n)| = |\\cos[x(n)]| \\le 1 < \\infty$ với mọi $x(n)$. Hệ 2: nếu $|x(n)| \\le M_x < \\infty$ thì $|y(n)| = |x(n)|\\cdot|\\cos(\\omega_0 n)| \\le M_x < \\infty$. Vậy cả hai đều ổn định.",
    "trapNote": "Khác với $y(n) = n\\cdot x(n)$ không ổn định vì $|n|$ tiến ra vô cùng khi $n \\to \\infty$."
  },
  {
    "id": "Q37",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#b93c3c)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB nhân quả $y(n) - a\\,y(n - 1) = x(n)$. Điều kiện của tham số thực $a$ để hệ thống ổn định BIBO là:",
    "options": [
      "$a < -1$ hoặc $a > 1$",
      "$-1 < a < 1$",
      "$a > 1$",
      "$a < 1$"
    ],
    "answer": 1,
    "explanation": "Đáp ứng xung là $h(n) = a^n u(n)$. Điều kiện ổn định $\\sum_{n=0}^{\\infty} |a|^n < \\infty \\iff |a| < 1 \\iff -1 < a < 1$.",
    "trapNote": "Nếu viết $a < 1$ thì thiếu điều kiện $a > -1$ (ví dụ $a = -2$ làm $h(n) = (-2)^n u(n)$ phân kỳ)."
  },
  {
    "id": "Q38",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "source": "Nâng cao Bài 5",
    "diagramId": null,
    "question": "Xét hệ thống TTBB có đáp ứng xung hai phía $h(n) = (0.5)^n u(n) + 2^n u(-n - 1)$. Kết luận nào sau đây đúng?",
    "options": [
      "Hệ thống không nhân quả nhưng ổn định BIBO",
      "Hệ thống không nhân quả và không ổn định BIBO",
      "Hệ thống nhân quả nhưng không ổn định BIBO",
      "Hệ thống nhân quả và ổn định BIBO"
    ],
    "answer": 0,
    "explanation": "Tại $n < 0$, $h(n) = 2^n \\neq 0$ nên hệ <b>không nhân quả</b>. Tuy nhiên $\\sum_{n=-\\infty}^{\\infty}|h(n)| = \\sum_{n=0}^{\\infty}(0.5)^n + \\sum_{m=1}^{\\infty}(0.5)^m = 2 + 1 = 3 < \\infty$ nên hệ <b>ổn định BIBO</b>.",
    "trapNote": "Thấy $2^n$ đừng vội kết luận mất ổn định — vì $u(-n-1)$ chỉ lấy $n \\le -1$ nên $2^{-1}, 2^{-2}, \\dots$ tắt dần về $0$!"
  },
  {
    "id": "Q39",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "source": "Slide Bài 5 (Hệ khả đảo)",
    "diagramId": null,
    "question": "Cho hệ thống $T$ có phương trình $y(n) = 2x(n) + 3x(n - 1)$. Nếu đặt $x_{\\text{out}}(n)$ là đầu ra của hệ đảo $T^{-1}$ khi đưa $w(n)$ vào (tức hệ đảo khôi phục lại $x(n)$ từ $y(n)$), phương trình sai phân nào biểu diễn đúng hệ đảo đó?",
    "options": [
      "$y_{\\text{inv}}(n) = -2\\,y_{\\text{inv}}(n - 1) + 3\\,w(n)$",
      "$y_{\\text{inv}}(n) = 1.5\\,y_{\\text{inv}}(n - 1) + 0.5\\,w(n)$",
      "$y_{\\text{inv}}(n) = 0.5\\,w(n) + \\frac{1}{3}\\,w(n - 1)$",
      "$y_{\\text{inv}}(n) = -1.5\\,y_{\\text{inv}}(n - 1) + 0.5\\,w(n)$"
    ],
    "answer": 3,
    "explanation": "Từ $w(n) = 2x(n) + 3x(n-1)$, rút $x(n)$ theo $w(n)$ và $x(n-1)$: $x(n) = \\frac{1}{2}w(n) - \\frac{3}{2}x(n-1)$. Đổi ký hiệu $x \\to y_{\\text{inv}}$ được $y_{\\text{inv}}(n) = -1.5\\,y_{\\text{inv}}(n-1) + 0.5\\,w(n)$.",
    "trapNote": "Hệ đảo của một hệ FIR thường là một hệ IIR truy hồi, chứ không phải chỉ nghịch đảo từng hệ số!"
  },
  {
    "id": "Q40",
    "lesson": 6,
    "lessonTitle": "Bài 6: Thực hiện hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#779 & #8324c0)",
    "diagramId": null,
    "question": "Hệ thống mô tả bởi phương trình sai phân $\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{r=0}^{M} b_r x(n - r)$ ($a_0 \\neq 0$) là hệ thống <b>truy hồi</b> khi và chỉ khi:",
    "options": [
      "$N = 0,\\ M > 0$",
      "$N \\ge 0,\\ M > 0$",
      "$N > 0$ (có ít nhất một thành phần $y(n - k)$ với $k \\ge 1$)",
      "$M = 0,\\ N = 0$"
    ],
    "answer": 2,
    "explanation": "Hệ truy hồi cần đầu ra hiện tại $y(n)$ phụ thuộc vào các giá trị đầu ra quá khứ $y(n-1), \\dots, y(n-N)$, tức bậc hồi tiếp $N > 0$. Khi $N = 0$ là hệ không truy hồi (FIR).",
    "trapNote": "Đề 20231 hay hỏi luân phiên hai phiên bản: \"truy hồi\" ($N>0$) và \"không truy hồi\" ($N=0$)."
  },
  {
    "id": "Q41",
    "lesson": 6,
    "lessonTitle": "Bài 6: Thực hiện hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#412fc)",
    "diagramId": "fir_325",
    "question": "Cho hệ thống TTBB được mô tả bởi sơ đồ phần tử trễ $D$ như hình bên dưới. Phương trình sai phân đúng của hệ thống là:",
    "options": [
      "$y(n) = 3x(n - 1) + 2x(n - 2) + 5x(n - 3)$",
      "$y(n) = 3x(n) + 2x(n - 1) + 5x(n - 3)$",
      "$y(n) = 3x(n) + 2x(n - 2) + 5x(n - 3)$",
      "$y(n) = 3x(n) + 2x(n - 1) + 5x(n - 2)$"
    ],
    "answer": 1,
    "explanation": "Đếm số khối trễ $D$ đi qua trước mỗi hệ số khuếch đại: nhánh $3$ qua $0$ khối $D$ ($3x(n)$); nhánh $2$ qua $1$ khối $D$ ($2x(n-1)$); nhánh $5$ qua đủ $3$ khối $D$ ($5x(n-3)$).",
    "trapNote": "Nhìn kỹ có một khối $D$ nằm giữa nhánh $2$ và nhánh $5$ không có đầu trích ra ngoài, nên nhánh $5$ bị trễ $3$ bước chứ không phải $2$."
  },
  {
    "id": "Q42",
    "lesson": 6,
    "lessonTitle": "Bài 6: Thực hiện hệ thống rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#0e08f6)",
    "diagramId": "iir_325_fb4",
    "question": "Hệ thống TTBB nhân quả được thực hiện theo sơ đồ khối có hồi tiếp như hình dưới. Phương trình sai phân mô tả hệ thống là:",
    "options": [
      "$y(n) - 4y(n - 1) = 3x(n) + 2x(n - 1) + 5x(n - 3)$",
      "$y(n) + 4y(n - 1) = 3x(n) + 2x(n - 1) + 5x(n - 2)$",
      "$y(n) + 4y(n - 1) = 3x(n) + 2x(n - 1) + 5x(n - 3)$",
      "$y(n) - 4y(n - 1) = 3x(n) + 2x(n - 1) + 5x(n - 2)$"
    ],
    "answer": 0,
    "explanation": "Tất cả nhánh đi vào bộ cộng cho ra $y(n) = 3x(n) + 2x(n-1) + 5x(n-3) + 4y(n-1)$. Chuyển $+4y(n-1)$ sang vế trái đổi dấu thành $y(n) - 4y(n-1) = 3x(n) + 2x(n-1) + 5x(n-3)$.",
    "trapNote": "Lỗi sai phổ biến nhất là thấy mũi tên $+4$ liền viết $y(n) + 4y(n-1)$ mà quên đổi dấu khi chuyển vế!"
  },
  {
    "id": "Q43",
    "lesson": 6,
    "lessonTitle": "Bài 6: Thực hiện hệ thống rời rạc",
    "difficulty": "nang_cao",
    "source": "Slide Bài 6 (Dạng trực tiếp II)",
    "diagramId": "df2_canonical",
    "question": "Sơ đồ khối bên dưới biểu diễn một hệ thống IIR bậc 2 theo <b>Dạng trực tiếp II (chuẩn tắc)</b>. Phương trình sai phân của hệ thống là:",
    "options": [
      "$y(n) + 0.5y(n - 1) - 0.25y(n - 2) = x(n) + 2x(n - 1) - x(n - 2)$",
      "$y(n) - 2y(n - 1) + y(n - 2) = x(n) + 0.5x(n - 1) - 0.25x(n - 2)$",
      "$y(n) - 0.5y(n - 1) - 0.25y(n - 2) = x(n) + 2x(n - 1) + x(n - 2)$",
      "$y(n) - 0.5y(n - 1) + 0.25y(n - 2) = x(n) + 2x(n - 1) - x(n - 2)$"
    ],
    "answer": 3,
    "explanation": "Từ nút trung gian $w(n)$: $w(n) = x(n) + 0.5w(n-1) - 0.25w(n-2) \\Rightarrow w(n) - 0.5w(n-1) + 0.25w(n-2) = x(n)$. Phía đầu ra: $y(n) = w(n) + 2w(n-1) - w(n-2)$. Khử $w(n)$ thu được $y(n) - 0.5y(n-1) + 0.25y(n-2) = x(n) + 2x(n-1) - x(n-2)$.",
    "trapNote": "Nhánh hồi tiếp bên trái đưa vào $w(n)$ (hệ số $0.5$ và $-0.25$) quyết định các hệ số của $y(n-1), y(n-2)$ (nhớ đổi dấu khi chuyển vế!)."
  },
  {
    "id": "Q44",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#f8d602)",
    "diagramId": null,
    "question": "Trong xử lý tín hiệu, thuật ngữ <b>spectrum</b> dùng để chỉ đại lượng nào sau đây?",
    "options": [
      "Phân bố biên độ theo thời gian của tín hiệu",
      "Thời gian trễ nhóm của hệ thống",
      "Phân bố tần số của tín hiệu",
      "Góc pha của tín hiệu theo thời gian"
    ],
    "answer": 2,
    "explanation": "Từ Bài 7 (thí nghiệm lăng kính ánh sáng của Newton), <i>spectrum</i> (phổ) biểu diễn sự phân bố các thành phần tần số cấu thành tín hiệu.",
    "trapNote": "Không nhầm với dạng sóng theo thời gian (time-domain waveform)."
  },
  {
    "id": "Q45",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "source": "Slide Bài 7 (Chuỗi Fourier xung vuông)",
    "diagramId": null,
    "question": "Một tín hiệu xung vuông liên tục tuần hoàn có chu kỳ $T_p = 0.2\\text{ s}$ và độ rộng xung $\\tau = 0.04\\text{ s}$. Khoảng cách giữa hai vạch phổ kề nhau $F_0$ và tần số tại điểm qua $0$ đầu tiên của đường bao phổ là:",
    "options": [
      "Phổ liên tục, không có các vạch phổ rời rạc",
      "$F_0 = 5\\text{ Hz}$ và điểm qua $0$ đầu tiên tại $25\\text{ Hz}$",
      "$F_0 = 25\\text{ Hz}$ và điểm qua $0$ đầu tiên tại $5\\text{ Hz}$",
      "$F_0 = 5\\text{ Hz}$ và điểm qua $0$ đầu tiên tại $50\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Vì tuần hoàn chu kỳ $T_p = 0.2\\text{ s}$ nên phổ là phổ vạch rời rạc với khoảng cách hai vạch kề nhau $F_0 = 1/T_p = 5\\text{ Hz}$. Đường bao $\\mathrm{sinc}$ qua $0$ lần đầu tại $F = 1/\\tau = 1/0.04 = 25\\text{ Hz}$.",
    "trapNote": "Nhớ cặp đối ngẫu: Tuần hoàn $\\leftrightarrow$ Phổ vạch ($F_0=1/T_p$); Không tuần hoàn $\\leftrightarrow$ Phổ liên tục."
  },
  {
    "id": "Q46",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "source": "Slide Bài 7 (Bài tập về nhà)",
    "diagramId": null,
    "question": "Giữ nguyên chu kỳ $T_p$ của một dãy xung vuông tuần hoàn, nếu ta <b>giảm một nửa</b> độ rộng xung $\\tau$, hình dạng phổ biến đổi thế nào?",
    "options": [
      "Khoảng cách giữa các vạch phổ $F_0$ giữ nguyên, đường bao phổ giãn rộng ra gấp đôi về phía tần số cao",
      "Khoảng cách giữa các vạch phổ giảm một nửa, đường bao phổ co hẹp lại",
      "Khoảng cách giữa các vạch phổ tăng gấp đôi, đường bao phổ giữ nguyên",
      "Cả khoảng cách vạch phổ và đường bao phổ đều co hẹp lại một nửa"
    ],
    "answer": 0,
    "explanation": "$F_0 = 1/T_p$ chỉ phụ thuộc vào $T_p$ nên không đổi. Điểm cắt qua $0$ là $1/\\tau$: khi $\\tau$ giảm $2$ lần thì $1/\\tau$ tăng $2$ lần, làm phổ giãn rộng ra, năng lượng trải về tần số cao.",
    "trapNote": "Nguyên lý bất định thời gian–tần số: xung càng hẹp trong miền thời gian thì phổ càng rộng trong miền tần số."
  },
  {
    "id": "Q47",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Ngân hàng 20231 (#dca962 & #f79dee)",
    "diagramId": null,
    "question": "Biến đổi Fourier ngược (IDTFT) của tín hiệu rời rạc không tuần hoàn được định nghĩa theo công thức nào sau đây?",
    "options": [
      "$x(n) = \\frac{1}{2\\pi j}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\,d\\omega$",
      "$x(n) = \\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\,d\\omega$",
      "$x(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{-j\\omega n}\\,d\\omega$",
      "$x(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\,d\\omega$"
    ],
    "answer": 3,
    "explanation": "IDTFT tích phân trên một chu kỳ $2\\pi$ (từ $-\\pi$ đến $\\pi$), có hệ số chia $\\frac{1}{2\\pi}$ (không có $j$!) và số mũ dương $+j\\omega n$.",
    "trapNote": "Đừng nhầm với công thức biến đổi Z ngược có $\\frac{1}{2\\pi j}$!"
  },
  {
    "id": "Q48",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#63e)",
    "diagramId": null,
    "question": "Phổ DTFT của tín hiệu $x(n)$ có <b>phổ pha bằng $0$</b> tại mọi tần số ứng với biểu thức nào?",
    "options": [
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|e^{j\\omega}$",
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j\\omega}$"
    ],
    "answer": 2,
    "explanation": "Dạng cực $X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j\\varphi(\\omega)}$. Khi $\\varphi(\\omega) = 0$ thì $e^{j0} = 1$, nên $X(e^{j\\omega}) = |X(e^{j\\omega})|$.",
    "trapNote": "Nếu là $-|X(e^{j\\omega})|$ thì phổ pha bằng $\\pi$ (hoặc $-\\pi$), không phải $0$."
  },
  {
    "id": "Q49",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Đề Quá trình 20241 (#a229d1)",
    "diagramId": null,
    "question": "Cho tín hiệu $x(n) = \\left(\\frac{4}{3}\\right)^n u(n)$. Phổ DTFT của tín hiệu sẽ là đáp án nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\frac{1}{1 - \\frac{4}{3}e^{-j\\omega}}$",
      "$X(e^{j\\omega}) = \\infty$ (không hội tụ)",
      "$X(e^{j\\omega}) = \\frac{1}{1 - \\frac{4}{3}e^{j\\omega}}$",
      "$X(e^{j\\omega}) = \\frac{1}{1 + \\frac{4}{3}e^{-j\\omega}}$"
    ],
    "answer": 1,
    "explanation": "Tổng $\\sum_{n=0}^{\\infty} (a e^{-j\\omega})^n = \\frac{1}{1 - ae^{-j\\omega}}$ chỉ hội tụ khi $|a| < 1$. Ở đây $a = 4/3 > 1$ nên dãy tăng ra vô cùng và tổng phân kỳ.",
    "trapNote": "Cả Kíp 1 và Kíp 2 đều khoanh nhầm công thức $\\frac{1}{1 - 4e^{-j\\omega}/3}$ vì quên kiểm tra điều kiện hội tụ $|a| < 1$!"
  },
  {
    "id": "Q50",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#2d15b3)",
    "diagramId": null,
    "question": "Biến đổi Fourier DTFT của tín hiệu dịch thời gian $x(n - k)$ ($k$ nguyên) là công thức nào?",
    "options": [
      "$e^{-j\\omega k} X(e^{j\\omega})$",
      "$e^{j\\omega k} X(e^{-j\\omega})$",
      "$e^{j\\omega k} X(e^{j\\omega})$",
      "$e^{-j\\omega k} X(e^{-j\\omega})$"
    ],
    "answer": 0,
    "explanation": "Đặt $m = n - k$: $\\sum_{n} x(n-k)e^{-j\\omega n} = \\sum_m x(m)e^{-j\\omega(m+k)} = e^{-j\\omega k}X(e^{j\\omega})$.",
    "trapNote": "Đề Kíp 1 từng dính bẫy dấu trừ bên trong $X(e^{-j\\omega})$ — đáp án đúng phải giữ nguyên $X(e^{+j\\omega})$!"
  },
  {
    "id": "Q51",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Mã đề 02 (Câu 21 đã hiệu đính chuẩn)",
    "diagramId": null,
    "question": "Cho tín hiệu $x(n) = \\left(\\frac{1}{4}\\right)^{n - 1} u(n - 1)$. Phổ DTFT của tín hiệu là đáp án nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\frac{4}{4e^{j\\omega} + 1}$",
      "$X(e^{j\\omega}) = \\frac{4}{4e^{-j\\omega} - 1}$",
      "$X(e^{j\\omega}) = \\frac{1}{4e^{-j\\omega} - 1}$",
      "$X(e^{j\\omega}) = \\frac{4}{4e^{j\\omega} - 1}$"
    ],
    "answer": 3,
    "explanation": "Đặt $m = n - 1 \\ge 0$: $X(e^{j\\omega}) = \\sum_{m=0}^{\\infty}\\left(\\frac{1}{4}\\right)^m e^{-j\\omega(m+1)} = \\frac{e^{-j\\omega}}{1 - \\frac{1}{4}e^{-j\\omega}}$. Nhân tử và mẫu cho $4e^{+j\\omega}$ được $\\frac{4}{4e^{j\\omega} - 1}$.",
    "trapNote": "Cẩn thận dấu $+j\\omega$ ở mẫu sau khi rút gọn $e^{-j\\omega}$ trên tử (Mã đề 02 gốc in nhầm dấu trừ ở mẫu)."
  },
  {
    "id": "Q52",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Slide Bài 8 (Parseval & Mật độ năng lượng)",
    "diagramId": null,
    "question": "Một tín hiệu $x(n)$ có phổ DTFT là $X(e^{j\\omega}) = \\frac{1}{1 - 0.5e^{-j\\omega}}$. Giá trị tích phân năng lượng phổ $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2\\,d\\omega$ bằng bao nhiêu?",
    "options": [
      "$\\frac{2}{3}$",
      "$2$",
      "$\\frac{4}{3}$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "Theo định lý Parseval (Bài 8), $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2\\,d\\omega = \\sum_{n=-\\infty}^{\\infty}|x(n)|^2$. Nhận ra $X(e^{j\\omega})$ là DTFT của $x(n) = (0.5)^n u(n)$, nên $E_x = \\sum_{n=0}^{\\infty}(0.25)^n = \\frac{1}{1 - 0.25} = \\frac{4}{3}$.",
    "trapNote": "Dùng Parseval đưa tích phân lượng giác khó về tổng cấp số nhân miền thời gian giải chỉ trong 5 giây!"
  },
  {
    "id": "Q53",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241 - Câu 22)",
    "diagramId": null,
    "question": "Kết quả biến đổi DFT $4$ điểm của tín hiệu $x(n) = \\{0,\\ 2,\\ 1,\\ 1\\}$ với $x(0) = 0$ là:",
    "options": [
      "$\\{-4,\\ -1 - j,\\ -2,\\ -1 + j\\}$",
      "$\\{4,\\ -1 - j,\\ -2,\\ -1 + j\\}$",
      "$\\{4,\\ -1 - j,\\ 2,\\ -1 + j\\}$",
      "$\\{4,\\ -1 + j,\\ -2,\\ -1 - j\\}$"
    ],
    "answer": 1,
    "explanation": "Áp dụng mẹo DFT 4 điểm: $X(0) = 0+2+1+1 = 4$; $X(1) = (0 - 1) - j(2 - 1) = -1 - j$; $X(2) = 0 - 2 + 1 - 1 = -2$; $X(3) = X^*(1) = -1 + j$.",
    "trapNote": "Nhớ $W_4^1 = e^{-j\\pi/2} = -j$, nên số hạng $n=1$ và $n=3$ mang dấu $-j$ và $+j$ tương ứng."
  },
  {
    "id": "Q54",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "source": "Ngân hàng 20231 (#2ae1d2)",
    "diagramId": null,
    "question": "Kết quả biến đổi DFT $4$ điểm của tín hiệu $x(n) = \\{0,\\ 1,\\ 2,\\ 3\\}$ là:",
    "options": [
      "$\\{6,\\ -2 + 2j,\\ -2,\\ -2 - 2j\\}$",
      "$\\{6,\\ 2 + 2j,\\ -2,\\ 2 - 2j\\}$",
      "$\\{6,\\ -2 - 2j,\\ -2,\\ -2 + 2j\\}$",
      "$\\{6,\\ -2 - 2j,\\ 2,\\ -2 + 2j\\}$"
    ],
    "answer": 0,
    "explanation": "$X(0) = 0+1+2+3 = 6$; $X(1) = (0 - 2) - j(1 - 3) = -2 + 2j$; $X(2) = 0 - 1 + 2 - 3 = -2$; $X(3) = X^*(1) = -2 - 2j$.",
    "trapNote": "Đề 20231 có người khoanh nhầm $\\{6, -2-2j, -2, -2+2j\\}$ vì sai dấu khi trừ $1 - 3 = -2$ nhân với $-j$ thành $+2j$!"
  },
  {
    "id": "Q55",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#dbbe7a) & Slide Bài 8",
    "diagramId": null,
    "question": "Với $x(n)$ là tín hiệu thực rời rạc có chiều dài $N$ và $X(k)$ là biến đổi DFT $N$ điểm ($X^*(k)$ là liên hợp phức), phát biểu nào sau đây <b>đúng</b>?",
    "options": [
      "Chỉ có $X(N - k) = X(-k)$ đúng, $X^*(k)$ không liên quan",
      "Thuật toán FFT áp dụng được cho mọi $N$ lẻ và tốn $N^2$ phép nhân phức",
      "DFT là hàm liên tục theo tần số $\\omega$ với chu kỳ $2\\pi$",
      "$X(N - k) = X(-k) = X^*(k)$ và thuật toán FFT giảm độ phức tạp tính toán còn $O(N\\log_2 N)$"
    ],
    "answer": 3,
    "explanation": "Vì $x(n)$ thực và $X(k)$ tuần hoàn chu kỳ $N$ nên $X(N-k) = X(-k) = X^*(k)$. Thuật toán FFT cơ số $2$ ($N = 2^M$) giảm số phép toán từ $N^2$ xuống còn $N\\log_2 N$.",
    "trapNote": "DTFT có tần số $\\omega$ liên tục; DFT là phiên bản rời rạc tại $N$ điểm $\\omega_k = 2\\pi k/N$."
  },
  {
    "id": "Q56",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "source": "Đề Quá trình 20241 (#5dbf88) & 20231",
    "diagramId": null,
    "question": "Trong công thức $H(e^{j\\omega}) = |H(e^{j\\omega})|\\,e^{j\\phi(\\omega)}$ của hệ thống TTBB, hai thành phần $|H(e^{j\\omega})|$ và $\\phi(\\omega)$ lần lượt biểu diễn đại lượng nào?",
    "options": [
      "Đáp ứng tần số của hệ thống và phổ năng lượng",
      "Đáp ứng pha của hệ thống và đáp ứng biên độ của hệ thống",
      "Đáp ứng biên độ của hệ thống và đáp ứng pha của hệ thống",
      "Phổ biên độ của tín hiệu và pha của tín hiệu"
    ],
    "answer": 2,
    "explanation": "$H(e^{j\\omega})$ là đáp ứng tần số của hệ thống; mô-đun $|H(e^{j\\omega})|$ là <b>đáp ứng biên độ</b> và góc $\\phi(\\omega)$ là <b>đáp ứng pha</b> của hệ thống.",
    "trapNote": "Phân biệt rõ chữ $H$ (đáp ứng của HỆ THỐNG) với chữ $X$ (phổ của TÍN HIỆU)!"
  },
  {
    "id": "Q57",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Đề Quá trình 20241 (#06403e)",
    "diagramId": null,
    "question": "Một hệ thống TTBB nhân quả được mô tả bởi phương trình sai phân $y(n) = a\\,y(n - 1) + b\\,x(n)$ ($0 < a < 1$). Đáp ứng tần số $H(e^{j\\omega})$ của hệ thống là:",
    "options": [
      "$H(e^{j\\omega}) = \\frac{b e^{j\\omega}}{e^{j\\omega} + a}$",
      "$H(e^{j\\omega}) = \\frac{b e^{j\\omega}}{e^{j\\omega} - a}$",
      "$H(e^{j\\omega}) = \\frac{b e^{-j\\omega}}{e^{-j\\omega} - a}$",
      "$H(e^{j\\omega}) = \\frac{b e^{-j\\omega}}{e^{-j\\omega} + a}$"
    ],
    "answer": 1,
    "explanation": "Thay $x(n)=e^{j\\omega n},\\ y(n)=H(e^{j\\omega})e^{j\\omega n}$ vào PTSP được $H(e^{j\\omega}) = \\frac{b}{1 - ae^{-j\\omega}}$. Nhân cả tử và mẫu với $e^{+j\\omega}$ ra $\\frac{be^{j\\omega}}{e^{j\\omega} - a}$.",
    "trapNote": "Bẫy kinh điển Kíp 1 & 2: khoanh nhầm $\\frac{be^{-j\\omega}}{e^{-j\\omega}-a}$! Chú ý $1 \\cdot e^{j\\omega} = e^{j\\omega}$, còn $-ae^{-j\\omega}\\cdot e^{j\\omega} = -a$."
  },
  {
    "id": "Q58",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Đề Quá trình 20241 (#71d94a)",
    "diagramId": null,
    "question": "Cho một hệ thống TTBB có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n - 1) + \\delta(n - 4) + 2\\delta(n - 5)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của hệ thống tại $\\omega = \\pi$.",
    "options": [
      "$2$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": 0,
    "explanation": "$H(\\omega) = -2 - e^{-j\\omega} + e^{-j4\\omega} + 2e^{-j5\\omega}$. Thay $\\omega = \\pi$ ($e^{-j\\pi k} = (-1)^k$): $H(\\pi) = -2 - (-1) + 1 + 2(-1) = -2$. Suy ra $|H(\\pi)| = |-2| = 2$.",
    "trapNote": "Đừng quên $e^{-j4\\pi} = +1$, $e^{-j5\\pi} = -1$ và đáp ứng biên độ luôn phải lấy trị tuyệt đối $|{-2}| = 2$."
  },
  {
    "id": "Q59",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "source": "Slide Bài 9 (Trang 7) & Giữa kỳ 20211",
    "diagramId": null,
    "question": "Cho hệ thống TTBB nhân quả có $h(n) = (0.5)^n u(n)$. Đầu ra $y(n)$ ứng với tín hiệu kích thích $x(n) = A e^{j\\frac{\\pi}{2}n}$ là:",
    "options": [
      "$y(n) = \\frac{2}{\\sqrt{3}}A\\,e^{j\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)}$",
      "$y(n) = 2A\\,e^{j\\frac{\\pi}{2}n}$",
      "$y(n) = \\frac{2}{\\sqrt{5}}A\\,e^{j\\left(\\frac{\\pi}{2}n + \\arctan(0.5)\\right)}$",
      "$y(n) = \\frac{2}{\\sqrt{5}}A\\,e^{j\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)}$"
    ],
    "answer": 3,
    "explanation": "$H(\\omega) = \\frac{1}{1 - 0.5e^{-j\\omega}}$. Tại $\\omega = \\pi/2$: $H(\\pi/2) = \\frac{1}{1 + 0.5j} = \\frac{4 - 2j}{5}$. Độ lớn $|H(\\pi/2)| = \\frac{1}{\\sqrt{1 + 0.25}} = \\frac{2}{\\sqrt{5}}$, góc pha $-\\arctan(0.5)$.",
    "trapNote": "Chú ý $e^{-j\\pi/2} = -j$, nên $1 - 0.5(-j) = 1 + 0.5j$ ở mẫu số $\\Rightarrow$ góc pha của $H$ mang dấu TRỪ."
  },
  {
    "id": "Q60",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241 - Câu 24)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB có $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng $y(n)$ của hệ thống với $x(n) = 3\\cos\\left(\\frac{\\pi}{2}n\\right)$ là:",
    "options": [
      "$3\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{3}\\right)$",
      "$6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{6}\\right)$",
      "$6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right)$",
      "$3\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{3}\\right)$"
    ],
    "answer": 2,
    "explanation": "$H(\\omega) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$. Tại $\\omega = \\pi/2$: $H(\\pi/2) = (1+\\sqrt{3}) - (-j) + (-1) = \\sqrt{3} + j = 2e^{j\\pi/6}$. Suy ra $y(n) = 3\\cdot 2\\cos(\\frac{\\pi}{2}n + \\frac{\\pi}{6}) = 6\\cos(\\frac{\\pi}{2}n + \\frac{\\pi}{6})$.",
    "trapNote": "Nhớ $-(-j) = +j$ và $e^{-j\\pi} = -1$ để số $1$ và $-1$ triệt tiêu nhau đẹp đẽ thành $\\sqrt{3} + j$."
  },
  {
    "id": "Q61",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "source": "Mã đề 02 (20241 - Câu 25)",
    "diagramId": null,
    "question": "Vẫn hệ thống $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng $y(n)$ với tín hiệu kích thích $x(n) = 2\\cos(\\pi n)$ là:",
    "options": [
      "$(6 + 2\\sqrt{3})\\cos\\left(\\pi n + \\frac{\\pi}{3}\\right)$",
      "$(6 + 2\\sqrt{3})\\cos(\\pi n)$",
      "$(6 - 2\\sqrt{3})\\cos\\left(\\pi n + \\frac{2\\pi}{3}\\right)$",
      "$(6 - 2\\sqrt{3})\\cos\\left(\\pi n - \\frac{2\\pi}{3}\\right)$"
    ],
    "answer": 1,
    "explanation": "Tại $\\omega = \\pi$: $e^{-j\\pi} = -1,\\ e^{-j2\\pi} = 1 \\Rightarrow H(\\pi) = (1 + \\sqrt{3}) - (-1) + 1 = 3 + \\sqrt{3} > 0$, pha bằng $0$. Do đó $y(n) = 2(3 + \\sqrt{3})\\cos(\\pi n) = (6 + 2\\sqrt{3})\\cos(\\pi n)$.",
    "trapNote": "Số thực dương có góc pha bằng $0$, không bị lệch pha."
  },
  {
    "id": "Q62",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Nâng cao Bài 9 (Bẫy pha π)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB thực có $h(n) = \\delta(n) + 4\\delta(n - 1) + \\delta(n - 2)$ và đầu vào $x(n) = 2\\cos\\left(\\frac{\\pi}{2}n\\right) + 3\\cos(\\pi n)$. Biểu thức đúng của đầu ra $y(n)$ là:",
    "options": [
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) - 6\\cos(\\pi n)$",
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) + 6\\cos(\\pi n)$",
      "$y(n) = 2\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) - 6\\cos(\\pi n)$",
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{2}\\right) + 6\\cos(\\pi n)$"
    ],
    "answer": 0,
    "explanation": "$H(\\omega) = 1 + 4e^{-j\\omega} + e^{-j2\\omega}$. Tại $\\omega=\\pi/2$: $H(\\pi/2) = 1 - 4j - 1 = -4j = 4e^{-j\\pi/2} \\Rightarrow 8\\cos(\\frac{\\pi}{2}n - \\frac{\\pi}{2})$. Tại $\\omega=\\pi$: $H(\\pi) = 1 - 4 + 1 = -2 = 2e^{j\\pi} \\Rightarrow 3\\cdot 2\\cos(\\pi n + \\pi) = -6\\cos(\\pi n)$.",
    "trapNote": "Bẫy kinh điển: khi $H(\\pi) = -2$ (số thực ÂM), biên độ $|H(\\pi)| = 2$ nhưng pha là $\\pi$, nên dấu âm làm đổi dấu $\\cos(\\pi n)$ thành $-6\\cos(\\pi n)$!"
  },
  {
    "id": "Q63",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Slide Bài 9 (Bài tập 1)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB nhân quả $y(n) = 0.8\\,y(n - 1) + b\\,x(n)$. Để biên độ đáp ứng tần số $|H(e^{j\\omega})|$ đạt giá trị tối đa bằng $1$, ta phải chọn $b > 0$ bằng bao nhiêu, và khi đó $|H(e^{j\\pi})|$ bằng mấy?",
    "options": [
      "$b = 0.8$ và $|H(e^{j\\pi})| = \\frac{4}{9}$",
      "$b = 1.8$ và $|H(e^{j\\pi})| = 1$",
      "$b = 0.2$ và $|H(e^{j\\pi})| = 1$",
      "$b = 0.2$ và $|H(e^{j\\pi})| = \\frac{1}{9}$"
    ],
    "answer": 3,
    "explanation": "$|H(\\omega)| = \\frac{b}{\\sqrt{1 - 1.6\\cos\\omega + 0.64}}$ đạt cực đại khi mẫu nhỏ nhất, tức $\\cos\\omega = 1$ ($\\omega = 0$): $|H(0)| = \\frac{b}{1 - 0.8} = 1 \\Rightarrow b = 0.2$. Tại $\\omega = \\pi$: $|H(\\pi)| = \\frac{0.2}{1 + 0.8} = \\frac{1}{9}$.",
    "trapNote": "Khi $\\omega = 0$, mẫu là $1 - a$ (không phải $1 + a$!)."
  },
  {
    "id": "Q64",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Giữa kỳ 20211 (Đề 2 Câu 3 chuyển thể)",
    "diagramId": null,
    "question": "Cho hệ thống TTBB nhân quả có $h(n) = (0.5)^n u(n)$ và tín hiệu đầu vào $x(n) = 10 + 5\\sin\\left(\\frac{\\pi}{2}n\\right) + 20\\cos(\\pi n)$. Đầu ra $y(n)$ của hệ thống là:",
    "options": [
      "$y(n) = 10 + 2\\sqrt{5}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right) + \\frac{40}{3}\\cos(\\pi n)$",
      "$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\frac{\\pi}{2}n + \\arctan(0.5)\\right) + \\frac{40}{3}\\cos(\\pi n)$",
      "$y(n) = 20 + 2\\sqrt{5}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right) + \\frac{40}{3}\\cos(\\pi n)$",
      "$y(n) = 20 + \\frac{5}{\\sqrt{5}}\\sin\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right) + 40\\cos(\\pi n)$"
    ],
    "answer": 2,
    "explanation": "$H(\\omega) = \\frac{1}{1 - 0.5e^{-j\\omega}}$. Tại $\\omega=0$: $H(0) = 2 \\Rightarrow 10\\cdot 2 = 20$. Tại $\\omega=\\pi/2$: $|H(\\pi/2)| = \\frac{2}{\\sqrt{5}},\\ \\theta = -\\arctan(0.5) \\Rightarrow 5\\cdot\\frac{2}{\\sqrt{5}} = 2\\sqrt{5}$. Tại $\\omega=\\pi$: $H(\\pi) = \\frac{1}{1.5} = \\frac{2}{3} \\Rightarrow 20\\cdot\\frac{2}{3} = \\frac{40}{3}$.",
    "trapNote": "Đừng quên nhân thành phần hằng số một chiều $10$ (ứng với $\\omega = 0$) với $H(0) = 2$!"
  },
  {
    "id": "Q65",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "source": "Giữa kỳ 20211 (Đề 1 Câu 4 chuyển thể)",
    "diagramId": "notch_pi_3",
    "question": "Cho hệ thống mô tả bởi phương trình sai phân $y(n) = x(n) - x(n - 1) + x(n - 2)$ có đáp ứng biên độ $|H(e^{j\\omega})|$ như hình vẽ. Nếu tín hiệu đầu vào có tần số lấy mẫu $F_s = 1200\\text{ Hz}$, nhiễu băng hẹp (tone) ở tần số nào sẽ bị hệ thống lọc triệt tiêu hoàn toàn?",
    "options": [
      "$F_{\\text{nhiễu}} = 300\\text{ Hz}$",
      "$F_{\\text{nhiễu}} = 200\\text{ Hz}$",
      "$F_{\\text{nhiễu}} = 600\\text{ Hz}$",
      "$F_{\\text{nhiễu}} = 400\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "$H(e^{j\\omega}) = 1 - e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(2\\cos\\omega - 1)$. Điểm $0$ nằm tại $2\\cos\\omega - 1 = 0 \\iff \\omega = \\pm\\frac{\\pi}{3}$. Quy đổi sang Hz: $F = \\frac{\\omega}{2\\pi}F_s = \\frac{\\pi/3}{2\\pi}\\times 1200 = 200\\text{ Hz}$.",
    "trapNote": "Khi quy đổi $\\omega \\in [0, \\pi]$ sang Hz luôn dùng $F = \\frac{\\omega}{2\\pi} F_s$ (vì $\\omega = \\pi$ ứng với $F_s / 2$, chứ không phải $F_s$!)."
  }
];
