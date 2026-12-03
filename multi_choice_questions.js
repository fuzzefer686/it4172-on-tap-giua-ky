// Bộ 45 câu hỏi Multiple Choice (chọn nhiều đáp án đúng, 5 lựa chọn A-E) cho IT4172 (Bài 1 - Bài 9)
(function (global) {
  "use strict";

  const MULTI_QUESTIONS = [
  {
    "id": "MC01",
    "type": "multi",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 1",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Những phát biểu nào sau đây <b>đúng</b> khi phân biệt các loại tín hiệu trong xử lý tín hiệu số? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Tín hiệu tương tự (analog) liên tục trên cả trục thời gian lẫn trục biên độ",
      "Tín hiệu rời rạc luôn có biên độ chỉ gồm hữu hạn mức rời rạc",
      "Tín hiệu số (digital) rời rạc trên cả hai trục thời gian và biên độ",
      "Tín hiệu lượng tử hóa có biên độ rời rạc nhưng vẫn có thể mang trục thời gian liên tục",
      "Thông tin và tín hiệu là một khái niệm đồng nhất"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "Tín hiệu tương tự liên tục cả thời gian và biên độ; tín hiệu lượng tử hóa có biên độ rời rạc (trên trục thời gian liên tục); tín hiệu số rời rạc trên cả hai trục. Tín hiệu rời rạc nói chung vẫn giữ biên độ thực liên tục.",
    "trapNote": "Đừng gộp nhầm tín hiệu rời rạc (chưa lượng tử hóa) với tín hiệu số (đã lượng tử hóa + mã hóa)."
  },
  {
    "id": "MC02",
    "type": "multi",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "discrete_stem",
      "amp": 3,
      "cycles": 1.5,
      "nMax": 16,
      "xStep": 2,
      "title": "Dãy tín hiệu x(n) theo chỉ số nguyên n (biên độ thực tùy ý)"
    },
    "question": "Quan sát đồ thị tín hiệu $x(n)$ dưới đây (biên độ có thể nhận giá trị thực bất kỳ, không bị làm tròn). Các nhận xét nào sau đây <b>đúng</b> về $x(n)$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Trục thời gian của tín hiệu là rời rạc, chỉ xác định tại các số nguyên $n$",
      "Đây là tín hiệu rời rạc (discrete-time signal)",
      "Đây chắc chắn là tín hiệu số nhị phân",
      "Tín hiệu này là kết quả của khâu lấy mẫu trên tín hiệu tương tự",
      "Tín hiệu vẫn giữ dạng liên tục theo thời gian"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Lấy mẫu trích giá trị tại các thời điểm $t = nT_s$ nên trục thời gian rời rạc tại $n$ nguyên, nhưng biên độ chưa lượng tử hóa $\\implies$ đây là <b>tín hiệu rời rạc</b> sau khâu lấy mẫu.",
    "trapNote": "Muốn thành tín hiệu số còn phải qua khâu lượng tử hóa biên độ và mã hóa."
  },
  {
    "id": "MC03",
    "type": "multi",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "digital_stem",
      "amp": 4,
      "cycles": 2,
      "nMax": 16,
      "xStep": 2,
      "title": "Tín hiệu y(n) với 5 mức lượng tử {-4, -2, 0, 2, 4}"
    },
    "question": "Đồ thị dưới biểu diễn tín hiệu chỉ lấy giá trị tại $n$ nguyên và các mức biên độ nằm đúng trên $5$ vạch $\\{-4, -2, 0, 2, 4\\}$. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Đây là tín hiệu số (digital) vì cả thời gian và biên độ đều rời rạc",
      "Có thể mã hóa $5$ mức biên độ này bằng tối thiểu $3$ bit cho mỗi mẫu",
      "Bước lượng tử giữa hai mức kề nhau trên đồ thị bằng $\\Delta = 2$",
      "Sai số lượng tử hóa luôn bằng $0$ ở mọi tín hiệu tương tự đầu vào",
      "Tín hiệu này chưa trải qua khâu lấy mẫu"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Các mức cách đều $\\Delta = 2$, thời gian $n$ rời rạc $\\implies$ tín hiệu số; $2^2 = 4 < 5 \\le 2^3 = 8$ nên cần tối thiểu $3$ bit/mẫu. Tín hiệu liên tục bất kỳ khi ép về hữu hạn mức vẫn luôn tồn tại sai số lượng tử.",
    "trapNote": "Số bit tối thiểu $b$ thỏa mãn $2^b \\ge L$: với $L = 5$ thì $b = 3$ bit."
  },
  {
    "id": "MC04",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho tín hiệu tương tự $x_a(t) = 3\\cos(100\\pi t) - 2\\sin(320\\pi t) + \\cos(40\\pi t)$. Những tần số lấy mẫu $F_s$ nào sau đây cho phép khôi phục lại <b>chính xác</b> $x_a(t)$ (không bị chồng phổ)? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$F_s = 160\\text{ Hz}$",
      "$F_s = 320\\text{ Hz}$ (lưu ý điều kiện nghiêm ngặt $F_s > 2F_{\\max}$)",
      "$F_s = 400\\text{ Hz}$",
      "$F_s = 500\\text{ Hz}$",
      "$F_s = 640\\text{ Hz}$"
    ],
    "answer": [
      2,
      3,
      4
    ],
    "explanation": "Các tần số thành phần là $F_1 = 50\\text{ Hz}$, $F_2 = 160\\text{ Hz}$, $F_3 = 20\\text{ Hz} \\implies F_{\\max} = 160\\text{ Hz}$. Định lý lấy mẫu đòi hỏi $F_s > 2F_{\\max} = 320\\text{ Hz}$, nên chỉ $400, 500, 640\\text{ Hz}$ thỏa mãn không chồng phổ.",
    "trapNote": "Ngay tại biên $F_s = 2F_{\\max} = 320\\text{ Hz}$, thành phần $\\sin(320\\pi t) = \\sin(\\pi n) \\equiv 0$ mất sạch biên độ nếu lấy mẫu không lệch pha, nên chuẩn chặt chẽ là $F_s > 320\\text{ Hz}$."
  },
  {
    "id": "MC05",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Khi lấy mẫu tín hiệu tương tự $x_a(t) = \\cos(2\\pi F t)$ ở tần số $F_s = 1000\\text{ Hz}$, những giá trị tần số $F$ nào dưới đây tạo ra <b>cùng một dãy mẫu rời rạc</b> với tín hiệu $F_0 = 150\\text{ Hz}$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$F = 850\\text{ Hz}$",
      "$F = 650\\text{ Hz}$",
      "$F = 1150\\text{ Hz}$",
      "$F = 1850\\text{ Hz}$",
      "$F = 1350\\text{ Hz}$"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "Vì hàm $\\cos$ chẵn, các tần số gây trùng mẫu có dạng $F = k F_s \\pm 150$ ($k \\in \\mathbb{Z}$). Với $k=1$: $1000 - 150 = 850\\text{ Hz}$ và $1000 + 150 = 1150\\text{ Hz}$. Với $k=2$: $2000 - 150 = 1850\\text{ Hz}$. ($650, 1350\\text{ Hz}$ tạo ra dãy ứng với $350\\text{ Hz}$).",
    "trapNote": "Họ trùng mẫu của $\\cos$ là $kF_s \\pm F_0$, còn $650 = 1000 - 350$ thuộc nhóm $350\\text{ Hz}$."
  },
  {
    "id": "MC06",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Xét bộ ADC lượng tử hóa đều có $b$ bit trên dải điện áp $[-V_{\\text{ref}},\\ +V_{\\text{ref}}]$ (với sóng sin toàn thang). Những phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Số mức lượng tử của bộ ADC là $L = 2^b$",
      "Khi tăng thêm $2$ bit phân giải, bước lượng tử $\\Delta$ giảm đi $4$ lần",
      "Khi tăng thêm $2$ bit phân giải, $\\mathrm{SQNR}$ tăng thêm khoảng $12.04\\text{ dB}$",
      "Nếu tăng thêm $1$ bit, công suất nhiễu lượng tử trung bình chỉ giảm $2$ lần",
      "Bước lượng tử là $\\Delta = \\frac{V_{\\text{ref}}}{2^b}$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Số mức $L = 2^b$, tăng $2$ bit làm $\\Delta$ giảm $2^2 = 4$ lần và $\\mathrm{SQNR}$ tăng $2 \\times 6.02 = 12.04\\text{ dB}$. Do công suất nhiễu $\\sigma_e^2 = \\Delta^2/12$, tăng $1$ bit làm nhiễu giảm $4$ lần (không phải $2$ lần), và dải $[-V_{\\text{ref}}, +V_{\\text{ref}}]$ có bề rộng $2V_{\\text{ref}}$ nên $\\Delta = \\frac{2V_{\\text{ref}}}{2^b}$.",
    "trapNote": "Nhớ đủ hệ số $2$ của dải lưỡng cực $[-V_{\\text{ref}}, +V_{\\text{ref}}]$ và bình phương $\\Delta^2$ trong công suất nhiễu."
  },
  {
    "id": "MC07",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.125,
      "amp": 5,
      "nMax": 16,
      "xStep": 2,
      "title": "Dãy x(n) = A cos(ω₀n) khi lấy mẫu với Fs = 800 Hz"
    },
    "question": "Đồ thị dưới đây biểu diễn tín hiệu $x(n) = A\\cos(\\omega_0 n)$ thu được khi lấy mẫu tín hiệu tương tự ($F < F_s/2$) ở $F_s = 800\\text{ Hz}$. Những thông số nào sau đây <b>đúng</b> cho dãy $x(n)$ này? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Biên độ đỉnh $A = 5$",
      "Chu kỳ cơ bản của dãy là $N_0 = 8$ mẫu",
      "Tần số góc rời rạc $\\omega_0 = \\frac{\\pi}{4}\\text{ rad/mẫu}$",
      "Tần số chuẩn hóa $f_0 = 0.25$ chu kỳ/mẫu",
      "Tần số tương tự gốc $F = 200\\text{ Hz}$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Đỉnh tại $n=0$ và $n=8$ đều bằng $5 \\implies A = 5,\\ N_0 = 8$ mẫu. Suy ra $\\omega_0 = \\frac{2\\pi}{8} = \\frac{\\pi}{4}\\text{ rad/mẫu}$, $f_0 = \\frac{1}{8} = 0.125$, và $F = f_0 F_s = 100\\text{ Hz}$ (nên $200\\text{ Hz}$ là sai).",
    "trapNote": "Kiểm từng đại lượng $A, N_0, \\omega_0, f_0, F$; không đọc nhầm $f_0$ hoặc $F$ gấp đôi."
  },
  {
    "id": "MC08",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.15,
      "overlayF": 1.15,
      "amp": 4,
      "nMax": 20,
      "xStep": 2,
      "title": "Dãy sin rời rạc tại Fs = 200 Hz (đường mờ 30 Hz, đường cam 230 Hz)"
    },
    "question": "Đồ thị dưới đây lấy mẫu ở $F_s = 200\\text{ Hz}$ cho ra dãy các chấm tròn trùng với đường cong băng gốc $4\\sin(2\\pi \\cdot 30t)$. Hỏi những sóng tương tự $x_a(t) = 4\\sin(2\\pi F t)$ với tần số $F$ nào dưới đây sẽ tạo ra <b>đúng hệt</b> các điểm mẫu tròn (kể cả dấu) như hình? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$F = 30\\text{ Hz}$",
      "$F = 170\\text{ Hz}$",
      "$F = 230\\text{ Hz}$",
      "$F = 430\\text{ Hz}$",
      "$F = 370\\text{ Hz}$"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "Vì là hàm $\\sin(2\\pi Ft)$ giữ nguyên dấu tại $n=1$: tần số phải có dạng $F = k F_s + 30 = 200k + 30$, gồm $30, 230, 430\\text{ Hz}\\dots$ Các tần số $170 = 200-30$ và $370 = 400-30$ cho kết quả $-4\\sin(\\dots)$ bị ngược dấu.",
    "trapNote": "Hàm $\\sin$ chỉ giữ dấu khi cộng $+F_0$ ($kF_s + F_0$), còn $kF_s - F_0$ luôn lật dấu!"
  },
  {
    "id": "MC09",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.08333333333333333,
      "amp": 2,
      "nMax": 24,
      "xStep": 2,
      "title": "Tín hiệu sin lấy mẫu ở Fs = 1200 Hz (n = 0..24)"
    },
    "question": "Dãy mẫu bên dưới thu được khi lấy mẫu tín hiệu sin $F < F_s/2$ với $F_s = 1200\\text{ Hz}$. Các phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Dãy lặp lại đúng $2$ chu kỳ trong đoạn $n \\in [0, 24]$",
      "Chu kỳ thời gian tương tự của tín hiệu gốc là $T_0 = 10\\text{ ms}$",
      "Tần số góc rời rạc $\\omega_0 = \\frac{\\pi}{12}$ rad/mẫu",
      "Tần số tương tự gốc $F = 100\\text{ Hz}$",
      "Biên độ đỉnh của tín hiệu bằng $4$"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Trong $[0, 24]$ có $2$ chu kỳ trọn vẹn $\\implies N_0 = 12$ mẫu. Suy ra $F = \\frac{1200}{12} = 100\\text{ Hz}$, chu kỳ thời gian $T_0 = \\frac{1}{100} = 0.01\\text{ s} = 10\\text{ ms}$. Còn $\\omega_0 = \\frac{2\\pi}{12} = \\frac{\\pi}{6}$ (nên $\\pi/12$ sai) và biên độ là $2$.",
    "trapNote": "Nhớ $\\omega_0 = 2\\pi/N_0$, không phải $\\pi/N_0$!"
  },
  {
    "id": "MC10",
    "type": "multi",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": -0.2,
      "amp": 5,
      "nMax": 15,
      "xStep": 1,
      "title": "Dãy mẫu từ x_a(t) = 5 sin(2πFt) ở Fs = 500 Hz (lưu ý giá trị tại n = 1 âm)"
    },
    "question": "Lấy mẫu $x_a(t) = 5\\sin(2\\pi F t)$ ($F > 0$) ở $F_s = 500\\text{ Hz}$ thu được đồ thị dưới đây (giá trị tại $n = 1$ âm, chu kỳ $N_0 = 5$ mẫu). Các tần số $F$ nào dưới đây có thể là tín hiệu gốc? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$F = 100\\text{ Hz}$",
      "$F = 400\\text{ Hz}$",
      "$F = 600\\text{ Hz}$",
      "$F = 900\\text{ Hz}$",
      "$F = 1100\\text{ Hz}$"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Chu kỳ $N_0 = 5 \\implies f_{\\text{gốc}} = 0.2$ ứng với $100\\text{ Hz}$. Vì tại $n=1$ mẫu bị ÂM (tức dãy thu được là $-5\\sin(2\\pi \\cdot 100 \\frac{n}{500})$), tần số gốc $F$ phải nằm ở $kF_s - 100$: với $k=1$ được $400\\text{ Hz}$; với $k=2$ được $900\\text{ Hz}$.",
    "trapNote": "Giá trị tại $n=1$ âm chứng tỏ hàm $\\sin$ đã bị gập dấu qua $kF_s - 100$!"
  },
  {
    "id": "MC11",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Những biểu thức nào sau đây cùng biểu diễn tín hiệu $x(n) = \\{2,\\ 2,\\ \\underset{\\uparrow}{2},\\ 0,\\ 0,\\ \\dots\\}$ ($x(-2)=x(-1)=x(0)=2$, bằng $0$ ở mọi $n$ khác)? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$x(n) = 2\\,[u(n + 2) - u(n - 1)]$",
      "$x(n) = 2\\,[\\delta(n + 2) + \\delta(n + 1) + \\delta(n)]$",
      "$x(n) = 2\\,\\mathrm{rect}_3(n + 2)$",
      "$x(n) = 2\\,\\mathrm{rect}_3(n - 2)$",
      "$x(n) = 2\\,[u(n + 2) - u(n)]$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$u(n+2) - u(n-1)$ giữ $n \\in \\{-2, -1, 0\\}$ (vì $u(n-1)$ triệt tiêu từ $n=1$). $\\mathrm{rect}_3(n+2)$ bắt đầu tại $n+2=0 \\iff n=-2$ dài $3$ mẫu ($-2,-1,0$). Tương tự tổng $3$ xung $\\delta(n+2)+\\delta(n+1)+\\delta(n)$ cho đúng $3$ mẫu đó.",
    "trapNote": "Cẩn thận $\\mathrm{rect}_3(n - 2)$ lại nằm ở $\\{2, 3, 4\\}$, còn $u(n+2)-u(n)$ chỉ có $2$ mẫu $\\{-2, -1\\}$."
  },
  {
    "id": "MC12",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Trong các tín hiệu rời rạc dưới đây, những tín hiệu nào là <b>tín hiệu năng lượng</b> ($0 < E < \\infty,\\ P = 0$)? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$x_1(n) = (0.7)^n u(n)$",
      "$x_2(n) = 4\\cos\\left(\\frac{\\pi}{4}n\\right)$",
      "$x_3(n) = (-0.5)^{|n|}$",
      "$x_4(n) = 5\\mathrm{rect}_4(n - 1)$",
      "$x_5(n) = 2u(n)$"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "$x_1(n)$ có $E = \\frac{1}{1-0.49} < \\infty$; $x_3(n)$ đối xứng hai phía giảm mũ có $E = 1 + 2\\cdot\\frac{0.25}{0.75} = \\frac{5}{3} < \\infty$; $x_4(n)$ hữu hạn $4$ mẫu có $E = 4\\cdot 25 = 100 < \\infty$. Còn $x_2, x_5$ là tín hiệu công suất ($E=\\infty$, $P$ hữu hạn khác $0$).",
    "trapNote": "Tín hiệu hữu hạn chiều dài hoặc tắt nhanh về $0$ khi $|n|\\to\\infty$ là tín hiệu năng lượng; tín hiệu tuần hoàn hoặc hằng số trên nửa trục là tín hiệu công suất."
  },
  {
    "id": "MC13",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho tín hiệu thực bất kỳ $x(n)$ được tách thành phần chẵn $x_e(n) = \\frac{x(n)+x(-n)}{2}$ và phần lẻ $x_o(n) = \\frac{x(n)-x(-n)}{2}$. Những tính chất nào sau đây <b>luôn đúng</b> với mọi $x(n)$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$x_o(0) = 0$ và $x_e(0) = x(0)$",
      "$\\sum_{n=-\\infty}^{\\infty} x_e(n)\\,x_o(n) = 0$ (nếu các tổng hội tụ)",
      "Năng lượng $E_x = E_{x_e} + E_{x_o}$",
      "Nếu $x(n)$ nhân quả ($x(n) = 0$ với $n < 0$), thì $x_e(n)$ và $x_o(n)$ cũng bằng $0$ với mọi $n < 0$",
      "Nếu $x(n) = 0$ với $n < 0$ thì với mọi $n > 0$ ta luôn có $x(n) = x_e(n)$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Tại $n=0$: $x_o(0)=0, x_e(0)=x(0)$. Vì tích $x_e(n)x_o(n)$ là hàm lẻ nên tổng toàn trục triệt tiêu bằng $0$, dẫn tới $E_x = E_{x_e} + E_{x_o}$. Khi $x(n)$ nhân quả, phần chẵn/lẻ phải phản chiếu sang cả $n < 0$ (chỉ $x(n)=2x_e(n)$ với $n>0$).",
    "trapNote": "Thành phần chẵn/lẻ của tín hiệu nhân quả luôn khác $0$ ở cả miền $n < 0$ (trừ phi $x(n)$ chỉ nằm tại $n=0$)."
  },
  {
    "id": "MC14",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": 1,
        "-1": 3,
        "0": 2,
        "1": -1,
        "2": 3
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -2,
      "yMax": 4,
      "yStep": 1,
      "title": "Đồ thị tín hiệu rời rạc x(n) trên [-3, 3]",
      "showValues": true
    },
    "question": "Quan sát đồ thị $x(n)$ dưới đây (bằng $0$ ngoài $[-2, 2]$). Những kết luận nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Năng lượng toàn phần của tín hiệu là $E_x = 24$",
      "$x(n)$ là tín hiệu chẵn vì $x(-2) = x(2)$",
      "Thành phần chẵn tại $n = 1$ bằng $x_e(1) = 1$",
      "Thành phần lẻ tại $n = 2$ bằng $x_o(2) = 1$",
      "$x(-1) + x(1) = 4$"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "Tính năng lượng: $1^2 + 3^2 + 2^2 + (-1)^2 + 3^2 = 24$. Thành phần chẵn $x_e(1) = \\frac{x(1)+x(-1)}{2} = \\frac{-1+3}{2} = 1$; phần lẻ $x_o(2) = \\frac{x(2)-x(-2)}{2} = \\frac{3-1}{2} = 1$. Do $x(-2)=1 \\neq x(2)=3$ và $x(-1)=3 \\neq x(1)=-1$ nên $x(n)$ không chẵn.",
    "trapNote": "Cẩn thận tính cộng/trừ đúng cặp $x(k)$ và $x(-k)$ khi tách chẵn/lẻ."
  },
  {
    "id": "MC15",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-1": 2,
        "0": -1,
        "1": 4,
        "2": 1
      },
      "yMap": {
        "0": 1,
        "1": 4,
        "2": -1,
        "3": 2
      },
      "nMin": -2,
      "nMax": 5,
      "yMin": -2,
      "yMax": 5,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu y(n)",
      "showValues": true
    },
    "question": "Từ hai đồ thị $x(n)$ và $y(n)$ dưới đây, những nhận xét nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Biểu thức đúng là $y(n) = x(2 - n)$",
      "Năng lượng $E_y = E_x = 22$",
      "$y(n)$ có thể tạo bằng cách dịch $x(n)$ sang phải $2$ bước thành $x(n-2)$ rồi đảo thời gian",
      "Tổng mẫu $\\sum y(n) = \\sum x(n) = 6$",
      "Tại $n = 1$, ta có $y(1) = x(-1) = 2$"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Thử từng điểm: $y(0)=x(2)=1$, $y(1)=x(1)=4$, $y(2)=x(0)=-1$, $y(3)=x(-1)=2 \\implies y(n)=x(2-n)$. Phép dịch & đảo không làm mất mẫu nên $E_y = E_x = 2^2+(-1)^2+4^2+1^2 = 22$ và $\\sum y = \\sum x = 6$. Lưu ý nếu dịch phải thành $x(n-2)$ rồi đảo $n \\to -n$ sẽ ra $x(-n-2) \\neq x(2-n)$.",
    "trapNote": "Thứ tự dịch rồi đảo dễ gây nhầm giữa $x(2-n)$ và $x(-n-2)$!"
  },
  {
    "id": "MC16",
    "type": "multi",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-2": 3,
        "-1": 5,
        "0": -2,
        "1": 4,
        "2": 1,
        "3": 6
      },
      "yMap": {
        "-1": 3,
        "0": -2,
        "1": 1
      },
      "nMin": -3,
      "nMax": 4,
      "yMin": -3,
      "yMax": 7,
      "yStep": 1,
      "xTitle": "Tín hiệu gốc x(n)",
      "yTitle": "Tín hiệu nén y(n)",
      "showValues": true
    },
    "question": "Cho $x(n)$ và $y(n)$ trên hai đồ thị dưới đây. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$y(n) = x(2n)$",
      "Năng lượng của $y(n)$ đúng bằng một nửa năng lượng của $x(n)$",
      "Tất cả các mẫu có chỉ số $n$ lẻ của $x(n)$ đều không xuất hiện trong $y(n)$",
      "Nếu khôi phục ngược lại từ $y(n)$ bằng chèn $0$, ta lấy lại được đúng hệt $x(n)$ ban đầu",
      "$y(-1) + y(0) + y(1) = 2$"
    ],
    "answer": [
      0,
      2,
      4
    ],
    "explanation": "Kiểm tra: $y(-1)=x(-2)=3$, $y(0)=x(0)=-2$, $y(1)=x(2)=1 \\implies y(n)=x(2n)$, tổng bằng $3-2+1=2$. Các mẫu lẻ của $x$ bị loại bỏ hoàn toàn nên không thể khôi phục nguyên bản nếu chỉ chèn $0$, và $E_y = 9+4+1 = 14 \\neq E_x/2 = 91/2$.",
    "trapNote": "Nén $x(2n)$ trong thời gian rời rạc làm mất dữ liệu tại các chỉ số lẻ."
  },
  {
    "id": "MC17",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Trong các hệ thống rời rạc sau, những hệ thống nào vừa <b>tuyến tính</b> vừa <b>bất biến theo thời gian</b> (TTBB / LTI)? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$y_1(n) = 3x(n) - 2x(n - 2)$",
      "$y_2(n) = x(n) + 1$",
      "$y_3(n) = \\frac{1}{2}[x(n + 1) + x(n - 1)]$",
      "$y_4(n) = n\\,x(n)$",
      "$y_5(n) = x(2n)$"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Chỉ $y_1$ và $y_3$ là tổ hợp tuyến tính với hệ số hằng của các phiên bản dịch nguyên của $x(n)$, nên vừa tuyến tính vừa bất biến. $y_2$ phi tuyến (có $+1$), còn $y_4$ và $y_5$ tuyến tính nhưng biến đổi theo thời gian.",
    "trapNote": "Chỉ cần xuất hiện hằng số cộng độc lập ($+1$), hàm của $n$, hoặc co giãn trục $x(2n)$ là hệ không còn là TTBB."
  },
  {
    "id": "MC18",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho $x(n) = 2\\delta(n) - \\delta(n-1) + 3\\delta(n-2)$ và hệ TTBB có đáp ứng xung $h(n) = \\delta(n+1) + 2\\delta(n) + \\delta(n-1)$. Xét đầu ra $y(n) = x(n) * h(n)$, những kết quả nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Giá trị đầu ra tại $n = -1$ bằng $y(-1) = 2$",
      "Giá trị đầu ra tại $n = 1$ bằng $y(1) = 3$",
      "Tổng tất cả các mẫu đầu ra $\\sum_{n=-\\infty}^{\\infty} y(n) = 16$",
      "Hệ số tại $n = 2$ bằng $y(2) = 6$",
      "Tổng số mẫu từ điểm bắt đầu đến điểm kết thúc của $y(n)$ là $4$ mẫu"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Nhân đa thức $(2 - z^{-1} + 3z^{-2})(z^{+1} + 2 + z^{-1}) = 2z^{+1} + 3 + 3z^{-1} + 5z^{-2} + 3z^{-3}$. Do đó $y(-1)=2, y(1)=3, y(2)=5$ (chứ không phải $6$), tổng $2+3+3+5+3 = 4\\times 4 = 16$, chiều dài là $3 + 3 - 1 = 5$ mẫu ($n=-1..3$).",
    "trapNote": "Công thức chiều dài tích chập hữu hạn: $L_y = L_x + L_h - 1 = 3 + 3 - 1 = 5$."
  },
  {
    "id": "MC19",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hai hệ thống TTBB có đáp ứng xung $h_1(n)$ và $h_2(n)$. Những phát biểu nào sau đây <b>đúng</b> về phép ghép nối hai hệ thống? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Khi mắc nối tiếp hai hệ, đáp ứng xung tương đương là $h(n) = h_1(n) * h_2(n)$",
      "Nếu đổi thứ tự hai khối TTBB mắc nối tiếp ($h_1 \\to h_2$ thành $h_2 \\to h_1$), đáp ứng tổng thể $y(n)$ không đổi",
      "Khi mắc song song hai hệ với bộ cộng dấu $+$, đáp ứng xung tương đương là $h(n) = h_1(n) * h_2(n)$",
      "Khi mắc song song với bộ cộng dấu $+$, đáp ứng xung tương đương là $h(n) = h_1(n) + h_2(n)$",
      "Nếu $h_2(n) = \\delta(n - 3)$ mắc nối tiếp sau $h_1(n)$, thì $h(n) = h_1(n + 3)$"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Nối tiếp tương ứng tổng chập và có tính giao hoán ($h_1 * h_2 = h_2 * h_1$); song song cộng cho $h_1 + h_2$. Chập với $\\delta(n - 3)$ cho $h_1(n - 3)$ chứ không phải $h_1(n + 3)$.",
    "trapNote": "Tính giao hoán chỉ đúng khi cả hai hệ đều là TTBB!"
  },
  {
    "id": "MC20",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-1": 1,
        "0": 2,
        "1": -1
      },
      "yMap": {
        "0": 3,
        "1": 1,
        "2": -2
      },
      "nMin": -2,
      "nMax": 4,
      "yMin": -3,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu vào x(n)",
      "yTitle": "Đáp ứng xung h(n)",
      "xLabelY": "x(n)",
      "yLabelY": "h(n)",
      "showValues": true
    },
    "question": "Từ đồ thị $x(n)$ và $h(n)$ dưới đây, tính tích chập $y(n) = x(n) * h(n)$. Những phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$y(-1) = 3$",
      "$y(0) = 7$",
      "$y(1) = -3$",
      "$\\sum_{n=-\\infty}^{\\infty} y(n) = 8$",
      "Mẫu khác $0$ cuối cùng của $y(n)$ nằm tại $n = 4$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$x = \\{1, 2, -1\\}$ tại $n=-1,0,1$; $h = \\{3, 1, -2\\}$ tại $n=0,1,2$. Nhân $(z^{+1}+2-z^{-1})(3+z^{-1}-2z^{-2}) = 3z^{+1} + 7 - 3z^{-1} - 5z^{-2} + 2z^{-3} \\implies y(-1)=3,\\ y(0)=7,\\ y(1)=-3$. Tổng $\\sum y = 2 \\times 2 = 4$, mẫu cuối ở $1 + 2 = 3$.",
    "trapNote": "Kiểm tra nhanh tổng: $(1+2-1)(3+1-2) = 4$, khớp $3+7-3-5+2=4$."
  },
  {
    "id": "MC21",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "series_then_parallel",
      "labels": [
        "h₁(n)",
        "h₂(n)",
        "h₃(n)"
      ]
    },
    "question": "Cho 3 hệ TTBB mắc theo sơ đồ bên dưới với $h_1(n) = \\delta(n)+\\delta(n-1)$, $h_2(n) = \\delta(n)-2\\delta(n-1)$, $h_3(n) = \\delta(n)+3\\delta(n-1)$. Những kết luận nào sau đây <b>đúng</b> về hệ tương đương $h(n)$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$h(n) = 2\\delta(n) + 3\\delta(n - 1) + \\delta(n - 2)$",
      "Đáp ứng xung toàn hệ kéo dài $3$ mẫu ($n = 0, 1, 2$)",
      "Hệ tương đương nhân quả và ổn định BIBO",
      "Khi đưa xung bước $x(n) = u(n)$ vào, giá trị $y(2) = 5$",
      "Công thức rút gọn là $h(n) = h_1(n) * h_2(n) + h_3(n)$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Sơ đồ tương ứng $h = h_1 * (h_2 + h_3) = (1 + z^{-1})(2 + z^{-1}) = 2 + 3z^{-1} + z^{-2}$ (kéo dài $n=0,1,2$, nhân quả và FIR nên luôn ổn định BIBO). Khi $x=u(n)$, $y(2) = 2 + 3 + 1 = 6 \\neq 5$.",
    "trapNote": "Khối $h_1$ nối tiếp trước toàn nhánh song song $(h_2 + h_3)$, tức nhân với cả tổng."
  },
  {
    "id": "MC22",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "parallel_2_sub",
      "labels": [
        "h₁(n)",
        "h₂(n)"
      ]
    },
    "question": "Cho hai hệ thống ghép theo sơ đồ trừ $y = y_1 - y_2$ với $h_1(n) = \\delta(n) + 3\\delta(n-1) - \\delta(n-2)$ và $h_2(n) = \\mathrm{rect}_3(n)$. Những phát biểu nào <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$h(n) = 2\\delta(n - 1) - 2\\delta(n - 2)$",
      "$h(0) = 0$",
      "Khi đưa đầu vào hằng số $x(n) = 5$ với mọi $n$, đầu ra luôn bằng $y(n) = 0$",
      "Độ đo tổng tuyệt đối $\\sum |h(n)| = 0$",
      "Hệ tương đương là bộ lọc thông thấp cho DC đi qua nguyên vẹn"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$h(n) = h_1(n) - h_2(n) = (1-1)\\delta(n) + (3-1)\\delta(n-1) + (-1-1)\\delta(n-2) = 2\\delta(n-1) - 2\\delta(n-2)$. Do tổng $h(0)+h(1)+h(2) = 0$, đầu vào hằng $x(n)=5$ cho $y(n) = 5(2-2) = 0$ (chặn DC). Tổng tuyệt đối bằng $|2|+|-2| = 4$.",
    "trapNote": "Tổng đại số $\\sum h(n) = 0$ khác với tổng trị tuyệt đối $\\sum |h(n)| = 4$!"
  },
  {
    "id": "MC23",
    "type": "multi",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "four_block_mix",
      "labels": [
        "h₁(n)",
        "h₂(n)",
        "h₃(n)",
        "h₄(n)"
      ]
    },
    "question": "Cho sơ đồ 4 khối TTBB với $h_1(n)=\\delta(n+1)$, $h_2(n)=\\delta(n)+\\delta(n-1)$, $h_3(n)=\\delta(n)-\\delta(n-1)$, $h_4(n)=\\mathrm{rect}_2(n)$. Những giá trị và nhận xét nào sau đây <b>đúng</b> cho đáp ứng xung toàn hệ $h(n)$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Hệ toàn cục là không nhân quả vì $h(-1) = 1 \\neq 0$",
      "$h(0) = 3$ và $h(1) = 1$",
      "$h(2) = -1$",
      "$h(0) = 2$ và $h(2) = 1$",
      "Hệ không ổn định BIBO vì có mẫu tại $n = -1$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$h_1 * h_2 = z^{+1} + 1$; cộng $h_3 = 1 - z^{-1}$ được $h_{123} = z^{+1} + 2 - z^{-1}$. Nhân $h_4 = 1 + z^{-1}$: $(z^{+1} + 2 - z^{-1})(1 + z^{-1}) = z^{+1} + 3 + z^{-1} - z^{-2} \\implies h(-1)=1, h(0)=3, h(1)=1, h(2)=-1$. Dù không nhân quả, hệ chỉ có $4$ mẫu hữu hạn nên vẫn <b>ổn định BIBO</b>.",
    "trapNote": "Không nhân quả không đồng nghĩa với mất ổn định BIBO!"
  },
  {
    "id": "MC24",
    "type": "multi",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Những hệ thống rời rạc nào dưới đây có tính chất <b>nhân quả</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$y_1(n) = x(n) - 3x(n - 1) + 2x(n - 4)$",
      "$y_2(n) = x(n + 1) - x(n)$",
      "$y_3(n) = x(n)\\,u(n)$",
      "$y_4(n) = x(n^2)$",
      "$h_5(n) = (0.6)^n u(n - 2)$ (hệ TTBB)"
    ],
    "answer": [
      0,
      2,
      4
    ],
    "explanation": "$y_1$ chỉ phụ thuộc $n, n-1, n-4 \\le n$; $y_3$ chỉ lấy $x(n)$ tại $n \\ge 0$; $h_5(n) = 0$ với $n < 2$ nên bằng $0$ với mọi $n < 0$. Ngược lại $y_2$ dùng $x(n+1)$ (tương lai) và $y_4$ tại $n = -2$ dùng $x(4)$ (tương lai).",
    "trapNote": "Kiểm tra $y(n^2)$ tại $n$ âm: $y(-2) = x(4)$ với $4 > -2$ nên KHÔNG nhân quả!"
  },
  {
    "id": "MC25",
    "type": "multi",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Những hệ thống TTBB nào dưới đây <b>ổn định BIBO</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$h_1(n) = (-0.8)^n u(n)$",
      "$h_2(n) = u(n) - u(n - 10)$",
      "$h_3(n) = 2^n u(-n - 1)$",
      "$h_4(n) = \\frac{1}{n + 1} u(n)$",
      "$y_5(n) - 1.1\\,y_5(n - 1) = x(n)$ (hệ nhân quả)"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$h_1$ hội tụ ($\\sum 0.8^n = 5$); $h_2$ có $10$ mẫu hữu hạn ($S=10$); $h_3$ khi $n\\le -1$ là $(1/2)^{|n|}$ hội tụ ($S = 1$). Chuỗi điều hòa $\\sum \\frac{1}{n+1}$ phân kỳ nên $h_4$ không ổn định; $y_5$ nhân quả có cực $|a|=1.1 > 1$ không ổn định.",
    "trapNote": "Chuỗi $\\frac{1}{n+1}u(n)$ có $h(n) \\to 0$ khi $n \\to \\infty$ nhưng tổng $\\sum |h(n)| = \\infty$, nên vẫn không ổn định BIBO!"
  },
  {
    "id": "MC26",
    "type": "multi",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ TTBB có đáp ứng xung hai phía $h(n) = (0.5)^n u(n) + 4^n u(-n - 1)$. Các phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Hệ thống không nhân quả vì $h(-1) = 1/4 \\neq 0$",
      "Hệ thống ổn định BIBO",
      "Tổng trị tuyệt đối $S = \\sum_{n=-\\infty}^{\\infty} |h(n)| = \\frac{7}{3}$",
      "Hệ thống không ổn định BIBO do cơ số $4 > 1$",
      "Tổng trị tuyệt đối $S = \\frac{5}{3}$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Tại $n \\le -1$, $4^n = (1/4)^{-n}$ giảm nhanh về $0$, nên $S = \\sum_{n=0}^{\\infty} (0.5)^n + \\sum_{m=1}^{\\infty} (1/4)^m = 2 + \\frac{1/4}{3/4} = \\frac{7}{3} < \\infty$. Vậy hệ không nhân quả nhưng <b>ổn định BIBO</b>.",
    "trapNote": "Đoạn $u(-n-1)$ bắt đầu từ $m = -n = 1$ (không tính $m=0$ lần thứ hai)."
  },
  {
    "id": "MC27",
    "type": "multi",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": 0.25,
        "-1": -0.5,
        "0": 1,
        "1": 2,
        "2": -1
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -1.5,
      "yMax": 2.5,
      "yStep": 0.5,
      "title": "Đáp ứng xung h(n) (bằng 0 ngoài [-2, 2])",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Quan sát đồ thị đáp ứng xung $h(n)$ dưới đây (bằng $0$ ngoài đoạn $[-2, 2]$). Những nhận xét nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Hệ thống không nhân quả (và cũng không phản nhân quả)",
      "Hệ thống ổn định BIBO",
      "Tổng trị tuyệt đối $S = \\sum |h(n)| = 4.75$",
      "Nếu $|x(n)| \\le 2$ với mọi $n$, biên độ đầu ra có thể vượt quá $10$ tại một số $n$",
      "Tổng trị tuyệt đối $S = 1.75$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Vì $h(n)$ khác $0$ ở cả $n < 0$ lẫn $n > 0$ nên hệ không nhân quả và không phản nhân quả. Độ đo ổn định $S = 0.25 + 0.5 + 1 + 2 + 1 = 4.75 < \\infty$ nên hệ ổn định BIBO, và $|y(n)| \\le M_x \\cdot S = 2 \\times 4.75 = 9.5 < 10$.",
    "trapNote": "Cận trên chặt của đầu ra khi $|x(n)| \\le M_x$ là $M_x \\sum |h(n)|$."
  },
  {
    "id": "MC28",
    "type": "multi",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        3,
        -1
      ],
      "fb": [
        0.5
      ]
    },
    "question": "Cho hệ thống TTBB nhân quả thực hiện theo sơ đồ khối bên dưới. Những phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Phương trình sai phân của hệ là $y(n) - 0.5y(n - 1) = 3x(n) - x(n - 1)$",
      "Hệ thống ổn định BIBO vì hệ số hồi tiếp thỏa mãn $|0.5| < 1$",
      "Đáp ứng xung tại $n = 0$ và $n = 1$ lần lượt là $h(0) = 3,\\ h(1) = 0.5$",
      "Hệ thống thuộc loại không truy hồi (FIR)",
      "Hệ không ổn định BIBO vì có vòng lặp hồi tiếp"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Từ sơ đồ đọc ngay $y(n) = 3x(n) - x(n-1) + 0.5y(n-1) \\iff y(n) - 0.5y(n-1) = 3x(n) - x(n-1)$ (hệ IIR bậc $1$). Vì $|a| = 0.5 < 1$ nên hệ ổn định BIBO. Thử $x(n) = \\delta(n)$: $h(0)=3,\\ h(1) = -1 + 0.5(3) = 0.5$.",
    "trapNote": "Hệ IIR vẫn hoàn toàn ổn định BIBO miễn là cực nằm trong vòng tròn đơn vị (bậc 1: $|a| < 1$)."
  },
  {
    "id": "MC29",
    "type": "multi",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 6",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống nhân quả mô tả bởi phương trình sai phân $y(n) + 0.4y(n - 1) - 0.1y(n - 2) = 2x(n) - x(n - 2) + 5x(n - 3)$. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Đây là hệ thống truy hồi (IIR) bậc $3$",
      "Thực hiện theo Dạng trực tiếp I cần tối thiểu $5$ phần tử trễ $D$",
      "Thực hiện theo Dạng trực tiếp II (chuẩn tắc) cần tối thiểu $3$ phần tử trễ $D$",
      "Hệ thống luôn có đáp ứng xung hữu hạn chiều dài $4$ mẫu",
      "Giá trị đáp ứng xung tại $n = 0$ là $h(0) = 1$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Hệ chứa $y(n-1), y(n-2)$ nên là IIR; bậc $\\max(N, M) = \\max(2, 3) = 3$. Dạng I tốn $M + N = 3 + 2 = 5$ trễ; Dạng II tốn $\\max(M, N) = 3$ trễ. Khi $x(n)=\\delta(n)$, $h(0) = 2$ (không phải $1$).",
    "trapNote": "Đếm trễ Dạng II theo $\\max(M, N)$ — ngay cả khi một số hệ số giữa như $b_1$ bằng $0$, thanh ghi trễ vẫn phải giữ đến bậc $M=3$."
  },
  {
    "id": "MC30",
    "type": "multi",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "fir",
      "b": [
        2,
        -1,
        0,
        4
      ]
    },
    "question": "Quan sát sơ đồ khối hệ thống không truy hồi dưới đây. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Phương trình sai phân của hệ là $y(n) = 2x(n) - x(n - 1) + 4x(n - 3)$",
      "Đáp ứng xung là $h(n) = 2\\delta(n) - \\delta(n - 1) + 4\\delta(n - 3)$",
      "Hệ thống là bộ lọc FIR bậc $3$ và luôn ổn định BIBO",
      "Giá trị đầu ra với xung bước $x(n) = u(n)$ tại $n = 3$ bằng $y(3) = 7$",
      "Hệ số tại $x(n - 2)$ bằng $4$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Từ trên xuống: nhánh $0$ nhân $2$, nhánh qua $1$ khối $D$ nhân $-1$, nhánh qua $2$ khối $D$ không rẽ ra ($b_2=0$), nhánh qua $3$ khối $D$ nhân $4$. Suy ra hệ FIR bậc $3$. Với $x=u(n)$, $y(3) = 2 - 1 + 4 = 5 \\neq 7$.",
    "trapNote": "Đếm kỹ số hộp $D$ nằm phía trên từng nhánh trước khi rẽ ra bộ cộng."
  },
  {
    "id": "MC31",
    "type": "multi",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        1,
        2
      ],
      "fb": [
        -0.5,
        0.25
      ]
    },
    "question": "Cho sơ đồ khối hệ thống IIR Dạng trực tiếp I bên dưới. Những kết luận nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Phương trình sai phân là $y(n) + 0.5y(n - 1) - 0.25y(n - 2) = x(n) + 2x(n - 1)$",
      "Hai mẫu đầu của đáp ứng xung là $h(0) = 1$ và $h(1) = 1.5$",
      "Giá trị $|H(e^{j0})| = 2.4$",
      "Đây là hệ FIR bậc $2$",
      "Giá trị $|H(e^{j\\pi})| = 1$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Đọc phương trình: $y(n) = x(n) + 2x(n-1) - 0.5y(n-1) + 0.25y(n-2) \\iff y(n) + 0.5y(n-1) - 0.25y(n-2) = x(n) + 2x(n-1)$. Với $x=\\delta(n)$: $h(0)=1,\\ h(1)=2 - 0.5(1)=1.5$. Thay $\\omega=0$: $H(e^{j0}) = \\frac{1+2}{1+0.5-0.25} = \\frac{3}{1.25} = 2.4$. (Tại $\\omega=\\pi$: $|H(e^{j\\pi})| = \\left|\\frac{-1}{0.25}\\right| = 4$).",
    "trapNote": "Nhớ đổi dấu cả hai hệ số vòng hồi tiếp $-0.5$ và $+0.25$ khi đưa về vế trái."
  },
  {
    "id": "MC32",
    "type": "multi",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df2",
      "b": [
        1,
        0,
        -1
      ],
      "fb": [
        0.2,
        0.3
      ]
    },
    "question": "Sơ đồ khối bên dưới thực hiện một hệ thống IIR bậc $2$ theo <b>Dạng trực tiếp II (chuẩn tắc)</b>. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Phương trình sai phân của hệ là $y(n) - 0.2y(n - 1) - 0.3y(n - 2) = x(n) - x(n - 2)$",
      "Dây trễ dùng chung $2$ phần tử $D$ lưu trữ biến trung gian $w(n-1)$ và $w(n-2)$",
      "Cả tần số một chiều ($\\omega = 0$) và tần số Nyquist ($\\omega = \\pi$) đều bị triệt tiêu: $H(e^{j0}) = H(e^{j\\pi}) = 0$",
      "Hệ số nhánh thuận ở giữa bằng $b_1 = 1$",
      "Cần tối thiểu $4$ phần tử trễ $D$ mới vẽ được đúng hệ thống này theo Dạng II"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Từ sơ đồ chuẩn tắc: $w(n) = x(n) + 0.2w(n-1) + 0.3w(n-2)$ và $y(n) = w(n) - w(n-2)$, rút gọn thành $y(n) - 0.2y(n-1) - 0.3y(n-2) = x(n) - x(n-2)$. Tử số $(1 - e^{-j2\\omega})$ triệt tiêu tại cả $\\omega = 0$ lẫn $\\omega = \\pi$.",
    "trapNote": "Lưu ý trong phương án C ký hiệu $\\omega = 0$: Dạng trực tiếp II dùng chung dây trễ $w(n)$ nên chỉ mất $\\max(N, M) = 2$ phần tử $D$."
  },
  {
    "id": "MC33",
    "type": "multi",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 7",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Xét một dãy xung vuông liên tục tuần hoàn có chu kỳ $T_p$ và độ rộng xung $\\tau$ ($0 < \\tau < T_p$). Những nhận xét nào sau đây <b>đúng</b> về phổ vạch của nó? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Khoảng cách giữa hai vạch phổ liền kề là $F_0 = \\frac{1}{T_p}$",
      "Độ rộng búp chính (từ $F=0$ tới điểm qua $0$ đầu tiên) bằng $\\frac{1}{\\tau}$",
      "Nếu giữ nguyên $T_p$ và giảm $\\tau$ đi một nửa, các điểm qua $0$ của đường bao sẽ giãn ra xa gốc gấp đôi",
      "Nếu giữ nguyên $\\tau$ và tăng gấp đôi $T_p$, khoảng cách giữa các vạch phổ sẽ tăng gấp đôi",
      "Phổ của dãy xung vuông tuần hoàn là một hàm liên tục hoàn toàn, không có các vạch rời rạc"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$F_0 = 1/T_p$ quyết định bước vạch, còn $1/\\tau$ là giao điểm $0$ đầu tiên của đường bao $\\mathrm{sinc}$. Giảm $\\tau$ một nửa làm $1/\\tau$ tăng gấp $2$ (phổ giãn rộng); ngược lại tăng $T_p$ gấp đôi làm $F_0$ giảm một nửa (vạch phổ xít lại gần nhau hơn).",
    "trapNote": "Tính tuần hoàn theo thời gian $\\iff$ phổ rời rạc theo tần số (các vạch cách nhau $1/T_p$)."
  },
  {
    "id": "MC34",
    "type": "multi",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "line_spectrum",
      "f0": 5,
      "fZero": 20,
      "fMax": 45,
      "amp0": 1,
      "title": "Phổ vạch dãy xung vuông tuần hoàn (F₀ = 5 Hz)"
    },
    "question": "Từ đồ thị phổ vạch của dãy xung vuông tuần hoàn bên dưới ($F_0 = 5\\text{ Hz}$, điểm qua $0$ đầu tiên của đường bao tại $20\\text{ Hz}$), những thông số nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Chu kỳ lặp xung là $T_p = 0.2\\text{ s}$",
      "Độ rộng mỗi xung là $\\tau = 0.05\\text{ s}$",
      "Hệ số chu kỳ (duty cycle) $\\tau / T_p = 25\\%$",
      "Họa âm bậc $3$ tại $F = 15\\text{ Hz}$ bị triệt tiêu bằng $0$",
      "Độ rộng xung $\\tau = 0.2\\text{ s}$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$T_p = \\frac{1}{F_0} = \\frac{1}{5} = 0.2\\text{ s}$; $\\tau = \\frac{1}{20} = 0.05\\text{ s}$; tỷ lệ $\\frac{\\tau}{T_p} = \\frac{0.05}{0.2} = 25\\%$. Trên hình, vạch $15\\text{ Hz}$ vẫn còn biên độ dương; các vạch bị triệt tiêu rơi vào bội của $20\\text{ Hz}$ (bậc $4, 8$). ",
    "trapNote": "..."
  },
  {
    "id": "MC35",
    "type": "multi",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "sinc_cont",
      "fZero": 25,
      "fMax": 60,
      "amp0": 1.2,
      "title": "Phổ biên độ |X(F)| = Aτ|sinc(Fτ)| (đỉnh tại F=0 bằng 1.2)"
    },
    "question": "Đồ thị dưới biểu diễn phổ biên độ $|X(F)| = A\\tau|\\mathrm{sinc}(F\\tau)|$ của một xung chữ nhật liên tục đơn có biên độ $A$ và độ rộng $\\tau$ (đỉnh tại $F = 0$ bằng $1.2$, cắt trục hoành tại $25\\text{ Hz}$). Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Độ rộng xung bằng $\\tau = 0.04\\text{ s}$ ($40\\text{ ms}$)",
      "Biên độ xung $A = 30$",
      "Nếu tăng gấp đôi biên độ $A$ (giữ nguyên $\\tau$), vị trí điểm cắt $0$ tại $25\\text{ Hz}$ không đổi",
      "Điểm cắt $0$ thứ hai trên chiều dương nằm ở $F = 75\\text{ Hz}$",
      "Biên độ xung bằng $A = 1.2$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Từ $1/\\tau = 25 \\Rightarrow \\tau = 0.04\\text{ s}$. Tại $F=0$, $|X(0)| = A\\tau = 1.2 \\Rightarrow A = 1.2/0.04 = 30$. Tăng $A$ chỉ nhân tỷ lệ chiều cao phổ, không đổi nghiệm của $\\mathrm{sinc}(F\\tau) = 0$ (các điểm cắt $0$ nằm ở $25, 50, 75\\text{ Hz}$ nên điểm thứ hai là $50\\text{ Hz}$).",
    "trapNote": "Phân biệt đỉnh phổ $|X(0)| = A\\tau$ với biên độ $A$ trong miền thời gian!"
  },
  {
    "id": "MC36",
    "type": "multi",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Những tính chất nào sau đây <b>đúng</b> về biến đổi Fourier rời rạc (DTFT và DFT $N$ điểm) của tín hiệu thực $x(n)$? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Phổ DTFT $X(e^{j\\omega})$ luôn tuần hoàn theo $\\omega$ với chu kỳ $2\\pi$",
      "Với $x(n)$ thực, phổ biên độ $|X(e^{j\\omega})|$ là hàm chẵn theo $\\omega$ và phổ pha là hàm lẻ",
      "Dịch thời gian $x(n - k)$ làm dịch cả phổ biên độ $|X(e^{j\\omega})|$ sang phải $k$ đơn vị",
      "Giá trị DFT tại $k = 0$ luôn bằng tổng các mẫu: $X(0) = \\sum_{n=0}^{N-1} x(n)$",
      "Với $x(n)$ thực bất kỳ dài $N$, ta luôn có $X(N - k) = -X(k)$"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "DTFT tuần hoàn $2\\pi$; tín hiệu thực cho đối xứng liên hợp $X(e^{-j\\omega}) = X^*(e^{j\\omega})$ (biên độ chẵn, pha lẻ); $X(0) = \\sum x(n)$. Dịch thời gian nhân thêm $e^{-j\\omega k}$ không làm thay đổi $|X(e^{j\\omega})|$, còn đối xứng DFT thực là $X(N-k) = X^*(k)$ (không phải $-X(k)$).",
    "trapNote": "Đối xứng liên hợp cho tín hiệu thực là $X(N-k) = X^*(k)$, suy ra $|X(N-k)| = |X(k)|$."
  },
  {
    "id": "MC37",
    "type": "multi",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho dãy hữu hạn $4$ điểm $x(n) = \\{1,\\ -1,\\ 3,\\ 1\\}$ ($n = 0..3$) và $X(k)$ là biến đổi DFT $4$ điểm của nó. Những giá trị nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$X(0) = 4$",
      "$X(1) = -2 + 2j$",
      "$X(2) = 4$",
      "$X(3) = -2 + 2j$",
      "Năng lượng dãy qua Parseval: $E_x = \\frac{1}{4}\\sum_{k=0}^{3} |X(k)|^2 = 16$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$X(0) = 1 - 1 + 3 + 1 = 4$; $X(1) = 1 + (-1)(-j) + 3(-1) + 1(j) = -2 + 2j$; $X(2) = 1 - (-1) + 3 - 1 = 4$; còn $X(3) = X^*(1) = -2 - 2j$ và $E_x = 1^2 + (-1)^2 + 3^2 + 1^2 = 12$.",
    "trapNote": "Nhớ liên hợp phức $X(3) = X^*(1)$ chỉ đổi dấu phần ảo từ $+2j$ thành $-2j$."
  },
  {
    "id": "MC38",
    "type": "multi",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "rect_mag",
      "amp": 3,
      "wc": 1.0471975511965976,
      "wcLabel": "π/3",
      "title": "Phổ DTFT |X(e^(jω))| = 3 trên [-π/3, π/3]"
    },
    "question": "Cho tín hiệu thực $x(n)$ có phổ DTFT thực không âm $X(e^{j\\omega})$ bằng $3$ trên $[-\\pi/3, \\pi/3]$ và bằng $0$ ở phần còn lại của $[-\\pi, \\pi]$ như hình vẽ. Những kết luận nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Năng lượng $E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = 3$",
      "Giá trị mẫu tại gốc thời gian là $x(0) = 1$",
      "Nếu tạo $y(n) = x(n - 2)$, phổ biên độ $|Y(e^{j\\omega})|$ vẫn giữ nguyên hệt đồ thị hình trên",
      "Năng lượng $E_x = 6$",
      "Tín hiệu $x(n)$ chỉ tồn tại hữu hạn $3$ mẫu trong miền thời gian"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Parseval: $E_x = \\frac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3} 3^2 d\\omega = \\frac{9(2\\pi/3)}{2\\pi} = 3$. IDTFT: $x(0) = \\frac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3} 3 d\\omega = 1$. Phép dịch $x(n-2)$ chỉ nhân $e^{-j2\\omega}$ nên không đổi $|X|$, và xung chữ nhật trong miền tần số tương ứng hàm $\\mathrm{sinc}$ vô hạn chiều dài trong miền thời gian.",
    "trapNote": "Cặp biến đổi chuẩn: xung chữ nhật hữu hạn ở tần số $\\iff$ chuỗi $\\mathrm{sinc}$ dài vô hạn ở thời gian."
  },
  {
    "id": "MC39",
    "type": "multi",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "dft_stem",
      "values": [
        6,
        2,
        0,
        2,
        2,
        2,
        0,
        2
      ],
      "yMax": 7,
      "yTicks": [
        0,
        2,
        4,
        6
      ],
      "title": "Phổ biên độ DFT 8 điểm |X(k)| của tín hiệu thực x(n)"
    },
    "question": "Đồ thị dưới là phổ biên độ DFT $N = 8$ điểm $|X(k)| = \\{6, 2, 0, 2, 2, 2, 0, 2\\}$ của tín hiệu thực $x(n)$. Những phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Năng lượng của dãy $x(n)$ là $E_x = \\sum_{n=0}^{7} |x(n)|^2 = 7$",
      "Phổ thỏa mãn tính đối xứng liên hợp $|X(8 - k)| = |X(k)|$ với $k = 1, 2, 3$",
      "Nếu biết $x(n) \\ge 0$ với mọi $n$, thì $\\sum_{n=0}^{7} x(n) = 6$",
      "Tổng các mẫu $\\sum_{n=0}^{7} x(n)$ luôn bằng $|X(4)| = 2$",
      "Năng lượng $E_x = 56$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Parseval DFT $N=8$: $E_x = \\frac{36+4+0+4+4+4+0+4}{8} = \\frac{56}{8} = 7$. Dễ thấy $|X(7)|=|X(1)|=2$, $|X(6)|=|X(2)|=0$, $|X(5)|=|X(3)|=2$. Tại $k=0$, $X(0) = \\sum x(n)$, nếu $x(n)\\ge 0$ thì $\\sum x(n) = |X(0)| = 6$.",
    "trapNote": "Luôn chia cho $N$ khi tính năng lượng theo DFT!"
  },
  {
    "id": "MC40",
    "type": "multi",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 2,
        "1": 0,
        "2": -2,
        "3": 4
      },
      "nMin": 0,
      "nMax": 3,
      "yMin": -3,
      "yMax": 5,
      "yStep": 1,
      "title": "Dãy x(n) dài N = 4 mẫu (n = 0..3)",
      "showValues": true
    },
    "question": "Đọc dãy $x(n)$ ($N=4$) từ đồ thị dưới đây. Những thông số nào của biến đổi DFT $4$ điểm $X(k)$ là <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$X(0) = 4$",
      "$X(1) = 4 + 4j$",
      "$X(2) = 0$",
      "$|X(3)| = 4$",
      "Năng lượng $\\sum_{n=0}^{3} |x(n)|^2 = 24$"
    ],
    "answer": [
      0,
      1,
      4
    ],
    "explanation": "Từ đồ thị: $x = \\{2, 0, -2, 4\\}$. Ta có $X(0) = 2+0-2+4 = 4$; $X(1) = 2 + 0 + (-2)(-1) + 4(j) = 4 + 4j$ (nên $|X(3)| = |X^*(1)| = 4\\sqrt{2} \\neq 4$); $X(2) = 2 - 0 - 2 - 4 = -4 \\neq 0$; và $E_x = 4 + 0 + 4 + 16 = 24$.",
    "trapNote": "..."
  },
  {
    "id": "MC41",
    "type": "multi",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB nhân quả $y(n) - 0.5\\,y(n - 1) = b\\,x(n)$ ($b > 0$) được thiết kế sao cho giá trị cực đại của $|H(e^{j\\omega})|$ bằng đúng $1$. Những khẳng định nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$H(e^{j\\omega}) = \\frac{b}{1 - 0.5e^{-j\\omega}}$",
      "Giá trị $b$ cần chọn là $b = 0.5$",
      "Tại tần số cao nhất $\\omega = \\pi$, đáp ứng biên độ bằng $|H(e^{j\\pi})| = \\frac{1}{3}$",
      "Đây là bộ lọc thông cao (cho tần số quanh $\\pi$ đi qua mạnh nhất)",
      "Cực đại $|H(e^{j\\omega})|$ xảy ra tại $\\omega = \\pi/2$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$H(e^{j\\omega}) = \\frac{b}{1 - 0.5e^{-j\\omega}}$ đạt cực đại tại $\\omega = 0$ (mẫu nhỏ nhất $1 - 0.5 = 0.5$), nên $\\max |H| = \\frac{b}{0.5} = 1 \\Rightarrow b = 0.5$ (bộ lọc thông thấp). Khi đó $|H(e^{j\\pi})| = \\frac{0.5}{1 + 0.5} = \\frac{1}{3}$.",
    "trapNote": "Dấu trừ ở $-0.5 y(n-1)$ cho đáp ứng thông thấp (cực đại tại $\\omega=0$)."
  },
  {
    "id": "MC42",
    "type": "multi",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB thực có $h(n) = \\delta(n) + 2\\delta(n - 1) + \\delta(n - 2)$. Những nhận xét nào sau đây <b>đúng</b> về $H(e^{j\\omega})$ và đầu ra xác lập? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "$H(e^{j\\omega}) = e^{-j\\omega}(2 + 2\\cos\\omega)$",
      "Tại $\\omega = \\pi$, hệ triệt tiêu hoàn toàn thành phần hình sin: $H(e^{j\\pi}) = 0$",
      "Với đầu vào $x(n) = 3\\cos\\left(\\frac{\\pi}{2}n\\right)$, đầu ra là $y(n) = 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right)$",
      "Với đầu vào một chiều $x(n) = 2$, đầu ra là $y(n) = 4$",
      "Hệ là bộ lọc thông cao"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$H(e^{j\\omega}) = 1 + 2e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(e^{j\\omega} + 2 + e^{-j\\omega}) = e^{-j\\omega}(2 + 2\\cos\\omega)$ (thông thấp). Tại $\\omega=0$: $H(0) = 4$ nên $x(n)=2 \\Rightarrow y(n)=8$; tại $\\omega=\\pi/2$: $H(\\pi/2) = 2e^{-j\\pi/2}$; tại $\\omega=\\pi$: $H(\\pi)=0$.",
    "trapNote": "Khi đưa DC $x(n) = 2$, phải nhân với $H(0) = 4$ thành $8$, không phải $4$!"
  },
  {
    "id": "MC43",
    "type": "multi",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        -1,
        1
      ],
      "a": [
        1
      ],
      "yMax": 3.4,
      "marks": [
        0,
        1.0471975511965976,
        -1.0471975511965976,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| của bộ lọc y(n) = x(n) - x(n-1) + x(n-2)"
    },
    "question": "Bộ lọc $y(n) = x(n) - x(n-1) + x(n-2)$ có đồ thị $|H(e^{j\\omega})|$ như hình vẽ và hoạt động ở $F_s = 1200\\text{ Hz}$. Những kết luận nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Bộ lọc triệt tiêu hoàn toàn tần số góc $\\omega_0 = \\pm\\frac{\\pi}{3}$",
      "Ở tần số lấy mẫu $F_s = 1200\\text{ Hz}$, tần số tương tự bị triệt tiêu trong băng $[0, F_s/2]$ là $F_0 = 200\\text{ Hz}$",
      "Thành phần một chiều ($\\omega = 0$) đi qua với hệ số khuếch đại $|H(e^{j0})| = 1$",
      "Tần số Nyquist ($F = 600\\text{ Hz}$) bị triệt tiêu bằng $0$",
      "Tần số tương tự bị triệt tiêu là $F_0 = 400\\text{ Hz}$"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "$|H(e^{j\\omega})| = |2\\cos\\omega - 1| = 0 \\iff \\cos\\omega = 1/2 \\iff \\omega = \\pm\\pi/3$, tương ứng $F_0 = \\frac{\\pi/3}{2\\pi}\\cdot 1200 = 200\\text{ Hz}$. Tại $\\omega = 0$: $|H(0)| = 1$; tại $\\omega = \\pi$: $|H(\\pi)| = |1 - (-1) + 1| = 3$.",
    "trapNote": "Cẩn thận với biểu thức $2\\cos\\omega - 1 = 0$: nghiệm là $\\pi/3$ ($60^\\circ$), không phải $2\\pi/3$."
  },
  {
    "id": "MC44",
    "type": "multi",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_and_phase",
      "b": [
        0.4
      ],
      "a": [
        1,
        -0.6
      ],
      "yMax": 1.2,
      "marks": [
        0,
        1.5707963267948966,
        -1.5707963267948966,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ và pha của H(e^(jω)) = 0.4 / (1 - 0.6e^(-jω))"
    },
    "question": "Quan sát đồ thị đáp ứng biên độ và đáp ứng pha của hệ thống nhân quả $H(e^{j\\omega}) = \\frac{0.4}{1 - 0.6e^{-j\\omega}}$ bên dưới. Những phát biểu nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Đây là bộ lọc thông thấp với $|H(e^{j0})| = 1$",
      "Tại $\\omega = \\pi$, hệ số khuếch đại biên độ là $|H(e^{j\\pi})| = 0.25$",
      "Đáp ứng pha bằng $\\theta(\\omega) \\equiv 0$ trên toàn bộ đoạn $[-\\pi, \\pi]$",
      "Khi đưa $x(n) = 10 + 8\\cos(\\pi n)$ vào hệ, đầu ra có thành phần $\\cos(\\pi n)$ biến mất hoàn toàn",
      "Đầu ra ứng với $x(n) = 10 + 8\\cos(\\pi n)$ là $y(n) = 10 + 2\\cos(\\pi n)$"
    ],
    "answer": [
      0,
      1,
      4
    ],
    "explanation": "Từ đồ thị: đây là bộ lọc thông thấp với $|H(0)| = 1$, $|H(\\pi)| = 0.4/1.6 = 0.25$, và pha $\\theta(\\omega)$ âm khi $\\omega \\in (0, \\pi)$ (chỉ bằng $0$ tại $0$ và $\\pm\\pi$). Với $x(n)=10 + 8\\cos(\\pi n)$, đầu ra là $y(n) = 10(1) + 8(0.25)\\cos(\\pi n) = 10 + 2\\cos(\\pi n)$.",
    "trapNote": "Hệ IIR nhân quả bậc $1$ luôn gây lệch pha $\\theta(\\omega) \\neq 0$ ở các tần số giữa $0$ và $\\pi$."
  },
  {
    "id": "MC45",
    "type": "multi",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "multi_choice",
    "source": "Multiple Choice · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        0,
        -1
      ],
      "a": [
        1
      ],
      "yMax": 2.4,
      "marks": [
        0,
        1.5707963267948966,
        -1.5707963267948966,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| = 2|sin(ω)| của hệ y(n) = x(n) - x(n-2)"
    },
    "question": "Hệ thống $y(n) = x(n) - x(n - 2)$ có đồ thị $|H(e^{j\\omega})| = 2|\\sin\\omega|$ như hình dưới và hoạt động ở $F_s = 1000\\text{ Hz}$. Những kết luận nào sau đây <b>đúng</b>? <i>(Chọn TẤT CẢ đáp án đúng)</i>",
    "options": [
      "Đây là bộ lọc thông dải (chặn cả $\\omega=0$ và $\\omega=\\pm\\pi$, đạt cực đại bằng $2$ tại $\\omega=\\pm\\pi/2$)",
      "Tần số tương tự (trong $[0, 500]\\text{ Hz}$) được khuếch đại mạnh nhất là $F = 250\\text{ Hz}$",
      "Đưa tín hiệu $x(n) = 10 + 3\\cos(\\pi n)$ vào hệ, đầu ra thu được $y(n) = 0$",
      "Tần số $F = 500\\text{ Hz}$ đi qua với hệ số bằng $2$",
      "Tần số tương tự $F = 250\\text{ Hz}$ bị triệt tiêu hoàn toàn"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Với $|H(e^{j\\omega})| = 2|\\sin\\omega|$: bằng $0$ tại $\\omega = 0$ ($0\\text{ Hz}$) và $\\omega = \\pi$ ($500\\text{ Hz}$), đạt đỉnh $= 2$ tại $\\omega = \\pi/2$ ($F = \\frac{1000}{4} = 250\\text{ Hz}$). Vì cả DC ($0$) lẫn $\\pi$ đều bị chặn, $x(n) = 10 + 3\\cos(\\pi n) \\implies y(n) = 0$.",
    "trapNote": "Kiểm nhanh trực tiếp bằng phương trình sai phân: nếu $x(n) = \\cos(\\pi n)$ thì $x(n-2) = \\cos(\\pi n - 2\\pi) = x(n)$, suy ra $x(n) - x(n-2) \\equiv 0$!"
  }
];

  global.DSP_MULTI_QUESTIONS = MULTI_QUESTIONS;
  if (Array.isArray(global.DSP_QUESTIONS)) {
    global.DSP_QUESTIONS = global.DSP_QUESTIONS.concat(MULTI_QUESTIONS);
  } else {
    global.DSP_QUESTIONS = MULTI_QUESTIONS.slice();
  }
})(window);
