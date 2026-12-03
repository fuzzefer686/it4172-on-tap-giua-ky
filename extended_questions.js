// Bộ 120 câu hỏi mở rộng (48 câu thường + 72 câu đồ thị = tỷ lệ 4:6) phát triển từ 65 câu gốc IT4172
(function (global) {
  "use strict";

  const EXTENDED_QUESTIONS = [
  {
    "id": "N001",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q01",
    "source": "Phát triển từ Q01 · Bài 1",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Trong quá trình truyền thông tin bằng tín hiệu, phát biểu nào sau đây mô tả <b>chính xác nhất</b> bản chất vật lý của tín hiệu?",
    "options": [
      "Tín hiệu là đại lượng vật lý biến thiên mang thông tin, cho phép biểu diễn và truyền tải thông tin giữa nguồn và đích",
      "Tín hiệu là nội dung ý nghĩa trừu tượng tách rời hoàn toàn khỏi môi trường truyền dẫn vật lý",
      "Tín hiệu luôn phải là chuỗi các bit nhị phân $0$ và $1$ trong mọi hệ thống thông tin",
      "Thông tin và tín hiệu là hai khái niệm đồng nhất, có thể thay thế cho nhau trong mọi ngữ cảnh"
    ],
    "answer": 0,
    "explanation": "<b>Thông tin</b> là nội dung được trao đổi/truyền tải, còn <b>tín hiệu</b> là biểu hiện vật lý (điện áp, âm thanh, ánh sáng, dãy số...) mang thông tin đó.",
    "trapNote": "Tránh nhầm tín hiệu luôn phải là tín hiệu số hay bit nhị phân — tín hiệu có thể là tương tự hoặc rời rạc."
  },
  {
    "id": "N002",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q02",
    "source": "Phát triển từ Q02 · Bài 1",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một dãy giá trị đo nhiệt độ mỗi giờ một lần $T(n) = \\{24.37,\\ 25.12,\\ 26.84,\\ \\dots\\}\\ ^\\circ\\text{C}$ với độ chính xác liên tục (chưa làm tròn về hữu hạn mức) được xếp vào loại tín hiệu nào?",
    "options": [
      "Tín hiệu tương tự (analog) vì biên độ nhận giá trị thực liên tục",
      "Tín hiệu số (digital) vì đã lấy mẫu theo chu kỳ $1$ giờ",
      "Tín hiệu rời rạc (discrete-time) vì thời gian đã rời rạc nhưng biên độ vẫn liên tục",
      "Tín hiệu lượng tử hóa vì thời gian bị chia thành các khoảng đều nhau"
    ],
    "answer": 2,
    "explanation": "Phân loại tín hiệu xét 2 trục độc lập: thời gian chỉ lấy tại $n$ nguyên (1 giờ/lần $\\implies$ thời gian rời rạc), biên độ nhận giá trị thực tùy ý (chưa lượng tử hóa) $\\implies$ <b>tín hiệu rời rạc</b>.",
    "trapNote": "Rất nhiều thí sinh thấy dãy số theo chỉ số $n$ liền kết luận nhầm là tín hiệu số."
  },
  {
    "id": "N003",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q03",
    "source": "Phát triển từ Q03 · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "continuous",
      "amp": 3,
      "cycles": 2,
      "title": "Dạng sóng x(t) biểu diễn liên tục theo thời gian t",
      "xLabel": "Thời gian t (ms)",
      "yLabel": "Điện áp (V)"
    },
    "question": "Quan sát đồ thị $x(t)$ dưới đây (xác định trên toàn miền thời gian thực $t$ và biên độ biến thiên liên tục trong $[-3, 3]\\text{ V}$). Tín hiệu này thuộc loại nào?",
    "options": [
      "Tín hiệu rời rạc theo thời gian",
      "Tín hiệu tương tự (liên tục cả thời gian lẫn biên độ)",
      "Tín hiệu lượng tử hóa",
      "Tín hiệu số đa mức"
    ],
    "answer": 1,
    "explanation": "Đường cong liền nét xác định tại mọi $t$ và lấy mọi giá trị thực liên tục trên trục biên độ là đặc trưng chuẩn của <b>tín hiệu tương tự (liên tục)</b>.",
    "trapNote": "Phân biệt trục $t$ liên tục với đồ thị đường gấp khúc bậc thang (lượng tử hóa)."
  },
  {
    "id": "N004",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q04",
    "source": "Phát triển từ Q04 · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "quantized_cont",
      "amp": 4,
      "cycles": 1.5,
      "levels": 6,
      "title": "Tín hiệu xq(t) trên trục thời gian liên tục t (ms)",
      "xLabel": "Thời gian t (ms)",
      "yLabel": "Biên độ lượng tử"
    },
    "question": "Đồ thị dưới đây cho thấy biên độ bị gán cố định vào các bậc rời rạc nhưng thời điểm chuyển bậc xảy ra liên tục theo thời gian $t$. Đây là loại tín hiệu gì?",
    "options": [
      "Tín hiệu số (digital)",
      "Tín hiệu rời rạc chưa lượng tử hóa",
      "Tín hiệu liên tục và trơn (analog)",
      "Tín hiệu lượng tử hóa (biên độ rời rạc, thời gian liên tục)"
    ],
    "answer": 3,
    "explanation": "Trục hoành là thời gian liên tục $t$ nên chưa lấy mẫu thành chỉ số $n$, trong khi trục tung chỉ nhận các mức rời rạc hữu hạn $\\implies$ <b>tín hiệu lượng tử hóa</b>.",
    "trapNote": "Không chọn tín hiệu số vì thời gian vẫn liên tục (đặc trưng giống hình Q04 đề cũ)."
  },
  {
    "id": "N005",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q02",
    "source": "Phát triển từ Q02 · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "discrete_stem",
      "amp": 5,
      "cycles": 1.5,
      "nMax": 16,
      "xStep": 2,
      "title": "Dãy mẫu x(n) trích tại n = 0..16 (biên độ thực liên tục)",
      "xLabel": "Chỉ số mẫu (n)",
      "yLabel": "Biên độ (V)"
    },
    "question": "Tín hiệu trên đồ thị chỉ có giá trị tại các chỉ số nguyên $n = 0, 1, \\dots, 16$, còn biên độ giữ nguyên giá trị thực chính xác tại thời điểm lấy mẫu. Nếu đưa qua khối <b>lượng tử hóa (Q)</b> kế tiếp trong bộ ADC, ta sẽ thu được tín hiệu nào?",
    "options": [
      "Tín hiệu số (digital)",
      "Tín hiệu tương tự ban đầu",
      "Tín hiệu liên tục nhưng bị trễ pha",
      "Tín hiệu rời rạc không tuần hoàn"
    ],
    "answer": 0,
    "explanation": "Đồ thị hiện tại là <b>tín hiệu rời rạc</b> (sau bước lấy mẫu). Khi đi qua thêm bước lượng tử hóa biên độ thành hữu hạn mức (kèm mã hóa), kết quả thu được là <b>tín hiệu số</b>.",
    "trapNote": "Chuỗi chuẩn của ADC: Tương tự $\\xrightarrow{\\text{Lấy mẫu}}$ Rời rạc $\\xrightarrow{\\text{Lượng tử hóa + Mã hóa}}$ Số."
  },
  {
    "id": "N006",
    "lesson": 1,
    "lessonTitle": "Bài 1: Các khái niệm cơ bản",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q04",
    "source": "Phát triển từ Q04 · Bài 1",
    "diagramId": null,
    "diagramSpec": {
      "type": "signal_wave",
      "mode": "digital_stem",
      "amp": 4,
      "cycles": 2,
      "nMax": 16,
      "xStep": 2,
      "title": "Tín hiệu y(n) với 5 mức biên độ {-4, -2, 0, 2, 4}",
      "xLabel": "Chỉ số mẫu (n)",
      "yLabel": "Mức lượng tử"
    },
    "question": "So sánh đồ thị $y(n)$ dưới đây với tín hiệu tương tự gốc $y_a(t) = 4\\sin(\\dots)$. Đặc điểm nào phân biệt đúng $y(n)$ với tín hiệu rời rạc tổng quát?",
    "options": [
      "Trục thời gian của $y(n)$ vẫn là liên tục nên còn tồn tại sai số lấy mẫu",
      "Cả trục thời gian ($n \\in \\mathbb{Z}$) và trục biên độ (chỉ gồm $5$ mức hữu hạn) đều rời rạc nên $y(n)$ là tín hiệu số",
      "Tín hiệu $y(n)$ không thể biểu diễn bằng mã nhị phân vì có giá trị âm",
      "Mỗi mẫu $y(n)$ có độ chính xác vô hạn nên sai số lượng tử bằng $0$"
    ],
    "answer": 1,
    "explanation": "Các mức nét đứt $\\{-4, -2, 0, 2, 4\\}$ cho thấy biên độ đã bị lượng tử hóa kết hợp lấy mẫu theo chỉ số nguyên $n$, tạo thành <b>tín hiệu số</b> (với $5$ mức có thể mã hóa bằng $3$ bit có dấu).",
    "trapNote": "Giá trị âm hoàn toàn mã hóa nhị phân bình thường (ví dụ bù 2 hoặc bit dấu)."
  },
  {
    "id": "N007",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q05",
    "source": "Phát triển từ Q05 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho tín hiệu tương tự $x_a(t) = 4\\cos(80\\pi t) - 2\\sin(440\\pi t) + \\cos(180\\pi t)$. Tần số lấy mẫu Nyquist $F_{s,\\min}$ để khôi phục chính xác tín hiệu là:",
    "options": [
      "$F_{s,\\min} = 220\\text{ Hz}$",
      "$F_{s,\\min} = 440\\text{ Hz}$",
      "$F_{s,\\min} = 880\\text{ Hz}$",
      "$F_{s,\\min} = 180\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Chuyển từng tần số góc $\\Omega = 2\\pi F$ về $F$: $F_1 = 40\\text{ Hz}$, $F_2 = 220\\text{ Hz}$, $F_3 = 90\\text{ Hz}$. Vậy $F_{\\max} = 220\\text{ Hz}$ và tần số Nyquist $F_{s,\\min} = 2F_{\\max} = 440\\text{ Hz}$.",
    "trapNote": "Chú ý tách đúng $2\\pi$: $\\sin(440\\pi t)$ có $F_2 = 440/2 = 220\\text{ Hz}$, không phải $440\\text{ Hz}$!"
  },
  {
    "id": "N008",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q07",
    "source": "Phát triển từ Q07 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Lấy mẫu tín hiệu $x_a(t) = 3\\cos(120\\pi t) + 5\\sin(180\\pi t)$ với tần số $F_s = 360\\text{ Hz}$ thu được dãy $x(n)$. Chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n)$ bằng bao nhiêu mẫu?",
    "options": [
      "$N_0 = 6$ mẫu",
      "$N_0 = 4$ mẫu",
      "$N_0 = 12$ mẫu",
      "$N_0 = 24$ mẫu"
    ],
    "answer": 2,
    "explanation": "Ta có $F_1 = 60\\text{ Hz} \\Rightarrow f_1 = \\frac{60}{360} = \\frac{1}{6}$ ($N_1 = 6$); $F_2 = 90\\text{ Hz} \\Rightarrow f_2 = \\frac{90}{360} = \\frac{1}{4}$ ($N_2 = 4$). Chu kỳ chung nhỏ nhất là $\\mathrm{BCNN}(6, 4) = 12$ mẫu.",
    "trapNote": "Luôn rút gọn phân số $f_i = F_i / F_s$ về tối giản trước khi lấy BCNN các mẫu số."
  },
  {
    "id": "N009",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q06",
    "source": "Phát triển từ Q06 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Lấy mẫu tín hiệu $x_a(t) = 4\\sin(150\\pi t)$ với tần số $F_s = 450\\text{ Hz}$. Tín hiệu rời rạc $x(n)$ thu được là:",
    "options": [
      "$x(n) = 4\\sin\\left(\\frac{\\pi}{3}n\\right)$, chu kỳ $N_0 = 6$ mẫu",
      "$x(n) = 4\\sin\\left(\\frac{\\pi}{6}n\\right)$, chu kỳ $N_0 = 12$ mẫu",
      "$x(n) = 4\\sin\\left(\\frac{2\\pi}{3}n\\right)$, chu kỳ $N_0 = 3$ mẫu",
      "$x(n) = 4\\sin\\left(\\frac{\\pi}{3}n\\right)$, chu kỳ $N_0 = 3$ mẫu"
    ],
    "answer": 0,
    "explanation": "Với $x_a(t) = 4\\sin(2\\pi \\cdot 75 t)$, thay $t = n/450$: $\\omega_0 = \\frac{150\\pi}{450} = \\frac{\\pi}{3}$ rad/mẫu. Tần số chuẩn hóa $f_0 = \\frac{1}{6} \\implies N_0 = 6$ mẫu.",
    "trapNote": "Chu kỳ của $\\sin(\\omega_0 n)$ thỏa mãn $\\omega_0 N_0 = 2\\pi k$ chứ không phải $\\pi$ (tránh chọn nhầm $N_0 = 3$)."
  },
  {
    "id": "N010",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q11",
    "source": "Phát triển từ Q11 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho $x_a(t) = \\cos(2\\pi \\cdot 700t) + 2\\cos(2\\pi \\cdot 1200t)$ qua bộ lấy mẫu lý tưởng với $F_s = 1000\\text{ Hz}$, sau đó qua bộ lọc khôi phục lý tưởng $F_c = 500\\text{ Hz}$. Tín hiệu tương tự khôi phục $\\hat{x}_a(t)$ là:",
    "options": [
      "$\\cos(2\\pi \\cdot 300t) + 2\\cos(2\\pi \\cdot 200t)$",
      "$\\cos(2\\pi \\cdot 700t) + 2\\cos(2\\pi \\cdot 200t)$",
      "$-\\cos(2\\pi \\cdot 300t) + 2\\cos(2\\pi \\cdot 200t)$",
      "$\\cos(2\\pi \\cdot 300t) - 2\\cos(2\\pi \\cdot 200t)$"
    ],
    "answer": 0,
    "explanation": "Do $\\cos$ là hàm chẵn: $\\cos(2\\pi \\cdot 700\\frac{n}{1000}) = \\cos(2\\pi(1000-700)\\frac{n}{1000}) = \\cos(2\\pi \\cdot 300\\frac{n}{1000})$ và $\\cos(2\\pi \\cdot 1200\\frac{n}{1000}) = \\cos(2\\pi \\cdot 200\\frac{n}{1000})$. Khi lọc thông thấp $F_c = F_s/2 = 500\\text{ Hz}$ thu lại $\\cos(2\\pi\\cdot 300t) + 2\\cos(2\\pi\\cdot 200t)$.",
    "trapNote": "Hàm $\\cos$ không bị đổi dấu khi gập tần số qua $F_s - F$, khác với hàm $\\sin$!"
  },
  {
    "id": "N011",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q12",
    "source": "Phát triển từ Q12 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tín hiệu $x_a(t) = 4\\sin(2\\pi \\cdot 850t)$ được lấy mẫu với $F_s = 1000\\text{ Hz}$ rồi khôi phục bằng bộ DAC lý tưởng có tần số cắt $F_s/2 = 500\\text{ Hz}$. Tín hiệu đầu ra DAC là:",
    "options": [
      "$4\\sin(2\\pi \\cdot 150t)$",
      "$-4\\sin(2\\pi \\cdot 150t)$",
      "$4\\cos(2\\pi \\cdot 150t)$",
      "$-4\\sin(2\\pi \\cdot 350t)$"
    ],
    "answer": 1,
    "explanation": "Do $F = 850\\text{ Hz} \\in (F_s/2, F_s)$, tần số bí danh nằm ở $F_s - F = 150\\text{ Hz}$ và <b>đảo dấu biên độ vì hàm $\\sin$ lẻ</b>: $\\sin\\left(2\\pi\\frac{1000-150}{1000}n\\right) = \\sin\\left(2\\pi n - 2\\pi\\frac{150}{1000}n\\right) = -\\sin\\left(2\\pi\\frac{150}{1000}n\\right)$.",
    "trapNote": "Bẫy kinh điển giữa $\\cos$ và $\\sin$: lấy $F_s - F$ với $\\sin$ luôn sinh thêm dấu trừ!"
  },
  {
    "id": "N012",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q13",
    "source": "Phát triển từ Q13 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một bộ ADC $10$-bit hoạt động trên dải điện áp $[-5\\text{ V},\\ +5\\text{ V}]$ (tổng biên độ toàn thang $10\\text{ V}$). Bước lượng tử $\\Delta$ và tỷ số tín hiệu trên tạp âm lượng tử cực đại ($\\mathrm{SQNR}$) cho sóng sin toàn thang xấp xỉ lần lượt là:",
    "options": [
      "$\\Delta \\approx 9.77\\text{ mV}$, $\\mathrm{SQNR} \\approx 61.96\\text{ dB}$",
      "$\\Delta \\approx 4.88\\text{ mV}$, $\\mathrm{SQNR} \\approx 61.96\\text{ dB}$",
      "$\\Delta \\approx 9.77\\text{ mV}$, $\\mathrm{SQNR} \\approx 60.20\\text{ dB}$",
      "$\\Delta \\approx 19.53\\text{ mV}$, $\\mathrm{SQNR} \\approx 55.94\\text{ dB}$"
    ],
    "answer": 0,
    "explanation": "Số mức $L = 2^{10} = 1024 \\implies \\Delta = \\frac{V_{\\max}-V_{\\min}}{L} = \\frac{10}{1024} \\approx 9.766\\text{ mV}$. Với tín hiệu sin toàn thang: $\\mathrm{SQNR}_{\\text{dB}} = 1.76 + 6.02b = 1.76 + 60.2 = 61.96\\text{ dB}$.",
    "trapNote": "Dải $[-5, +5]\\text{ V}$ có $V_{pp} = 10\\text{ V}$ (không chia bằng $5/1024$)."
  },
  {
    "id": "N013",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q13",
    "source": "Phát triển từ Q13 · Bài 2",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Giữ nguyên dải toàn thang của bộ ADC lượng tử hóa đều theo luật làm tròn. Nếu nâng bộ ADC từ $8$-bit lên $11$-bit (tăng thêm $3$ bit), công suất nhiễu lượng tử trung bình $\\sigma_e^2 = \\frac{\\Delta^2}{12}$ sẽ thay đổi như thế nào?",
    "options": [
      "Giảm đi $8$ lần",
      "Giảm đi $16$ lần",
      "Giảm đi $64$ lần (tương ứng $\\mathrm{SQNR}$ tăng thêm $\\approx 18.06\\text{ dB}$)",
      "Giảm đi $3$ lần"
    ],
    "answer": 2,
    "explanation": "Khi tăng $3$ bit, bước lượng tử $\\Delta$ giảm $2^3 = 8$ lần $\\implies$ công suất nhiễu $\\sigma_e^2 = \\frac{\\Delta^2}{12}$ giảm $8^2 = 64$ lần (tương đương $6.02 \\times 3 \\approx 18.06\\text{ dB}$).",
    "trapNote": "Đừng quên bình phương $\\Delta^2$: bước $\\Delta$ giảm $8$ lần thì công suất giảm $64$ lần, không phải $8$ lần."
  },
  {
    "id": "N014",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q08",
    "source": "Phát triển từ Q08 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.08333333333333333,
      "amp": 6,
      "nMax": 24,
      "xStep": 2,
      "title": "Tín hiệu sin lấy mẫu với Fs = 600 Hz (n = 0..24)"
    },
    "question": "Một tín hiệu hình sin có tần số $F < F_s/2$ được lấy mẫu với tần số $F_s = 600\\text{ Hz}$ tạo ra dãy mẫu như đồ thị bên dưới. Tần số $F$ và biên độ đỉnh $A$ của tín hiệu tương tự gốc là:",
    "options": [
      "$F = 25\\text{ Hz},\\ A = 6$",
      "$F = 100\\text{ Hz},\\ A = 6$",
      "$F = 50\\text{ Hz},\\ A = 3$",
      "$F = 50\\text{ Hz},\\ A = 6$"
    ],
    "answer": 3,
    "explanation": "Từ $n=0$ (đi qua $0$ theo chiều tăng) tới $n=12$ (lặp lại đi qua $0$ theo chiều tăng) là đúng $1$ chu kỳ $N_0 = 12$ mẫu. Suy ra $F = \\frac{F_s}{N_0} = \\frac{600}{12} = 50\\text{ Hz}$, đỉnh đạt $A = 6$.",
    "trapNote": "Nhìn kỹ đỉnh $n=3$ ở mức $6$, tránh đếm nửa chu kỳ ($6$ mẫu) dẫn tới $100\\text{ Hz}$."
  },
  {
    "id": "N015",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q09",
    "source": "Phát triển từ Q09 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.1,
      "amp": 4,
      "nMax": 20,
      "xStep": 2,
      "title": "Dãy tín hiệu cos lấy mẫu ở Fs = 1000 Hz (n = 0..20)"
    },
    "question": "Quan sát đồ thị tín hiệu $x(n) = A\\cos(\\omega_0 n)$ thu được khi lấy mẫu với $F_s = 1000\\text{ Hz}$ (biết $F < 500\\text{ Hz}$). Cặp giá trị tần số tương tự $F$ và tần số góc rời rạc $\\omega_0$ là:",
    "options": [
      "$F = 100\\text{ Hz},\\ \\omega_0 = \\frac{\\pi}{5}\\text{ rad/mẫu}$",
      "$F = 100\\text{ Hz},\\ \\omega_0 = \\frac{2\\pi}{5}\\text{ rad/mẫu}$",
      "$F = 200\\text{ Hz},\\ \\omega_0 = \\frac{\\pi}{5}\\text{ rad/mẫu}$",
      "$F = 50\\text{ Hz},\\ \\omega_0 = \\frac{\\pi}{10}\\text{ rad/mẫu}$"
    ],
    "answer": 0,
    "explanation": "Hai đỉnh dương liên tiếp ở $n=0$ và $n=10 \\implies N_0 = 10$ mẫu. Do đó $F = \\frac{1000}{10} = 100\\text{ Hz}$ và $\\omega_0 = \\frac{2\\pi}{N_0} = \\frac{\\pi}{5}$ rad/mẫu.",
    "trapNote": "Không nhầm giữa tần số chuẩn hóa $f_0 = 0.1$ và tần số góc $\\omega_0 = 2\\pi f_0 = \\pi/5$."
  },
  {
    "id": "N016",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q08",
    "source": "Phát triển từ Q08 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.16666666666666666,
      "amp": 3,
      "nMax": 18,
      "xStep": 3,
      "title": "Đồ thị dãy sin rời rạc với Fs = 1200 Hz (n = 0..18)"
    },
    "question": "Hình dưới biểu diễn $3$ chu kỳ trọn vẹn của dãy $x(n)$ trong đoạn $n \\in [0, 18]$ khi lấy mẫu ở $F_s = 1200\\text{ Hz}$ (biết $F < F_s/2$). Tần số tương tự $F$ của tín hiệu gốc bằng:",
    "options": [
      "$400\\text{ Hz}$",
      "$200\\text{ Hz}$",
      "$100\\text{ Hz}$",
      "$300\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Trong đoạn $18$ mẫu từ $n=0$ đến $n=18$ có đúng $3$ chu kỳ $\\implies N_0 = \\frac{18}{3} = 6$ mẫu/chu kỳ. Vậy $F = \\frac{F_s}{N_0} = \\frac{1200}{6} = 200\\text{ Hz}$.",
    "trapNote": "Đếm số chu kỳ trọn vẹn trên đoạn dài giúp xác định $N_0$ chính xác ngay cả khi đỉnh thực không rơi đúng mẫu nguyên (như ở $n=1.5$)."
  },
  {
    "id": "N017",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q09",
    "source": "Phát triển từ Q09 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.25,
      "amp": 8,
      "nMax": 16,
      "xStep": 2,
      "title": "Dãy cos rời rạc lấy mẫu ở Fs = 800 Hz (chu kỳ ngắn)"
    },
    "question": "Đồ thị dưới biểu diễn dãy mẫu thu được khi lấy mẫu tín hiệu $x_a(t) = 8\\cos(2\\pi F t)$ ở tần số $F_s = 800\\text{ Hz}$. Giá trị $F$ nào dưới đây thỏa mãn $F \\in (500, 700)\\text{ Hz}$ và tạo ra <b>đúng hệt</b> dãy mẫu này?",
    "options": [
      "$F = 200\\text{ Hz}$",
      "$F = 550\\text{ Hz}$",
      "$F = 600\\text{ Hz}$",
      "$F = 650\\text{ Hz}$"
    ],
    "answer": 2,
    "explanation": "Từ đồ thị, dãy mẫu là $\\{8, 0, -8, 0, 8, \\dots\\}$ với chu kỳ $N_0 = 4 \\implies f_0 = 0.25$, ứng với tần số băng gốc $F_{\\text{gốc}} = 200\\text{ Hz}$. Tập hợp các tần số cos gây chồng phổ đồng nhất là $kF_s \\pm 200$. Với $k=1$ và dấu trừ: $800 - 200 = 600\\text{ Hz} \\in (500, 700)\\text{ Hz}$.",
    "trapNote": "Kiểm tra điều kiện $F \\in (500, 700)\\text{ Hz}$ để loại đáp án băng gốc $200\\text{ Hz}$!"
  },
  {
    "id": "N018",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q11",
    "source": "Phát triển từ Q11 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.2,
      "overlayF": 1.2,
      "amp": 5,
      "nMax": 10,
      "xStep": 1,
      "title": "Hai sóng cos đi qua cùng điểm mẫu tròn khi Fs = 50 Hz"
    },
    "question": "Trên đồ thị lấy mẫu ở $F_s = 50\\text{ Hz}$, đường cong mờ là sóng $x_1(t) = 5\\cos(2\\pi \\cdot 10t)$ còn đường nét đứt cam là sóng $x_2(t) = 5\\cos(2\\pi F_2 t)$ dao động nhanh hơn ($F_2 \\in (50, 75)\\text{ Hz}$) nhưng cắt qua đúng tất cả các chấm mẫu tròn. Tính $F_2$ và tần số góc rời rạc $\\omega_0$:",
    "options": [
      "$F_2 = 40\\text{ Hz},\\ \\omega_0 = 0.4\\pi$",
      "$F_2 = 55\\text{ Hz},\\ \\omega_0 = 0.2\\pi$",
      "$F_2 = 65\\text{ Hz},\\ \\omega_0 = 0.4\\pi$",
      "$F_2 = 60\\text{ Hz},\\ \\omega_0 = 0.4\\pi$"
    ],
    "answer": 3,
    "explanation": "Từ đồ thị, chu kỳ mẫu là $N_0 = 5 \\implies f_0 = 0.2$ và $\\omega_0 = 2\\pi(0.2) = 0.4\\pi$. Với $F_2 = kF_s + F_1 = 50 + 10 = 60\\text{ Hz} \\in (50, 75)\\text{ Hz}$ (gồm đúng $1$ bước $F_s$ cộng $10\\text{ Hz}$), dãy mẫu trùng khớp hoàn toàn.",
    "trapNote": "Loại ngay $40\\text{ Hz}$ vì nằm ngoài khoảng $(50, 75)\\text{ Hz}$ đề bài giới hạn."
  },
  {
    "id": "N019",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q12",
    "source": "Phát triển từ Q12 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.2,
      "overlayF": 1.2,
      "amp": 4,
      "nMax": 10,
      "xStep": 1,
      "title": "Hiện tượng aliasing của sóng sin ở Fs = 100 Hz"
    },
    "question": "Đưa sóng $x_a(t) = 4\\sin(2\\pi F t)$ với $F \\in (100, 150)\\text{ Hz}$ qua bộ lấy mẫu $F_s = 100\\text{ Hz}$ thu được đồ thị mẫu trùng với sóng băng gốc nét mờ $F_1 = 20\\text{ Hz}$ như hình (hãy để ý dấu tại $n=1$ dương). Tần số $F$ chính xác là:",
    "options": [
      "$F = 120\\text{ Hz}$",
      "$F = 80\\text{ Hz}$",
      "$F = 180\\text{ Hz}$",
      "$F = 140\\text{ Hz}$"
    ],
    "answer": 0,
    "explanation": "Vì $\\sin\\left(2\\pi\\frac{F}{100}n\\right) = +\\sin\\left(2\\pi\\frac{20}{100}n\\right)$ cùng dấu tại $n=1$ nên $F$ có dạng $kF_s + 20$. Với $k=1$: $F = 100 + 20 = 120\\text{ Hz} \\in (100, 150)\\text{ Hz}$. (Nếu là $F = kF_s - 20 = 80$ hoặc $180\\text{ Hz}$ thì tại $n=1$ giá trị sẽ bị âm).",
    "trapNote": "Với hàm $\\sin$, tần số $kF_s + F_1$ giữ nguyên dấu, còn $kF_s - F_1$ bị lật ngược dấu!"
  },
  {
    "id": "N020",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q12",
    "source": "Phát triển từ Q12 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": -0.1,
      "amp": 3,
      "nMax": 20,
      "xStep": 2,
      "title": "Dãy mẫu từ x_a(t) = 3 sin(2πFt) ở Fs = 500 Hz (400 < F < 500 Hz)"
    },
    "question": "Tín hiệu $x_a(t) = 3\\sin(2\\pi F t)$ với $400\\text{ Hz} < F < 500\\text{ Hz}$ được lấy mẫu ở $F_s = 500\\text{ Hz}$ cho ra đồ thị mẫu như hình dưới (đi xuống $-3$ tại $n=2, 3$ rồi lên $+3$ tại $n=7, 8$). Tần số $F$ của tín hiệu gốc là:",
    "options": [
      "$F = 400\\text{ Hz}$",
      "$F = 450\\text{ Hz}$",
      "$F = 425\\text{ Hz}$",
      "$F = 475\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Chu kỳ trên đồ thị là $N_0 = 10$ mẫu ($f_{\\text{alias}} = 50/500 = 0.1$) nhưng dấu của $\\sin$ bị đảo ngược thành $-3\\sin(2\\pi \\cdot 50\\frac{n}{500})$. Do đó $F = F_s - 50 = 500 - 50 = 450\\text{ Hz}$.",
    "trapNote": "Quan sát chiều đi lên hay đi xuống từ $n=0$ quyết định có bị trừ khỏi $F_s$ hay không."
  },
  {
    "id": "N021",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q07",
    "source": "Phát triển từ Q07 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.16666666666666666,
      "amp": 5,
      "nMax": 12,
      "xStep": 1,
      "title": "Dãy x(n) = 5 cos(ω₀n) quan sát trên n = 0..12"
    },
    "question": "Từ đồ thị dãy tuần hoàn $x(n) = 5\\cos(\\omega_0 n)$ trên đoạn $n = 0..12$ (không bị chồng phổ, $0 < \\omega_0 < \\pi$), chu kỳ cơ bản $N_0$ và tần số góc $\\omega_0$ của tín hiệu là:",
    "options": [
      "$N_0 = 12$, $\\omega_0 = \\frac{\\pi}{6}$",
      "$N_0 = 4$, $\\omega_0 = \\frac{\\pi}{2}$",
      "$N_0 = 6$, $\\omega_0 = \\frac{\\pi}{3}$",
      "$N_0 = 3$, $\\omega_0 = \\frac{2\\pi}{3}$"
    ],
    "answer": 2,
    "explanation": "Trên đồ thị, $x(0) = x(6) = x(12) = 5$ và $x(3) = x(9) = -5$, chứng tỏ $1$ chu kỳ dài đúng $N_0 = 6$ mẫu $\\implies \\omega_0 = \\frac{2\\pi}{6} = \\frac{\\pi}{3}$ rad/mẫu.",
    "trapNote": "Tránh đọc nhầm hết cửa sổ $12$ mẫu thành $1$ chu kỳ."
  },
  {
    "id": "N022",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q10",
    "source": "Phát triển từ Q10 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "sin",
      "f": 0.25,
      "amp": 2,
      "nMax": 12,
      "xStep": 1,
      "title": "Dãy sin rời rạc tại tần số f₀ = 0.25 (Fs = 400 Hz)"
    },
    "question": "Dãy mẫu bên dưới thu được khi lấy mẫu tín hiệu tương tự thuần sin ở $F_s = 400\\text{ Hz}$ (thỏa mãn điều kiện Nyquist). Tần số tương tự tối đa còn có thể nâng lên mà <b>không xảy ra hiện tượng chồng phổ (aliasing)</b> nếu giữ nguyên $F_s = 400\\text{ Hz}$ là nhỏ hơn bao nhiêu?",
    "options": [
      "$100\\text{ Hz}$",
      "$400\\text{ Hz}$",
      "$800\\text{ Hz}$",
      "$200\\text{ Hz}$"
    ],
    "answer": 3,
    "explanation": "Định lý lấy mẫu Nyquist–Shannon yêu cầu $F_{\\max} < F_s / 2 = 400 / 2 = 200\\text{ Hz}$. Tín hiệu vẽ trên hình đang ở $F = 0.25 \\times 400 = 100\\text{ Hz}$, vẫn còn nâng tối đa tới dưới $200\\text{ Hz}$.",
    "trapNote": "Đề hỏi ngưỡng giới hạn aliasing của hệ thống lấy mẫu ($F_s/2$), không hỏi tần số $100\\text{ Hz}$ đang vẽ."
  },
  {
    "id": "N023",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q11",
    "source": "Phát triển từ Q11 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.5,
      "amp": 7,
      "nMax": 10,
      "xStep": 1,
      "title": "Dãy mẫu dao động đan dấu (+7, -7, +7, ...) ở Fs = 1000 Hz"
    },
    "question": "Một sóng tương tự $x_a(t) = 7\\cos(2\\pi F t)$ lấy mẫu ở $F_s = 1000\\text{ Hz}$ tạo ra dãy luân phiên $\\{7, -7, 7, -7, \\dots\\}$ như hình vẽ. Những giá trị nào của $F$ đều tạo ra đúng dãy mẫu này?",
    "options": [
      "$F = 500\\text{ Hz}$ hoặc $F = 1500\\text{ Hz}$",
      "$F = 250\\text{ Hz}$ hoặc $F = 750\\text{ Hz}$",
      "Chỉ duy nhất $F = 500\\text{ Hz}$",
      "$F = 1000\\text{ Hz}$ hoặc $F = 2000\\text{ Hz}$"
    ],
    "answer": 0,
    "explanation": "Dãy $\\{7, -7, 7, -7\\dots\\} = 7\\cos(\\pi n) = 7\\cos\\left(2\\pi \\frac{500}{1000}n\\right)$, ứng với $f_0 = 0.5$. Các tần số cùng tạo ra $f_0 = 0.5$ là $F = (k + 0.5)F_s = 500, 1500, 2500\\text{ Hz}\\dots$",
    "trapNote": "Tại đúng biên Nyquist $F = F_s/2$, hàm $\\cos$ cho $\\pm A$ còn hàm $\\sin(\\pi n) \\equiv 0$ mất hoàn toàn tín hiệu!"
  },
  {
    "id": "N024",
    "lesson": 2,
    "lessonTitle": "Bài 2: Chuyển đổi tương tự – số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q09",
    "source": "Phát triển từ Q09 · Bài 2",
    "diagramId": null,
    "diagramSpec": {
      "type": "sampled_sine",
      "wave": "cos",
      "f": 0.125,
      "amp": 4,
      "nMax": 16,
      "xStep": 2,
      "title": "Tín hiệu cos lấy mẫu ở chu kỳ Ts = 0.5 ms (Fs = 2000 Hz)"
    },
    "question": "Đồ thị dưới biểu diễn tín hiệu tương tự $x_a(t)$ ($F < F_s/2$) được lấy mẫu với chu kỳ lấy mẫu $T_s = 0.5\\text{ ms}$. Chu kỳ thời gian thực $T_0$ và tần số góc tương tự $\\Omega_0$ của $x_a(t)$ bằng bao nhiêu?",
    "options": [
      "$T_0 = 8\\text{ ms},\\ \\Omega_0 = 250\\pi\\text{ rad/s}$",
      "$T_0 = 4\\text{ ms},\\ \\Omega_0 = 500\\pi\\text{ rad/s}$",
      "$T_0 = 4\\text{ ms},\\ \\Omega_0 = 250\\pi\\text{ rad/s}$",
      "$T_0 = 2\\text{ ms},\\ \\Omega_0 = 1000\\pi\\text{ rad/s}$"
    ],
    "answer": 1,
    "explanation": "Từ đồ thị, $1$ chu kỳ dài $N_0 = 8$ mẫu. Với $T_s = 0.5\\text{ ms}$, chu kỳ thời gian là $T_0 = N_0 T_s = 8 \\times 0.5 = 4\\text{ ms} = 0.004\\text{ s}$. Suy ra $F = 250\\text{ Hz}$ và $\\Omega_0 = 2\\pi F = 500\\pi\\text{ rad/s}$.",
    "trapNote": "Đừng quên nhân $N_0$ với chu kỳ $T_s = 0.5\\text{ ms}$ và đổi ms sang giây khi tính $\\Omega_0$ (rad/s)."
  },
  {
    "id": "N025",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q14",
    "source": "Phát triển từ Q14 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho dãy $x(n) = \\{-2,\\ 0,\\ 5,\\ \\underset{\\uparrow}{1},\\ -3,\\ 4\\}$ (mũi tên $\\uparrow$ chỉ vị trí gốc $n=0$). Biểu thức theo xung đơn vị và giá trị tổng $x(-2) + x(2)$ là:",
    "options": [
      "$x(n) = -2\\delta(n+3) + 5\\delta(n+1) + \\delta(n) - 3\\delta(n-1) + 4\\delta(n-2)$; tổng bằng $4$",
      "$x(n) = -2\\delta(n+2) + 5\\delta(n+1) + \\delta(n) - 3\\delta(n-1) + 4\\delta(n-2)$; tổng bằng $2$",
      "$x(n) = -2\\delta(n-3) + 5\\delta(n-1) + \\delta(n) - 3\\delta(n+1) + 4\\delta(n+2)$; tổng bằng $5$",
      "$x(n) = -2\\delta(n+3) + 5\\delta(n+1) + \\delta(n) - 3\\delta(n-1) + 4\\delta(n-2)$; tổng bằng $5$"
    ],
    "answer": 0,
    "explanation": "Vị trí mũi tên là $n=0 \\implies x(0)=1$. Đếm sang trái: $x(-1)=5, x(-2)=0, x(-3)=-2$; đếm sang phải: $x(1)=-3, x(2)=4$. Do đó $x(-2)+x(2) = 0 + 4 = 4$.",
    "trapNote": "Để ý phần tử $0$ nằm giữa $-2$ và $5$: chỉ số lần lượt là $-3, -2, -1, 0$!"
  },
  {
    "id": "N026",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q15",
    "source": "Phát triển từ Q15 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tín hiệu $x(n) = u(n - 1) - u(n - 5)$ trùng với biểu thức nào sau đây?",
    "options": [
      "$\\mathrm{rect}_4(n - 1)$",
      "$\\mathrm{rect}_5(n - 1)$",
      "$\\delta(n-1) + \\delta(n-2) + \\delta(n-3) + \\delta(n-4) + \\delta(n-5)$",
      "$\\mathrm{rect}_4(n)$"
    ],
    "answer": 0,
    "explanation": "$u(n-1) - u(n-5)$ bằng $1$ tại $n \\in \\{1, 2, 3, 4\\}$ (gồm $4$ mẫu liên tiếp bắt đầu từ $n=1$) và bằng $0$ ở mọi nơi khác, chính là xung chữ nhật $\\mathrm{rect}_4(n - 1)$.",
    "trapNote": "Xung $\\mathrm{rect}_N(n - n_0)$ có $N$ mẫu từ $n_0$ đến $n_0 + N - 1$ (không lấy tại $n = 5$)."
  },
  {
    "id": "N027",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q16",
    "source": "Phát triển từ Q16 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho tín hiệu phức $x(n) = (-1.5)^n e^{j\\frac{\\pi}{4}n}$. Khi viết dưới dạng cực $x(n) = |x(n)| e^{j\\theta(n)}$, biên độ $|x(n)|$ và góc pha $\\theta(n)$ bằng:",
    "options": [
      "$|x(n)| = (1.5)^n,\\ \\theta(n) = \\frac{\\pi}{4}n$",
      "$|x(n)| = (1.5)^n,\\ \\theta(n) = \\frac{5\\pi}{4}n$",
      "$|x(n)| = (-1.5)^n,\\ \\theta(n) = \\frac{\\pi}{4}n$",
      "$|x(n)| = (1.5)^n,\\ \\theta(n) = -\\frac{\\pi}{4}n$"
    ],
    "answer": 1,
    "explanation": "Vì $-1 = e^{j\\pi}$, ta viết $-1.5 = 1.5 e^{j\\pi} \\implies x(n) = (1.5)^n e^{j\\pi n} e^{j\\frac{\\pi}{4}n} = (1.5)^n e^{j\\frac{5\\pi}{4}n}$. Mô-đun luôn dương $(1.5)^n$, pha tăng thêm $\\pi n$.",
    "trapNote": "Bẫy dấu âm ở cơ số thực: $-r = r e^{j\\pi}$, không được giữ $(-1.5)^n$ làm mô-đun!"
  },
  {
    "id": "N028",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q17",
    "source": "Phát triển từ Q17 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Năng lượng $E$ và công suất trung bình $P$ của tín hiệu thực $x(n) = 4\\cos\\left(\\frac{\\pi}{3}n\\right)$ lần lượt là:",
    "options": [
      "$E = 16,\\ P = 8$",
      "$E = \\infty,\\ P = 16$",
      "$E = \\infty,\\ P = 8$",
      "$E = 8,\\ P = 0$"
    ],
    "answer": 2,
    "explanation": "Tín hiệu sin/cos thực tuần hoàn tồn tại trên $(-\\infty, \\infty)$ nên năng lượng $E = \\infty$. Công suất trung bình trên $1$ chu kỳ $N_0=6$ của $A\\cos(\\omega_0 n)$ ($\\omega_0 \\neq 0, \\pi$) là $P = \\frac{A^2}{2} = \\frac{4^2}{2} = 8$.",
    "trapNote": "Phân biệt $A e^{j\\omega_0 n}$ có $P = A^2$, còn $A\\cos(\\omega_0 n)$ thực có $P = A^2/2$!"
  },
  {
    "id": "N029",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q18",
    "source": "Phát triển từ Q18 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tính công suất trung bình $P$ của tín hiệu $x(n) = 3u(n - 4)$:",
    "options": [
      "$P = 9$",
      "$P = 3$",
      "$P = 0$",
      "$P = 4.5$"
    ],
    "answer": 3,
    "explanation": "$P = \\lim_{N\\to\\infty} \\frac{1}{2N+1}\\sum_{n=-N}^{N} |3u(n-4)|^2 = \\lim_{N\\to\\infty} \\frac{9(N-3)}{2N+1} = \\frac{9}{2} = 4.5$. Việc dịch chỉ số sang $n=4$ không làm thay đổi giới hạn khi $N \\to \\infty$.",
    "trapNote": "Vì giới hạn tính trên $[-N, N]$ (chiều dài $2N+1$) nhưng chỉ khác $0$ trên $[4, N]$, kết quả luôn chia $2$ chứ không phải $9$."
  },
  {
    "id": "N030",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q19",
    "source": "Phát triển từ Q19 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tính năng lượng $E$ của tín hiệu $x(n) = 3\\left(-\\frac{1}{3}\\right)^{n - 2} u(n - 2)$:",
    "options": [
      "$E = \\frac{81}{8}$",
      "$E = \\frac{9}{8}$",
      "$E = \\frac{27}{4}$",
      "$E = 9$"
    ],
    "answer": 0,
    "explanation": "Đặt $m = n - 2 \\ge 0$: $E = \\sum_{m=0}^{\\infty} 9\\left(\\frac{1}{9}\\right)^m = \\frac{9}{1 - 1/9} = \\frac{81}{8}$.",
    "trapNote": "Khi tính năng lượng phải bình phương cả hệ số $3$ (thành $9$) và bình phương công bội $-1/3$ (thành $+1/9$)."
  },
  {
    "id": "N031",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q20",
    "source": "Phát triển từ Q20 · Bài 3",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hai tín hiệu $x_1(n) = (0.8)^n u(n)$ và $x_2(n) = n\\,u(n)$. Nhận xét nào sau đây đúng?",
    "options": [
      "Cả hai đều là tín hiệu công suất",
      "$x_1(n)$ là tín hiệu năng lượng ($E < \\infty, P = 0$), còn $x_2(n)$ không phải tín hiệu năng lượng cũng không phải tín hiệu công suất ($E = P = \\infty$)",
      "$x_1(n)$ là tín hiệu công suất, $x_2(n)$ là tín hiệu năng lượng",
      "$x_1(n)$ có $E = 25/9$, còn $x_2(n)$ là tín hiệu công suất"
    ],
    "answer": 1,
    "explanation": "Với $x_1(n)$: $E_1 = \\frac{1}{1 - 0.64} = \\frac{25}{9} < \\infty \\implies P_1 = 0$ (tín hiệu năng lượng). Với $x_2(n) = n u(n)$: biên độ tăng ra vô hạn khi $n \\to \\infty$ nên $E_2 = \\infty$ và $P_2 = \\infty$ (không thuộc cả hai loại).",
    "trapNote": "Nếu đáp án D nói '$x_2(n)$ là tín hiệu công suất' là sai vì $P_2 = \\infty$, không hữu hạn khác $0$."
  },
  {
    "id": "N032",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q14",
    "source": "Phát triển từ Q14 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": 3,
        "-1": -1,
        "0": 2,
        "1": 0,
        "2": -4,
        "3": 1
      },
      "nMin": -3,
      "nMax": 4,
      "yMin": -5,
      "yMax": 4,
      "yStep": 1,
      "title": "Đồ thị tín hiệu rời rạc x(n)",
      "showValues": true
    },
    "question": "Biểu diễn tín hiệu $x(n)$ trên đồ thị dưới đây dưới dạng tổng các xung đơn vị $\\delta(n)$ là:",
    "options": [
      "$x(n) = 3\\delta(n+2) - \\delta(n+1) + 2\\delta(n) - 4\\delta(n-2) + \\delta(n-3)$",
      "$x(n) = 3\\delta(n-2) - \\delta(n-1) + 2\\delta(n) - 4\\delta(n+2) + \\delta(n+3)$",
      "$x(n) = 3\\delta(n+2) - \\delta(n+1) + 2\\delta(n) + \\delta(n-1) - 4\\delta(n-2)$",
      "$x(n) = 3\\delta(n+2) + \\delta(n+1) + 2\\delta(n) - 4\\delta(n-2) + \\delta(n-3)$"
    ],
    "answer": 0,
    "explanation": "Đọc tung độ khác $0$ tại từng chỉ số $n$: $x(-2)=3$, $x(-1)=-1$, $x(0)=2$, $x(2)=-4$, $x(3)=1$. Mẫu tại $n=k$ đóng góp thành phần $x(k)\\delta(n-k)$.",
    "trapNote": "Chú ý dấu của $\\delta(n - k)$: mẫu ở $n = -2$ mang dấu cộng $\\delta(n+2)$, còn ở $n=2$ là $\\delta(n-2)$."
  },
  {
    "id": "N033",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q15",
    "source": "Phát triển từ Q15 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "1": 2,
        "2": 2,
        "3": 2,
        "4": 2,
        "5": 2
      },
      "nMin": -1,
      "nMax": 7,
      "yMin": 0,
      "yMax": 3,
      "yStep": 1,
      "title": "Đồ thị tín hiệu x(n)",
      "showValues": true
    },
    "question": "Công thức giải tích nào biểu diễn đúng tín hiệu $x(n)$ trong đồ thị dưới đây?",
    "options": [
      "$x(n) = 2\\,[u(n - 1) - u(n - 5)]$",
      "$x(n) = 2\\,[u(n - 1) - u(n - 6)]$",
      "$x(n) = 2\\,\\mathrm{rect}_5(n)$",
      "$x(n) = 2\\,[u(n) - u(n - 5)]$"
    ],
    "answer": 1,
    "explanation": "Tín hiệu có biên độ bằng $2$ tại $5$ mẫu liên tiếp $n \\in \\{1, 2, 3, 4, 5\\}$. Dùng hiệu hai hàm bước đơn vị: $2[u(n - 1) - u(n - 6)] = 2\\mathrm{rect}_5(n - 1)$.",
    "trapNote": "Cận trên phải là $u(n - 6)$ để mẫu tại $n = 5$ vẫn còn được giữ lại."
  },
  {
    "id": "N034",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q19",
    "source": "Phát triển từ Q19 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": -2,
        "-1": 1,
        "0": 4,
        "1": -1,
        "2": 2
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -3,
      "yMax": 5,
      "yStep": 1,
      "title": "Đồ thị tín hiệu hữu hạn x(n)",
      "showValues": true
    },
    "question": "Từ đồ thị $x(n)$ bên dưới (bằng $0$ với $|n| \\ge 3$), giá trị năng lượng $E$ và nhận xét về tính chẵn/lẻ của $x(n)$ là:",
    "options": [
      "$E = 10$, $x(n)$ là tín hiệu lẻ",
      "$E = 26$, $x(n)$ là tín hiệu lẻ",
      "$E = 26$, $x(n)$ không chẵn cũng không lẻ",
      "$E = 22$, $x(n)$ không chẵn cũng không lẻ"
    ],
    "answer": 2,
    "explanation": "Năng lượng $E = (-2)^2 + 1^2 + 4^2 + (-1)^2 + 2^2 = 4 + 1 + 16 + 1 + 4 = 26$. Vì $x(0) = 4 \\neq 0$ nên $x(n)$ không thể lẻ, đồng thời $x(-1) = 1 \\neq x(1) = -1$ nên cũng không chẵn.",
    "trapNote": "Một tín hiệu lẻ thực bắt buộc $x(0) = 0$."
  },
  {
    "id": "N035",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q18",
    "source": "Phát triển từ Q18 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": 4,
        "-1": 2,
        "0": 3,
        "1": -4,
        "2": 0
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -5,
      "yMax": 5,
      "yStep": 1,
      "title": "Đồ thị tín hiệu x(n) (x(n) = 0 ngoài [-2, 1])",
      "showValues": true
    },
    "question": "Tách tín hiệu $x(n)$ trên đồ thị thành thành phần chẵn $x_e(n)$ và thành phần lẻ $x_o(n)$. Cặp giá trị $(x_e(2),\\ x_o(1))$ bằng bao nhiêu?",
    "options": [
      "$(0,\\ -3)$",
      "$(2,\\ -1)$",
      "$(-2,\\ -3)$",
      "$(2,\\ -3)$"
    ],
    "answer": 3,
    "explanation": "$x_e(2) = \\frac{x(2) + x(-2)}{2} = \\frac{0 + 4}{2} = 2$; $x_o(1) = \\frac{x(1) - x(-1)}{2} = \\frac{-4 - 2}{2} = -3$.",
    "trapNote": "Dù $x(2) = 0$, $x_e(2)$ vẫn khác $0$ do đóng góp từ $x(-2) = 4$!"
  },
  {
    "id": "N036",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q21",
    "source": "Phát triển từ Q21 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "0": 2,
        "1": 4,
        "2": 1,
        "3": -1
      },
      "yMap": {
        "0": -1,
        "1": 1,
        "2": 4,
        "3": 2
      },
      "nMin": -1,
      "nMax": 5,
      "yMin": -2,
      "yMax": 5,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu y(n)",
      "showValues": true
    },
    "question": "Quan sát hai đồ thị $x(n)$ và $y(n)$ dưới đây. Biểu thức nào biểu diễn đúng $y(n)$ theo $x(n)$?",
    "options": [
      "$y(n) = x(3 - n)$",
      "$y(n) = x(n - 3)$",
      "$y(n) = x(-n - 3)$",
      "$y(n) = -x(n - 3)$"
    ],
    "answer": 0,
    "explanation": "Thử các điểm: $y(0) = -1 = x(3)$, $y(1) = 1 = x(2)$, $y(2) = 4 = x(1)$, $y(3) = 2 = x(0)$. Quy luật tổng quát là $y(n) = x(3 - n)$.",
    "trapNote": "Thay nhanh $n=0$ và $n=2$ vào từng đáp án để loại ngay đáp án nhiễu."
  },
  {
    "id": "N037",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q21",
    "source": "Phát triển từ Q21 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-1": 2,
        "0": 3,
        "1": -1,
        "2": 1
      },
      "yMap": {
        "-3": -2,
        "-2": -3,
        "-1": 1,
        "0": -1
      },
      "nMin": -4,
      "nMax": 3,
      "yMin": -4,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu gốc x(n)",
      "yTitle": "Tín hiệu biến đổi y(n)",
      "showValues": true
    },
    "question": "Cho hai tín hiệu $x(n)$ và $y(n)$ như đồ thị dưới đây. $y(n)$ thu được từ phép biến đổi nào lên $x(n)$?",
    "options": [
      "$y(n) = -x(n - 2)$",
      "$y(n) = -x(n + 2)$",
      "$y(n) = x(-n - 2)$",
      "$y(n) = x(n + 2)$"
    ],
    "answer": 1,
    "explanation": "Đỉnh dương $x(0) = 3$ dịch sang trái $2$ bước (về $n = -2$) đồng thời đổi dấu biên độ thành $y(-2) = -3$, suy ra $y(n) = -x(n + 2)$. Kiểm tra tiếp: $y(-3) = -x(-1) = -2$.",
    "trapNote": "Dịch sang TRÁI $2$ bước ứng với $n + 2$, dấu trừ phía ngoài lật ngược trục biên độ."
  },
  {
    "id": "N038",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q22",
    "source": "Phát triển từ Q22 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-3": 1,
        "-2": 4,
        "-1": -2,
        "0": 3,
        "1": 2,
        "2": -1,
        "3": 5,
        "4": 2
      },
      "yMap": {
        "-2": 1,
        "-1": -2,
        "0": 2,
        "1": 5
      },
      "nMin": -4,
      "nMax": 4,
      "yMin": -3,
      "yMax": 6,
      "yStep": 1,
      "xTitle": "Tín hiệu gốc x(n)",
      "yTitle": "Tín hiệu nén y(n)",
      "showValues": true
    },
    "question": "Cho hai đồ thị $x(n)$ và $y(n)$ bên dưới. Biểu thức đúng của $y(n)$ theo $x(n)$ là:",
    "options": [
      "$y(n) = x(2n - 1)$",
      "$y(n) = x(2n + 2)$",
      "$y(n) = x(2n + 1)$",
      "$y(n) = x(1 - 2n)$"
    ],
    "answer": 2,
    "explanation": "Kiểm tra: $y(0) = 2 = x(1)$, $y(1) = 5 = x(3)$, $y(-1) = -2 = x(-1)$, $y(-2) = 1 = x(-3)$. Tập chỉ số được trích là các số lẻ $2n + 1 \\implies y(n) = x(2n + 1)$.",
    "trapNote": "Cẩn thận với phép thử $x(1-2n)$: tại $n=1$, $x(1-2) = x(-1) = -2 \\neq 5$."
  },
  {
    "id": "N039",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q22",
    "source": "Phát triển từ Q22 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-3": -2,
        "-2": 1,
        "-1": 3,
        "0": 4,
        "1": 2,
        "2": -1,
        "3": 5
      },
      "yMap": {
        "-1": 5,
        "0": 2,
        "1": 3,
        "2": -2
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -3,
      "yMax": 6,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu y(n)",
      "showValues": true
    },
    "question": "Từ hai đồ thị $x(n)$ và $y(n)$ bên dưới, biểu thức chính xác của $y(n)$ là:",
    "options": [
      "$y(n) = x(2n + 1)$",
      "$y(n) = x(-2n - 1)$",
      "$y(n) = x(2 - 2n)$",
      "$y(n) = x(1 - 2n)$"
    ],
    "answer": 3,
    "explanation": "Thử lần lượt: $y(-1) = 5 = x(3)$, $y(0) = 2 = x(1)$, $y(1) = 3 = x(-1)$, $y(2) = -2 = x(-3)$. Công thức biến số tạo ra $\\{3, 1, -1, -3\\}$ khi $n = -1, 0, 1, 2$ chính là $1 - 2n$.",
    "trapNote": "Không giải bằng thứ tự dịch/đảo mò mẫm — luôn thế trực tiếp $n = -1, 0, 1$."
  },
  {
    "id": "N040",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q22",
    "source": "Phát triển từ Q22 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-1": 2,
        "0": 3,
        "1": -1
      },
      "yMap": {
        "-2": 2,
        "0": 3,
        "2": -1
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -2,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu nội suy chèn 0 y(n)",
      "showValues": true
    },
    "question": "Quan sát đồ thị $x(n)$ và tín hiệu $y(n)$ đã được giãn trục thời gian như hình vẽ ($y(n) = 0$ tại mọi $n$ lẻ). Phép toán đúng tạo ra $y(n)$ là:",
    "options": [
      "$y(n) = \\begin{cases} x(n/2), & n \\text{ chẵn} \\\\ 0, & n \\text{ lẻ} \\end{cases}$",
      "$y(n) = x(2n)$",
      "$y(n) = x(n - 1) + x(n + 1)$",
      "$y(n) = \\begin{cases} x(2n), & n \\text{ chẵn} \\\\ 0, & n \\text{ lẻ} \\end{cases}$"
    ],
    "answer": 0,
    "explanation": "Tại $n = -2, 0, 2$ chẵn: $y(-2)=2=x(-1)$, $y(0)=3=x(0)$, $y(2)=-1=x(1)$, tại $n=\\pm 1$ lẻ bằng $0$. Đây chính là phép giãn trục thời gian (chèn 0 hệ số $2$).",
    "trapNote": "Giãn $2$ lần tương ứng với $x(n/2)$ (chỉ xác định tại $n$ chia hết cho $2$), ngược lại $x(2n)$ là nén $2$ lần."
  },
  {
    "id": "N041",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q19",
    "source": "Phát triển từ Q19 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-2": 2,
        "-1": 3,
        "0": 1,
        "1": -3,
        "2": 2
      },
      "yMap": {
        "-1": 2,
        "0": 1,
        "1": 2
      },
      "nMin": -3,
      "nMax": 3,
      "yMin": -4,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu y(n) = x(2n)",
      "showValues": true
    },
    "question": "Cho $x(n)$ và $y(n) = x(2n)$ như đồ thị dưới đây. Tỷ số năng lượng $\\frac{E_y}{E_x}$ bằng bao nhiêu?",
    "options": [
      "$\\frac{E_y}{E_x} = \\frac{1}{2}$",
      "$\\frac{E_y}{E_x} = \\frac{1}{3}$",
      "$\\frac{E_y}{E_x} = 1$",
      "$\\frac{E_y}{E_x} = \\frac{9}{13}$"
    ],
    "answer": 1,
    "explanation": "Từ đồ thị: $E_x = 2^2 + 3^2 + 1^2 + (-3)^2 + 2^2 = 27$; $E_y = 2^2 + 1^2 + 2^2 = 9$. Suy ra $\\frac{E_y}{E_x} = \\frac{9}{27} = \\frac{1}{3}$.",
    "trapNote": "Không giống tín hiệu liên tục ($x(2t)$ luôn có năng lượng bằng $E_x/2$), với tín hiệu rời rạc phép nén $x(2n)$ bỏ mất các mẫu lẻ nên năng lượng phụ thuộc cụ thể vào các mẫu chẵn/lẻ."
  },
  {
    "id": "N042",
    "lesson": 3,
    "lessonTitle": "Bài 3: Tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q21",
    "source": "Phát triển từ Q21 · Bài 3",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "0": 1,
        "1": 3,
        "2": 3,
        "3": 1
      },
      "yMap": {
        "0": 1,
        "1": 2,
        "3": -2,
        "4": -1
      },
      "nMin": -1,
      "nMax": 5,
      "yMin": -3,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Tín hiệu sai phân y(n)",
      "showValues": true
    },
    "question": "Quan sát hai đồ thị $x(n)$ và $y(n)$ dưới đây. Phép toán tổ hợp nào đã tạo ra $y(n)$ từ $x(n)$?",
    "options": [
      "$y(n) = x(n + 1) - x(n)$",
      "$y(n) = x(n) + x(n - 1)$",
      "$y(n) = x(n) - x(n - 1)$",
      "$y(n) = x(n - 1) - x(n)$"
    ],
    "answer": 2,
    "explanation": "Thử $y(n) = x(n) - x(n-1)$: $y(0)=1-0=1$; $y(1)=3-1=2$; $y(2)=3-3=0$; $y(3)=1-3=-2$; $y(4)=0-1=-1$. Tất cả đều trùng khớp với đồ thị $y(n)$.",
    "trapNote": "Nếu lấy $x(n+1) - x(n)$ thì mẫu khác $0$ đầu tiên phải xuất hiện ở $n = -1$."
  },
  {
    "id": "N043",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q23",
    "source": "Phát triển từ Q23 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Xét hệ thống rời rạc $y(n) = x(n) + x(n - 1)\\cos(\\pi n)$. Kết luận nào sau đây về tính <b>tuyến tính</b> và <b>bất biến</b> của hệ là đúng?",
    "options": [
      "Hệ thống tuyến tính và bất biến theo thời gian",
      "Hệ thống không tuyến tính nhưng bất biến theo thời gian",
      "Hệ thống tuyến tính nhưng <b>không</b> bất biến (biến đổi theo thời gian)",
      "Hệ thống vừa không tuyến tính vừa biến đổi theo thời gian"
    ],
    "answer": 2,
    "explanation": "Hệ thống thỏa mãn tính xếp chồng (tuyến tính với $a x_1 + b x_2$). Tuy nhiên hệ số $\\cos(\\pi n) = (-1)^n$ phụ thuộc tường minh vào $n$: nếu dịch đầu vào $x_1(n) = x(n-1)$, đầu ra thực là $x(n-1)+x(n-2)(-1)^n \\neq y(n-1) = x(n-1)+x(n-2)(-1)^{n-1}$ $\\implies$ biến đổi theo thời gian.",
    "trapNote": "Bất kỳ hệ số nào chứa hàm của $n$ (như $n, \\cos(\\pi n), u(n)$) đứng độc lập với tín hiệu vào đều làm mất tính bất biến!"
  },
  {
    "id": "N044",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q24",
    "source": "Phát triển từ Q24 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Hệ thống mô tả bởi phương trình $y(n) = x(2n) - 3x(n - 1)$ thuộc loại nào?",
    "options": [
      "Tuyến tính và bất biến theo thời gian",
      "Không tuyến tính và bất biến theo thời gian",
      "Không tuyến tính và biến đổi theo thời gian",
      "Tuyến tính nhưng biến đổi theo thời gian (không bất biến)"
    ],
    "answer": 3,
    "explanation": "Dễ kiểm tra tính xếp chồng đúng với mọi tổ hợp $a x_1 + b x_2$ $\\implies$ <b>tuyến tính</b>. Nhưng phép nén thời gian $x(2n)$ làm $x(n - n_0)$ ra $x(2n - n_0) \\neq y(n - n_0) = x(2(n - n_0))$ $\\implies$ <b>không bất biến</b>.",
    "trapNote": "Đừng nhầm $y(n) = x(2n)$ là bất biến — phép nén/giãn thời gian luôn phá vỡ tính bất biến."
  },
  {
    "id": "N045",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q26",
    "source": "Phát triển từ Q26 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hai hệ thống: Hệ A: $y(n) = 3x(n) + \\sin[x(n - 1)]$; Hệ B: $y(n) = x(n) + 5$. Phát biểu nào sau đây <b>chính xác nhất</b>?",
    "options": [
      "Cả hai hệ A và B đều bất biến theo thời gian nhưng đều <b>phi tuyến</b> (không tuyến tính)",
      "Hệ A tuyến tính, hệ B phi tuyến",
      "Hệ A phi tuyến, hệ B tuyến tính và bất biến",
      "Cả hai hệ đều không bất biến theo thời gian"
    ],
    "answer": 0,
    "explanation": "Cả hai không chứa tham số phụ thuộc $n$ nên đều bất biến. Tuy nhiên hệ A chứa $\\sin[x(n-1)]$ và hệ B chứa hằng số cộng $+5$ (khi $x=0 \\implies y=5 \\neq 0$), nên <b>cả hai đều phi tuyến</b>.",
    "trapNote": "Hệ tuyến tính bắt buộc có đáp ứng bằng $0$ khi đầu vào bằng $0$ (zero-in $\\Rightarrow$ zero-out), nên $y(n)=x(n)+5$ là phi tuyến."
  },
  {
    "id": "N046",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q27",
    "source": "Phát triển từ Q27 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB có đáp ứng xung $h(n) = 2\\delta(n + 1) - \\delta(n - 2)$. Đáp ứng $y(n)$ của hệ khi đưa vào tín hiệu $x(n) = u(n) - u(n - 3)$ tại $n = 2$ bằng:",
    "options": [
      "$y(2) = 1$",
      "$y(2) = -1$",
      "$y(2) = 2$",
      "$y(2) = 0$"
    ],
    "answer": 1,
    "explanation": "Theo tính chất tổng chập với $\\delta$: $y(n) = 2x(n + 1) - x(n - 2)$. Với $x(n) = 1$ trên $\\{0, 1, 2\\}$: $y(2) = 2x(3) - x(0) = 2(0) - 1 = -1$.",
    "trapNote": "Không bỏ sót dấu cộng trong $\\delta(n + 1) \\iff x(n + 1)$ và kiểm kỹ biên của $u(n) - u(n-3)$."
  },
  {
    "id": "N047",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q28",
    "source": "Phát triển từ Q28 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB có $h(n) = 2\\delta(n) - \\delta(n - 1) + 3\\delta(n - 2)$ và đầu vào $x(n) = \\delta(n + 1) - 2\\delta(n - 1) + \\delta(n - 2)$. Hệ số đứng trước $\\delta(n - 3)$ trong kết quả $y(n) = x(n) * h(n)$ bằng bao nhiêu?",
    "options": [
      "$7$",
      "$4$",
      "$-7$",
      "$-5$"
    ],
    "answer": 2,
    "explanation": "Dùng nhân đa thức: $(z^{+1} - 2z^{-1} + z^{-2})(2 - z^{-1} + 3z^{-2})$. Số hạng bậc $z^{-3}$ có được từ $(-2z^{-1})(3z^{-2}) + (z^{-2})(-z^{-1}) = (-6 - 1)z^{-3} = -7z^{-3}$. Vậy $y(3) = -7$.",
    "trapNote": "Kiểm tra đủ mọi cặp chỉ số có tổng bằng $3$: $(1+2)$ và $(2+1)$."
  },
  {
    "id": "N048",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q29",
    "source": "Phát triển từ Q29 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một hệ thống TTBB có $h(n) = n + 1$ với $0 \\le n \\le 3$ và bằng $0$ với các $n$ khác. Khi đưa tín hiệu $x(n) = \\delta(n) - \\delta(n - 1) + 2\\delta(n - 2) + \\delta(n - 3)$ vào hệ, giá trị $y(4)$ bằng:",
    "options": [
      "$y(4) = 8$",
      "$y(4) = 2$",
      "$y(4) = 6$",
      "$y(4) = 4$"
    ],
    "answer": 3,
    "explanation": "Ta có $h = \\{1, 2, 3, 4\\}$ ($n=0..3$), $x = \\{1, -1, 2, 1\\}$ ($n=0..3$). Tính $y(4) = \\sum_{k=0}^{3} x(k)h(4 - k)$ (lưu ý $h(4) = 0$): $x(1)h(3) + x(2)h(2) + x(3)h(1) = (-1)(4) + (2)(3) + (1)(2) = -4 + 6 + 2 = 4$.",
    "trapNote": "Không lấy $x(0)h(4)$ vì $h(4) = 0$ (điều kiện $0 \\le n \\le 3$)."
  },
  {
    "id": "N049",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q30",
    "source": "Phát triển từ Q30 · Bài 4",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho $x(n) = n^2$ khi $|n| \\le 2$ và $0$ với $|n| > 2$. Xét hai hệ thống: $y_A(n) = \\frac{1}{3}[x(n+1) + x(n) + x(n-1)]$ và $y_B(n) = \\sum_{k=-2}^{2} x(n - k)$. Cặp giá trị $(y_A(2),\\ y_B(1))$ là:",
    "options": [
      "$(5/3,\\ 6)$",
      "$(3,\\ 6)$",
      "$(5/3,\\ 10)$",
      "$(4/3,\\ 5)$"
    ],
    "answer": 0,
    "explanation": "Các mẫu khác $0$ của $x$ tại $n=-2..2$ là $\\{4, 1, 0, 1, 4\\}$ và $x(3)=0$. Suy ra $y_A(2) = \\frac{1}{3}[x(3)+x(2)+x(1)] = \\frac{0+4+1}{3} = \\frac{5}{3}$, còn $y_B(1) = x(3)+x(2)+x(1)+x(0)+x(-1) = 0+4+1+0+1 = 6$.",
    "trapNote": "Nhầm $x(3) = 9$ là bẫy phổ biến: ngoài đoạn $[-2, 2]$ thì $x(n) = 0$!"
  },
  {
    "id": "N050",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q28",
    "source": "Phát triển từ Q28 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "0": 1,
        "1": 2,
        "2": -1
      },
      "yMap": {
        "0": 2,
        "1": 1,
        "2": -1
      },
      "nMin": -1,
      "nMax": 3,
      "yMin": -2,
      "yMax": 3,
      "yStep": 1,
      "xTitle": "Tín hiệu vào x(n)",
      "yTitle": "Đáp ứng xung h(n)",
      "xLabelY": "x(n)",
      "yLabelY": "h(n)",
      "showValues": true
    },
    "question": "Cho $x(n)$ và $h(n)$ có đồ thị bên dưới. Tính cặp giá trị $(y(1),\\ y(2))$ của đầu ra $y(n) = x(n) * h(n)$:",
    "options": [
      "$(5,\\ 1)$",
      "$(5,\\ -1)$",
      "$(3,\\ -1)$",
      "$(4,\\ 0)$"
    ],
    "answer": 1,
    "explanation": "Với $x=\\{1, 2, -1\\}$, $h=\\{2, 1, -1\\}$ (tại $n=0,1,2$): $y(1) = x(0)h(1)+x(1)h(0) = 1(1)+2(2) = 5$; $y(2) = x(0)h(2)+x(1)h(1)+x(2)h(0) = 1(-1)+2(1)+(-1)(2) = -1$.",
    "trapNote": "Đảo dấu hoặc thiếu số hạng chéo $x(1)h(1)$ dễ làm sai $y(2)$."
  },
  {
    "id": "N051",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q29",
    "source": "Phát triển từ Q29 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "-1": 2,
        "0": 1,
        "1": 3
      },
      "yMap": {
        "-1": 1,
        "0": -2,
        "1": 2
      },
      "nMin": -2,
      "nMax": 2,
      "yMin": -3,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu vào x(n)",
      "yTitle": "Đáp ứng xung h(n)",
      "xLabelY": "x(n)",
      "yLabelY": "h(n)",
      "showValues": true
    },
    "question": "Từ đồ thị $x(n)$ và $h(n)$ dưới đây (đều xác định từ $n = -1$ đến $n = 1$), giá trị $(y(0),\\ \\sum_{n=-\\infty}^{\\infty} y(n))$ với $y = x * h$ là:",
    "options": [
      "$(1,\\ 6)$",
      "$(5,\\ 12)$",
      "$(5,\\ 6)$",
      "$(3,\\ 6)$"
    ],
    "answer": 2,
    "explanation": "$y(0) = x(-1)h(1) + x(0)h(0) + x(1)h(-1) = 2(2) + 1(-2) + 3(1) = 5$. Tổng các mẫu đầu ra bằng tích hai tổng: $(2+1+3)(1-2+2) = 6 \\times 1 = 6$.",
    "trapNote": "Nhờ công thức $\\sum y(n) = (\\sum x)(\\sum h)$ bạn không cần tính toàn bộ dãy $y(n)$ mà vẫn tìm ra $\\sum y(n)$ ngay lập tức."
  },
  {
    "id": "N052",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q28",
    "source": "Phát triển từ Q28 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_pair",
      "xMap": {
        "1": 1,
        "2": 2,
        "3": 1
      },
      "yMap": {
        "-2": 2,
        "-1": 0,
        "0": 1,
        "1": 3
      },
      "nMin": -3,
      "nMax": 4,
      "yMin": 0,
      "yMax": 4,
      "yStep": 1,
      "xTitle": "Tín hiệu x(n)",
      "yTitle": "Đáp ứng xung h(n)",
      "xLabelY": "x(n)",
      "yLabelY": "h(n)",
      "showValues": true
    },
    "question": "Cho $x(n)$ và $h(n)$ trên hai đồ thị bên dưới. Miền chỉ số $[N_1, N_2]$ chứa tất cả các mẫu khác $0$ tiềm năng của $y(n) = x(n) * h(n)$ và giá trị $y(2)$ bằng:",
    "options": [
      "$[-1,\\ 4]$ và $y(2) = 7$",
      "$[-2,\\ 4]$ và $y(2) = 5$",
      "$[1,\\ 4]$ và $y(2) = 5$",
      "$[-1,\\ 4]$ và $y(2) = 5$"
    ],
    "answer": 3,
    "explanation": "Điểm bắt đầu: $N_1 = n_{x,\\min} + n_{h,\\min} = 1 + (-2) = -1$; điểm kết thúc: $N_2 = 3 + 1 = 4$. Tính $y(2) = x(1)h(1) + x(2)h(0) + x(3)h(-1) = 1(3) + 2(1) + 1(0) = 5$.",
    "trapNote": "Quy tắc vàng chiều dài tích chập: $[a, b] * [c, d] \\subset [a+c,\\ b+d]$."
  },
  {
    "id": "N053",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q31",
    "source": "Phát triển từ Q31 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "parallel_2",
      "labels": [
        "h₁(n)",
        "h₂(n)"
      ]
    },
    "question": "Hai hệ thống TTBB mắc song song như hình với $h_1(n) = \\delta(n) + 2\\delta(n-1) - \\delta(n-2)$ và $h_2(n) = -\\delta(n) + \\delta(n-1) + 4\\delta(n-2)$. Đáp ứng xung toàn hệ $h(n)$ là:",
    "options": [
      "$h(n) = 3\\delta(n - 1) + 3\\delta(n - 2)$",
      "$h(n) = 2\\delta(n) + 3\\delta(n - 1) + 3\\delta(n - 2)$",
      "$h(n) = 3\\delta(n - 1) - 3\\delta(n - 2)$",
      "$h(n) = \\delta(n) + 3\\delta(n - 1) + 3\\delta(n - 2)$"
    ],
    "answer": 0,
    "explanation": "Mắc song song với bộ cộng dấu $+$ cho $h(n) = h_1(n) + h_2(n) = (1-1)\\delta(n) + (2+1)\\delta(n-1) + (-1+4)\\delta(n-2) = 3\\delta(n-1) + 3\\delta(n-2)$.",
    "trapNote": "Tránh cộng nhầm $-1 + 4 = -3$ hoặc nhân hai đa thức thay vì cộng."
  },
  {
    "id": "N054",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q31",
    "source": "Phát triển từ Q31 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "parallel_2_sub",
      "labels": [
        "h₁(n)",
        "h₂(n)"
      ]
    },
    "question": "Cho hai hệ thống ghép theo sơ đồ bên dưới với bộ trừ ở nhánh dưới ($y = y_1 - y_2$). Biết $h_1(n) = \\mathrm{rect}_3(n)$ và $h_2(n) = \\delta(n) + 2\\delta(n - 1)$. Đáp ứng xung toàn hệ là:",
    "options": [
      "$h(n) = \\delta(n) - \\delta(n - 1) + \\delta(n - 2)$",
      "$h(n) = -\\delta(n - 1) + \\delta(n - 2)$",
      "$h(n) = 2\\delta(n) + 3\\delta(n - 1) + \\delta(n - 2)$",
      "$h(n) = \\delta(n - 1) - \\delta(n - 2)$"
    ],
    "answer": 1,
    "explanation": "Vì $\\mathrm{rect}_3(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$, suy ra $h(n) = h_1(n) - h_2(n) = (1-1)\\delta(n) + (1-2)\\delta(n-1) + \\delta(n-2) = -\\delta(n-1) + \\delta(n-2)$.",
    "trapNote": "Kiểm tra dấu trừ tại bộ tổng ở đầu ra trước khi chọn đáp án."
  },
  {
    "id": "N055",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q31",
    "source": "Phát triển từ Q31 · Bài 4",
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
    "question": "Cho 3 hệ thống TTBB ghép như sơ đồ với $h_1(n) = \\delta(n) + \\delta(n-1)$, $h_2(n) = 2\\delta(n) - \\delta(n-1)$, $h_3(n) = 2\\delta(n-1)$. Đáp ứng xung toàn hệ $h(n)$ là:",
    "options": [
      "$h(n) = 2\\delta(n) + \\delta(n - 1) - \\delta(n - 2)$",
      "$h(n) = 2\\delta(n) + 2\\delta(n - 1) + \\delta(n - 2)$",
      "$h(n) = 2\\delta(n) + 3\\delta(n - 1) + \\delta(n - 2)$",
      "$h(n) = 3\\delta(n) + 3\\delta(n - 1) + \\delta(n - 2)$"
    ],
    "answer": 2,
    "explanation": "Theo sơ đồ, $h(n) = h_1(n) * [h_2(n) + h_3(n)]$. Ta có $h_{23}(n) = 2\\delta(n) + \\delta(n-1)$. Nhân đa thức: $(1 + z^{-1})(2 + z^{-1}) = 2 + 3z^{-1} + z^{-2}$.",
    "trapNote": "Nhìn kỹ khối $h_1$ đứng nối tiếp phía trước nhánh song song $(h_2 \\parallel h_3)$."
  },
  {
    "id": "N056",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q31",
    "source": "Phát triển từ Q31 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "parallel_then_series",
      "labels": [
        "h₁(n)",
        "h₂(n)",
        "h₃(n)"
      ]
    },
    "question": "Cho sơ đồ 3 khối TTBB như hình với $h_1(n) = \\mathrm{rect}_2(n)$, $h_2(n) = \\delta(n-1)$, $h_3(n) = \\delta(n) - \\delta(n-1) + 2\\delta(n-2)$. Nếu tín hiệu vào là $x(n) = 2\\delta(n) + \\delta(n - 1)$, giá trị đầu ra $y(2)$ bằng:",
    "options": [
      "$y(2) = 0$",
      "$y(2) = 4$",
      "$y(2) = 3$",
      "$y(2) = 1$"
    ],
    "answer": 3,
    "explanation": "Ta có $h_{12} = [1, 2]$ ($n=0,1$). Chập với $h_3 = [1, -1, 2]$ được $h_{\\text{tđ}} = [1, 1, 0, 4]$ tại $n=0..3$. Với $x(n) = 2\\delta(n) + \\delta(n-1)$: $y(2) = 2h_{\\text{tđ}}(2) + h_{\\text{tđ}}(1) = 2(0) + 1 = 1$.",
    "trapNote": "Phân biệt $\\mathrm{rect}_2(n) = \\delta(n) + \\delta(n-1)$ với $2\\delta(n)$!"
  },
  {
    "id": "N057",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q32",
    "source": "Phát triển từ Q32 · Bài 4",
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
    "question": "Cho sơ đồ 4 khối TTBB như hình với $h_1(n) = \\mathrm{rect}_2(n)$, $h_2(n) = \\delta(n-1)$, $h_3(n) = \\delta(n) + 2\\delta(n-1)$, $h_4(n) = \\delta(n) - \\delta(n-2)$. Giá trị $h_{\\text{tđ}}(3)$ của đáp ứng xung toàn hệ bằng:",
    "options": [
      "$-3$",
      "$3$",
      "$0$",
      "$-1$"
    ],
    "answer": 0,
    "explanation": "$h_1 * h_2 = \\delta(n-1) + \\delta(n-2)$; cộng với $h_3$ được $h_{123} = \\delta(n) + 3\\delta(n-1) + \\delta(n-2)$. Nhân với $h_4 = 1 - z^{-2}$: $(1 + 3z^{-1} + z^{-2})(1 - z^{-2}) = 1 + 3z^{-1} - 3z^{-3} - z^{-4}$. Vậy $h_{\\text{tđ}}(3) = -3$.",
    "trapNote": "Số hạng $z^{-2}$ trong $h_{\\text{tđ}}$ triệt tiêu về $0$, còn tại $n=3$ đến từ $(3z^{-1})(-z^{-2}) = -3z^{-3}$."
  },
  {
    "id": "N058",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q32",
    "source": "Phát triển từ Q32 · Bài 4",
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
    "question": "Trong mạng 4 khối bên dưới: $h_1(n) = \\delta(n + 1)$, $h_2(n) = \\mathrm{rect}_2(n)$, $h_3(n) = \\delta(n) + \\delta(n - 1)$, $h_4(n) = \\delta(n) + 2\\delta(n - 1)$. Tính giá trị đáp ứng xung tương đương tại $n = 0$ và $n = 1$, tức cặp $(h(0),\\ h(1))$:",
    "options": [
      "$(2,\\ 5)$",
      "$(4,\\ 5)$",
      "$(4,\\ 3)$",
      "$(3,\\ 5)$"
    ],
    "answer": 1,
    "explanation": "Ta có $h_1 * h_2 = z^{+1}(1 + z^{-1}) = z^{+1} + 1$. Cộng song song $h_3 = 1 + z^{-1}$ được $h_{123} = z^{+1} + 2 + z^{-1}$. Chập với $h_4 = 1 + 2z^{-1}$: $(z^{+1} + 2 + z^{-1})(1 + 2z^{-1}) = z^{+1} + 4 + 5z^{-1} + 2z^{-2} \\implies (h(0), h(1)) = (4, 5)$.",
    "trapNote": "Biểu diễn $\\delta(n + 1) \\leftrightarrow z^{+1}$ giúp cộng/nhân đa thức LTI không bao giờ sai lệch chỉ số âm."
  },
  {
    "id": "N059",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q27",
    "source": "Phát triển từ Q27 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-1": 1,
        "0": 2,
        "1": -1,
        "2": 3
      },
      "nMin": -2,
      "nMax": 3,
      "yMin": -2,
      "yMax": 4,
      "yStep": 1,
      "title": "Đáp ứng xung h(n) của hệ thống TTBB",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Đưa tín hiệu nhảy bậc đơn vị $x(n) = u(n)$ vào hệ thống TTBB có đáp ứng xung $h(n)$ như đồ thị dưới đây (bằng $0$ với $n < -1$ và $n > 2$). Cặp giá trị đáp ứng bước $(y(0),\\ y(2))$ là:",
    "options": [
      "$(2,\\ 4)$",
      "$(3,\\ 4)$",
      "$(3,\\ 5)$",
      "$(1,\\ 5)$"
    ],
    "answer": 2,
    "explanation": "Đáp ứng với $u(n)$ là tổng tích lũy $y(n) = \\sum_{k=-\\infty}^{\\infty} h(k)u(n-k) = \\sum_{k=-\\infty}^{n} h(k)$. Do đó $y(0) = h(-1) + h(0) = 1 + 2 = 3$, và $y(2) = 1 + 2 - 1 + 3 = 5$.",
    "trapNote": "Đáp ứng bước $s(n) = \\sum_{k\\le n} h(k)$ vẫn tính cả mẫu $h(-1)$ nằm trước $n=0$ vì $u(0 - (-1)) = u(1) = 1$!"
  },
  {
    "id": "N060",
    "lesson": 4,
    "lessonTitle": "Bài 4: Hệ thống TTBB rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q31",
    "source": "Phát triển từ Q31 · Bài 4",
    "diagramId": null,
    "diagramSpec": {
      "type": "block_interconnect",
      "layout": "parallel_then_series",
      "labels": [
        "h₁(n)",
        "h₂(n)",
        "h₃(n)"
      ]
    },
    "question": "Cho sơ đồ 3 khối TTBB như hình với $h_1(n) = \\delta(n) + \\delta(n-1)$, $h_2(n) = \\delta(n-1)$, $h_3(n) = \\delta(n) - \\delta(n-1)$. Đưa $x(n) = \\mathrm{rect}_2(n)$ vào hệ, giá trị $y(2)$ bằng:",
    "options": [
      "$y(2) = 1$",
      "$y(2) = 2$",
      "$y(2) = -2$",
      "$y(2) = -1$"
    ],
    "answer": 3,
    "explanation": "Nhánh song song $(h_1 + h_2) = \\delta(n) + 2\\delta(n-1) \\leftrightarrow 1 + 2z^{-1}$. Nối tiếp $h_3 = 1 - z^{-1}$: $h_{\\text{tđ}} = (1+2z^{-1})(1-z^{-1}) = 1 + z^{-1} - 2z^{-2}$. Cho $x(n) = \\delta(n)+\\delta(n-1)$ đi qua: $y(2) = h_{\\text{tđ}}(2) + h_{\\text{tđ}}(1) = -2 + 1 = -1$.",
    "trapNote": "Nhìn rõ vị trí khối song song trước, khối nối tiếp sau trên hình!"
  },
  {
    "id": "N061",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q34",
    "source": "Phát triển từ Q34 · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho Hệ 1: $y(n) = x(n - 2)\\,u(n)$ và Hệ 2: $y(n) = x(n + 1)\\,u(-n)$. Phát biểu nào đúng về tính <b>nhân quả</b> của hai hệ thống?",
    "options": [
      "Hệ 1 nhân quả; Hệ 2 không nhân quả (vì tại $n = -1$, $y(-1) = x(0)$ phụ thuộc mẫu tương lai)",
      "Cả hai hệ đều nhân quả",
      "Hệ 1 không nhân quả; Hệ 2 nhân quả",
      "Cả hai hệ đều không nhân quả"
    ],
    "answer": 0,
    "explanation": "Hệ 1 chỉ dùng $x(n-2)$ (quá khứ) khi $n \\ge 0$ và bằng $0$ khi $n < 0$ $\\implies$ <b>nhân quả</b>. Hệ 2 khi $n = -1$ cho $y(-1) = x(0)u(1) = x(0)$ phụ thuộc giá trị tương lai $x(0)$ (với $0 > -1$) $\\implies$ <b>không nhân quả</b>.",
    "trapNote": "Luôn thay một vài giá trị âm ($n=-1, -2$) để kiểm tra $u(-n)$ và $x(n+1)$."
  },
  {
    "id": "N062",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q35",
    "source": "Phát triển từ Q35 · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Đáp ứng xung $h(n)$ nào sau đây mô tả một hệ thống TTBB vừa <b>nhân quả</b> vừa <b>ổn định BIBO</b>?",
    "options": [
      "$h(n) = (-0.6)^n u(n + 1)$",
      "$h(n) = (0.75)^n u(n - 1)$",
      "$h(n) = (1.2)^n u(n)$",
      "$h(n) = (-0.5)^n u(-n)$"
    ],
    "answer": 1,
    "explanation": "Nhân quả đòi hỏi $h(n) = 0$ với mọi $n < 0$: loại $u(n+1)$ (khác $0$ tại $n=-1$) và $u(-n)$ (khác $0$ tại $n<0$). Ổn định BIBO đòi hỏi $\\sum |h(n)| < \\infty$: $(1.2)^n u(n)$ phân kỳ, còn $(0.75)^n u(n-1)$ vừa $=0$ khi $n<0$ vừa hội tụ ($S = 0.75 / 0.25 = 3$).",
    "trapNote": "Nhớ đủ cả 2 vế: nhân quả ($h(n)=0,\\ n<0$) VÀ ổn định BIBO ($\\sum|h(n)|<\\infty$)."
  },
  {
    "id": "N063",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q36",
    "source": "Phát triển từ Q36 · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho Hệ 1: $y(n) = \\sin[x(n)]$ và Hệ 2: $y(n) = n\\,x(n)$. Kết luận nào đúng về tính <b>ổn định BIBO</b>?",
    "options": [
      "Cả hai hệ đều ổn định BIBO",
      "Hệ 1 không ổn định, Hệ 2 ổn định BIBO",
      "Hệ 1 ổn định BIBO; Hệ 2 <b>không</b> ổn định BIBO",
      "Cả hai hệ đều không ổn định BIBO"
    ],
    "answer": 2,
    "explanation": "Với mọi đầu vào bị chặn $|x(n)| \\le M_x$, Hệ 1 luôn cho $|y(n)| = |\\sin[x(n)]| \\le 1 < \\infty \\implies$ ổn định BIBO. Ngược lại Hệ 2 nếu cho $x(n) = u(n)$ ($|x(n)| \\le 1$) thì $y(n) = n\\,u(n) \\to \\infty \\implies$ không ổn định.",
    "trapNote": "Hệ $y(n) = n\\,x(n)$ không phải hệ TTBB; kiểm định BIBO luôn kiểm bằng định nghĩa: $|x(n)|\\le M_x \\Rightarrow |y(n)| \\le M_y$."
  },
  {
    "id": "N064",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q38",
    "source": "Phát triển từ Q38 · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Xét hệ thống TTBB có đáp ứng xung hai phía $h(n) = (0.4)^n u(n) + 3^n u(-n - 1)$. Kết luận nào đúng nhất?",
    "options": [
      "Không nhân quả, không ổn định BIBO vì chứa thành phần $3^n$",
      "Nhân quả và ổn định BIBO với $\\sum |h(n)| = \\frac{13}{6}$",
      "Không nhân quả nhưng ổn định BIBO với $\\sum |h(n)| = \\frac{5}{2}$",
      "Không nhân quả nhưng ổn định BIBO với $\\sum |h(n)| = \\frac{13}{6}$"
    ],
    "answer": 3,
    "explanation": "Vì $h(n) = 3^n \\neq 0$ tại $n \\le -1$ nên hệ <b>không nhân quả</b>. Tuy nhiên khi $n \\le -1$, đặt $m = -n \\ge 1$, chuỗi $3^{-m} = (1/3)^m$ giảm nhanh về $0$: $S = \\sum_{n=0}^{\\infty} (0.4)^n + \\sum_{m=1}^{\\infty} (1/3)^m = \\frac{1}{0.6} + \\frac{1/3}{2/3} = \\frac{5}{3} + \\frac{1}{2} = \\frac{13}{6} < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Thành phần $a^n u(-n-1)$ hội tụ khi $|a| > 1$ (ngược lại với $a^n u(n)$ đòi $|a| < 1$)!"
  },
  {
    "id": "N065",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q39",
    "source": "Phát triển từ Q39 · Bài 5",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống $T$ nhân quả có phương trình $y(n) = 4x(n) - 2x(n - 1)$ (với điều kiện ban đầu $x(-1) = 0$). Phương trình sai phân của hệ đảo nhân quả $T^{-1}$ nhận $y(n)$ làm đầu vào và khôi phục lại $x(n)$ là:",
    "options": [
      "$x(n) = 0.5\\,x(n - 1) + 0.25\\,y(n)$",
      "$x(n) = -0.5\\,x(n - 1) + 0.25\\,y(n)$",
      "$x(n) = 2\\,x(n - 1) + 0.25\\,y(n)$",
      "Hệ thống $T$ không khả nghịch vì không có thành phần hồi tiếp"
    ],
    "answer": 0,
    "explanation": "Từ $4x(n) = y(n) + 2x(n - 1)$, chia hai vế cho $4$ thu được $x(n) = 0.5\\,x(n - 1) + 0.25\\,y(n)$. Hệ đảo nhân quả này ổn định vì $|0.5| < 1$.",
    "trapNote": "Chú ý dấu cộng khi chuyển $-2x(n-1)$ sang vế đối diện, không để thành $-0.5$."
  },
  {
    "id": "N066",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q35",
    "source": "Phát triển từ Q35 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-3": -1,
        "-2": 2,
        "-1": 1
      },
      "nMin": -4,
      "nMax": 3,
      "yMin": -2,
      "yMax": 3,
      "yStep": 1,
      "title": "Đáp ứng xung h(n) (bằng 0 ngoài [-3, -1])",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Một hệ thống TTBB có đáp ứng xung $h(n)$ như đồ thị dưới đây ($h(n) = 0$ tại mọi $n \\ge 0$ và $n < -3$). Hệ thống này có đặc tính nào?",
    "options": [
      "Nhân quả và ổn định BIBO",
      "Phản nhân quả và ổn định BIBO ($S = 4$)",
      "Không nhân quả nhưng không ổn định BIBO",
      "Phản nhân quả và không ổn định BIBO"
    ],
    "answer": 1,
    "explanation": "Vì $h(n) = 0$ với mọi $n > 0$ (thực tế $n \\ge 0$) nên hệ thống <b>phản nhân quả</b> (chỉ phụ thuộc tương lai). Số mẫu khác $0$ hữu hạn và $S = \\sum |h(n)| = |-1| + |2| + |1| = 4 < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Tổng tuyệt đối cộng $|{-1}| = +1$ (không lấy $-1 + 2 + 1 = 2$)."
  },
  {
    "id": "N067",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q35",
    "source": "Phát triển từ Q35 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 2,
        "1": -3,
        "2": 1,
        "3": 4
      },
      "nMin": -2,
      "nMax": 5,
      "yMin": -4,
      "yMax": 5,
      "yStep": 1,
      "title": "Đáp ứng xung h(n) (h(n) = 0 ngoài [0, 3])",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Quan sát đồ thị đáp ứng xung $h(n)$ của một hệ thống TTBB (hữu hạn $4$ mẫu từ $n=0$ đến $n=3$). Phát biểu nào đúng?",
    "options": [
      "Hệ không nhân quả vì có mẫu âm $h(1) = -3$",
      "Hệ nhân quả nhưng không ổn định BIBO",
      "Hệ nhân quả, ổn định BIBO với độ đo tổng tuyệt đối $S = 10$",
      "Hệ nhân quả, ổn định BIBO với độ đo tổng tuyệt đối $S = 4$"
    ],
    "answer": 2,
    "explanation": "Vì $h(n) = 0$ với mọi $n < 0$ (trục tung $n < 0$ đều bằng $0$) nên hệ <b>nhân quả</b> (giá trị biên độ âm $h(1)=-3$ không ảnh hưởng tính nhân quả). Ngoài ra $S = |2|+|-3|+|1|+|4| = 10 < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Cực kỳ hay nhầm: mẫu âm ở trục biên độ $h(1) = -3$ không liên quan gì đến chỉ số thời gian $n < 0$!"
  },
  {
    "id": "N068",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q37",
    "source": "Phát triển từ Q37 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 3,
        "1": 0.5,
        "2": 0.25,
        "3": 0.125,
        "4": 0.0625,
        "5": 0.03125
      },
      "nMin": -2,
      "nMax": 6,
      "yMin": 0,
      "yMax": 3.5,
      "yStep": 0.5,
      "title": "Đáp ứng xung h(n) = 2δ(n) + (0.5)ⁿ u(n) vẽ trên [-2, 6]",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Đồ thị dưới hiển thị các mẫu đầu của hệ thống TTBB có $h(n) = 2\\delta(n) + (0.5)^n u(n)$ (tiếp tục suy giảm lũy thừa với $n > 6$). Tính chất nhân quả và tổng $S = \\sum_{n=-\\infty}^{\\infty} |h(n)|$ bằng:",
    "options": [
      "Không nhân quả, ổn định BIBO với $S = 4$",
      "Nhân quả, không ổn định BIBO",
      "Nhân quả, ổn định BIBO với $S = 5$",
      "Nhân quả, ổn định BIBO với $S = 4$"
    ],
    "answer": 3,
    "explanation": "Với mọi $n < 0$, $h(n) = 0 \\implies$ <b>nhân quả</b>. Tổng tuyệt đối $S = 2 + \\sum_{n=0}^{\\infty} (0.5)^n = 2 + \\frac{1}{1 - 0.5} = 4 < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Cẩn thận tại $n=0$: công thức $2\\delta(0) + (0.5)^0 = 3$ đã bao gồm số hạng $n=0$ của tổng hình học $\\sum (0.5)^n$."
  },
  {
    "id": "N069",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q38",
    "source": "Phát triển từ Q38 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-2": -1,
        "0": 1,
        "1": -0.5,
        "2": 0.25,
        "3": -0.125,
        "4": 0.0625
      },
      "nMin": -3,
      "nMax": 5,
      "yMin": -1.5,
      "yMax": 1.5,
      "yStep": 0.5,
      "title": "Đáp ứng xung h(n) = -δ(n+2) + (-0.5)ⁿ u(n)",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Hệ thống TTBB có $h(n) = -\\delta(n + 2) + (-0.5)^n u(n)$ (đoạn $n \\in [-3, 5]$ như hình dưới). Nhận xét nào đúng?",
    "options": [
      "Không nhân quả, ổn định BIBO với $\\sum |h(n)| = 3$",
      "Không nhân quả, không ổn định vì đan dấu",
      "Nhân quả, ổn định BIBO với $\\sum |h(n)| = 3$",
      "Không nhân quả, ổn định BIBO với $\\sum |h(n)| = \\frac{5}{3}$"
    ],
    "answer": 0,
    "explanation": "Do $h(-2) = -1 \\neq 0$ nên hệ <b>không nhân quả</b>. Tổng trị tuyệt đối $\\sum |h(n)| = |-1| + \\sum_{n=0}^{\\infty} (0.5)^n = 1 + \\frac{1}{1 - 0.5} = 3 < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Không thay công thức $\\frac{1}{1 - (-0.5)} = \\frac{2}{3}$ khi tính ổn định BIBO — luôn phải lấy $|(-0.5)^n| = (0.5)^n$!"
  },
  {
    "id": "N070",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q37",
    "source": "Phát triển từ Q37 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 1,
        "1": 1.5,
        "2": 2.25,
        "3": 3.375,
        "4": 5.0625
      },
      "nMin": -2,
      "nMax": 5,
      "yMin": 0,
      "yMax": 6,
      "yStep": 1,
      "title": "Đáp ứng xung h(n) = (1.5)ⁿ u(n) vẽ trên [-2, 5]",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Cho hệ thống TTBB có đáp ứng xung $h(n) = (1.5)^n u(n)$ (xu hướng tiếp tục tăng theo hàm mũ khi $n > 5$). Kết luận đúng về hệ thống này là:",
    "options": [
      "Không nhân quả và không ổn định BIBO",
      "Nhân quả nhưng không ổn định BIBO",
      "Nhân quả và ổn định BIBO vì tại mỗi $n$ hữu hạn giá trị $h(n)$ hữu hạn",
      "Phản nhân quả và ổn định BIBO"
    ],
    "answer": 1,
    "explanation": "Hệ thống có $h(n) = 0$ với $n < 0$ nên <b>nhân quả</b>. Tuy nhiên khi $n \\to \\infty$, $|h(n)| = 1.5^n \\to \\infty \\implies \\sum_{n=0}^{\\infty} |h(n)| = \\infty$, nên hệ <b>không ổn định BIBO</b>.",
    "trapNote": "Ổn định BIBO xét tổng vô hạn $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$, không phải hữu hạn tại từng điểm."
  },
  {
    "id": "N071",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q38",
    "source": "Phát triển từ Q38 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "-4": 0.0625,
        "-3": 0.125,
        "-2": 0.25,
        "-1": 0.5,
        "0": 1,
        "1": 0.5,
        "2": 0.25,
        "3": 0.125,
        "4": 0.0625
      },
      "nMin": -4,
      "nMax": 4,
      "yMin": 0,
      "yMax": 1.25,
      "yStep": 0.25,
      "title": "Đáp ứng xung đối xứng hai phía h(n) = (0.5)^|n| (trích đoạn [-4, 4])",
      "yLabel": "h(n)",
      "showValues": true
    },
    "question": "Một bộ lọc làm mượt không nhân quả lý tưởng thực tế có đáp ứng xung hai phía $h(n) = (0.5)^{|n|}$ với mọi $n \\in \\mathbb{Z}$ (hình vẽ trích đoạn $[-4, 4]$). Kết luận nào đúng?",
    "options": [
      "Phản nhân quả, ổn định BIBO với $\\sum |h(n)| = 2$",
      "Không nhân quả, không ổn định BIBO",
      "Không nhân quả, ổn định BIBO với $\\sum_{n=-\\infty}^{\\infty} |h(n)| = 3$",
      "Nhân quả, ổn định BIBO với $\\sum_{n=-\\infty}^{\\infty} |h(n)| = 4$"
    ],
    "answer": 2,
    "explanation": "Do $h(n)$ khác $0$ ở cả $n < 0$ lẫn $n > 0$, hệ <b>không nhân quả</b> (và cũng không phản nhân quả). Tổng $\\sum_{n=-\\infty}^{\\infty} (0.5)^{|n|} = h(0) + 2\\sum_{n=1}^{\\infty} (0.5)^n = 1 + 2 \\cdot \\frac{0.5}{1 - 0.5} = 1 + 2 = 3 < \\infty \\implies$ <b>ổn định BIBO</b>.",
    "trapNote": "Cẩn thận phần $n=0$ chỉ được tính $1$ lần khi nhân đôi nhánh đối xứng!"
  },
  {
    "id": "N072",
    "lesson": 5,
    "lessonTitle": "Bài 5: Tính chất hệ thống rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q37",
    "source": "Phát triển từ Q37 · Bài 5",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        2
      ],
      "fb": [
        1.2
      ]
    },
    "question": "Cho hệ thống TTBB nhân quả thực hiện bởi sơ đồ khối phần tử trễ $D$ như hình dưới. Kết luận nào đúng về tính <b>ổn định BIBO</b> của hệ?",
    "options": [
      "Hệ ổn định BIBO vì chỉ có $1$ phần tử trễ $D$",
      "Hệ ổn định BIBO vì hệ số nhánh thẳng $b_0 = 2 > 1$",
      "Hệ ổn định BIBO với $h(n) = 2(0.8)^n u(n)$",
      "Hệ <b>không</b> ổn định BIBO vì $y(n) - 1.2y(n-1) = 2x(n)$ có cực tại $|a| = 1.2 > 1$"
    ],
    "answer": 3,
    "explanation": "Đọc phương trình sai phân từ sơ đồ: $y(n) = 2x(n) + 1.2y(n-1) \\iff y(n) - 1.2y(n-1) = 2x(n)$. Do hệ nhân quả nên $h(n) = 2(1.2)^n u(n)$, phân kỳ khi $n \\to \\infty$ ($|a| = 1.2 \\ge 1$) $\\implies$ <b>không ổn định BIBO</b>.",
    "trapNote": "Đọc đúng hệ số vòng hồi tiếp $1.2$ trên hình: $y(n) - a y(n-1) = b x(n)$ chỉ ổn định khi $|a| < 1$."
  },
  {
    "id": "N073",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q40",
    "source": "Phát triển từ Q40 · Bài 6",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống nhân quả mô tả bởi phương trình sai phân $y(n) = 0.5x(n) - 1.2x(n - 1) + 0.8x(n - 3) - 0.1x(n - 4)$. Phát biểu nào đúng?",
    "options": [
      "Hệ thống không truy hồi (FIR) bậc $4$, luôn ổn định BIBO",
      "Hệ thống truy hồi (IIR) bậc $4$, ổn định BIBO",
      "Hệ thống không truy hồi (FIR) bậc $3$ vì vắng mặt $x(n - 2)$",
      "Hệ thống truy hồi (IIR) bậc $1$"
    ],
    "answer": 0,
    "explanation": "Vế trái chỉ có $y(n)$ (không có các mẫu $y(n-k)$ với $k \\ge 1$) $\\implies$ <b>hệ thống không truy hồi (FIR)</b> và luôn ổn định BIBO. Độ trễ lớn nhất của đầu vào là $M = 4$ (tại $x(n-4)$) $\\implies$ bậc $4$.",
    "trapNote": "Việc khuyết số hạng $x(n-2)$ (tức $b_2 = 0$) không làm giảm bậc lớn nhất $M = 4$!"
  },
  {
    "id": "N074",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q40",
    "source": "Phát triển từ Q40 · Bài 6",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho phương trình sai phân $2y(n) - y(n - 1) + 0.5y(n - 3) = x(n) + 4x(n - 2)$ (giả sử điều kiện đầu bằng $0$). Hệ thống này thuộc loại nào và giá trị đáp ứng xung tại $n = 1$, $h(1)$, bằng bao nhiêu?",
    "options": [
      "Hệ FIR bậc $3$; $h(1) = 0.5$",
      "Hệ IIR bậc $3$; $h(1) = 0.25$",
      "Hệ IIR bậc $2$; $h(1) = 0.5$",
      "Hệ IIR bậc $3$; $h(1) = 1$"
    ],
    "answer": 1,
    "explanation": "Vì vế trái chứa $y(n-1), y(n-3)$ (hồi tiếp khác $0$) với trễ lớn nhất $N = 3$ và $M = 2$, đây là <b>hệ truy hồi (IIR) bậc $\\max(N, M) = 3$</b>. Tính $h(n)$ với $x(n) = \\delta(n)$: $2h(0) = 1 \\Rightarrow h(0) = 0.5$; $2h(1) - h(0) = 0 \\Rightarrow h(1) = 0.25$.",
    "trapNote": "Nhớ chia cho hệ số $a_0 = 2$ đứng trước $y(n)$ khi giải $h(0), h(1)$!"
  },
  {
    "id": "N075",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q43",
    "source": "Phát triển từ Q43 · Bài 6",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một hệ thống IIR nhân quả có phương trình sai phân $y(n) + 0.3y(n-1) - 0.1y(n-2) = 2x(n) - x(n-1) + 3x(n-2) + x(n-3)$. Nếu thực hiện theo <b>Dạng trực tiếp I</b> và <b>Dạng trực tiếp II (chuẩn tắc)</b> thì số phần tử trễ $D$ tối thiểu cần dùng lần lượt là:",
    "options": [
      "Dạng I: $6$ phần tử $D$; Dạng II: $2$ phần tử $D$",
      "Dạng I: $5$ phần tử $D$; Dạng II: $5$ phần tử $D$",
      "Dạng I: $5$ phần tử $D$; Dạng II: $3$ phần tử $D$",
      "Dạng I: $3$ phần tử $D$; Dạng II: $2$ phần tử $D$"
    ],
    "answer": 2,
    "explanation": "Ở Dạng trực tiếp I cần $M = 3$ phần tử trễ cho nhánh $x$ cộng với $N = 2$ phần tử trễ cho nhánh $y$, tổng cộng $3 + 2 = 5$ phần tử $D$. Ở Dạng trực tiếp II dùng chung dây trễ cho biến trung gian $w(n)$ nên chỉ cần $\\max(M, N) = \\max(3, 2) = 3$ phần tử $D$.",
    "trapNote": "Dạng trực tiếp II luôn tiết kiệm bộ nhớ hơn: $\\max(M, N)$ phần tử trễ thay vì $M + N$."
  },
  {
    "id": "N076",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q41",
    "source": "Phát triển từ Q41 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "fir",
      "b": [
        1,
        0,
        -2,
        3
      ]
    },
    "question": "Đọc phương trình sai phân của hệ thống không truy hồi thực hiện bởi sơ đồ khối phần tử trễ $D$ bên dưới:",
    "options": [
      "$y(n) = x(n) - 2x(n - 1) + 3x(n - 2)$",
      "$y(n) = x(n) - 2x(n - 3) + 3x(n - 4)$",
      "$y(n) = x(n) + 2x(n - 2) - 3x(n - 3)$",
      "$y(n) = x(n) - 2x(n - 2) + 3x(n - 3)$"
    ],
    "answer": 3,
    "explanation": "Từ trên xuống: nhánh $x(n)$ qua hệ số $1$; nhánh sau $1$ khối $D$ (tức $x(n-1)$) không lấy ra (hệ số $0$); nhánh sau $2$ khối $D$ qua $-2$; nhánh sau $3$ khối $D$ qua $3$. Suy ra $y(n) = x(n) - 2x(n-2) + 3x(n-3)$.",
    "trapNote": "Đếm kỹ số lượng khối $D$ đi qua trước khi rẽ ngang — khối $D$ đầu tiên không nối ra ngoài tương ứng $b_1 = 0$!"
  },
  {
    "id": "N077",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q41",
    "source": "Phát triển từ Q41 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "fir",
      "b": [
        3,
        -1,
        2
      ]
    },
    "question": "Cho sơ đồ khối hệ thống không truy hồi dưới đây. Nếu đưa tín hiệu nhảy bậc đơn vị $x(n) = u(n)$ vào hệ (trạng thái đầu bằng $0$), giá trị đầu ra $y(2)$ bằng bao nhiêu?",
    "options": [
      "$y(2) = 4$",
      "$y(2) = 2$",
      "$y(2) = 6$",
      "$y(2) = -1$"
    ],
    "answer": 0,
    "explanation": "Từ sơ đồ: $y(n) = 3x(n) - x(n - 1) + 2x(n - 2)$. Với $x(n) = u(n)$, tại $n=2$ ta có $x(2)=x(1)=x(0)=1 \\implies y(2) = 3(1) - 1 + 2(1) = 4$.",
    "trapNote": "Cộng đủ cả 3 nhánh tại $n=2$; tránh đọc nhầm hệ số $-1$ thành $+1$."
  },
  {
    "id": "N078",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q42",
    "source": "Phát triển từ Q42 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        2,
        -3
      ],
      "fb": [
        0.5
      ]
    },
    "question": "Hệ thống TTBB nhân quả thực hiện theo sơ đồ khối bên dưới có phương trình sai phân là:",
    "options": [
      "$y(n) + 0.5y(n - 1) = 2x(n) - 3x(n - 1)$",
      "$y(n) - 0.5y(n - 1) = 2x(n) - 3x(n - 1)$",
      "$y(n) - 0.5y(n - 1) = -3x(n) + 2x(n - 1)$",
      "$y(n) - 0.5y(n - 1) = 2x(n) + 3x(n - 1)$"
    ],
    "answer": 1,
    "explanation": "Nhánh thuận cộng cho $2x(n) - 3x(n - 1)$; nhánh hồi tiếp từ đầu ra qua trễ $D$ nhân $0.5$ rồi cộng vào cho $+0.5y(n-1)$ ở vế phải. Chuyển sang vế trái được $y(n) - 0.5y(n - 1) = 2x(n) - 3x(n - 1)$.",
    "trapNote": "Khi chuyển các số hạng $y(n-k)$ từ vế phải (sơ đồ cộng vào $y(n)$) sang vế trái, nhớ ĐỔI DẤU!"
  },
  {
    "id": "N079",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q42",
    "source": "Phát triển từ Q42 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        1,
        0,
        -1
      ],
      "fb": [
        -0.6,
        0.25
      ]
    },
    "question": "Đọc phương trình sai phân đúng của hệ thống IIR Dạng trực tiếp I dưới đây:",
    "options": [
      "$y(n) - 0.6y(n - 1) + 0.25y(n - 2) = x(n) - x(n - 2)$",
      "$y(n) + 0.6y(n - 1) - 0.25y(n - 2) = x(n) - x(n - 1)$",
      "$y(n) + 0.6y(n - 1) - 0.25y(n - 2) = x(n) - x(n - 2)$",
      "$y(n) + 0.6y(n - 1) + 0.25y(n - 2) = x(n) + x(n - 2)$"
    ],
    "answer": 2,
    "explanation": "Nhánh thuận: $b_0=1, b_1=0, b_2=-1 \\Rightarrow x(n) - x(n-2)$. Nhánh hồi tiếp: $-0.6y(n-1) + 0.25y(n-2)$ đi vào bộ cộng $y(n)$. Chuyển vế ta được $y(n) + 0.6y(n-1) - 0.25y(n-2) = x(n) - x(n-2)$.",
    "trapNote": "Quan sát nhánh $x(n-1)$ không nối hệ số nào ($b_1 = 0$), khác với $x(n-2)$ nối qua hệ số $-1$."
  },
  {
    "id": "N080",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q43",
    "source": "Phát triển từ Q43 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df2",
      "b": [
        2,
        1
      ],
      "fb": [
        0.5,
        -0.25
      ]
    },
    "question": "Cho hệ thống IIR nhân quả thực hiện theo <b>Dạng trực tiếp II (chuẩn tắc)</b> như hình vẽ. Ba mẫu đầu của đáp ứng xung $(h(0),\\ h(1),\\ h(2))$ lần lượt là:",
    "options": [
      "$(2,\\ 1,\\ 0.5)$",
      "$(2,\\ 0,\\ -0.5)$",
      "$(2,\\ 2,\\ 1.5)$",
      "$(2,\\ 2,\\ 0.5)$"
    ],
    "answer": 3,
    "explanation": "Từ sơ đồ chuẩn tắc: $w(n) = x(n) + 0.5w(n-1) - 0.25w(n-2)$ và $y(n) = 2w(n) + w(n-1)$, tức $y(n) - 0.5y(n-1) + 0.25y(n-2) = 2x(n) + x(n-1)$. Với $x(n)=\\delta(n)$: $h(0) = 2$; $h(1) = 1 + 0.5(2) = 2$; $h(2) = 0.5(2) - 0.25(2) = 0.5$.",
    "trapNote": "Nhánh hồi tiếp ở bên trái khối chuẩn tắc quyết định phương trình của $w(n)$, nhánh bên phải cộng ra $y(n)$."
  },
  {
    "id": "N081",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q43",
    "source": "Phát triển từ Q43 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df2",
      "b": [
        1,
        2,
        1
      ],
      "fb": [
        0.4,
        -0.2
      ]
    },
    "question": "Cho hệ thống IIR theo <b>Dạng trực tiếp II (chuẩn tắc)</b> như hình dưới. Phương trình sai phân đúng và độ lợi một chiều $|H(e^{j0})|$ của hệ là:",
    "options": [
      "$y(n) - 0.4y(n-1) + 0.2y(n-2) = x(n) + 2x(n-1) + x(n-2)$ và $|H(e^{j0})| = 5$",
      "$y(n) + 0.4y(n-1) - 0.2y(n-2) = x(n) + 2x(n-1) + x(n-2)$ và $|H(e^{j0})| = 5$",
      "$y(n) - 0.4y(n-1) + 0.2y(n-2) = x(n) + 2x(n-1) + x(n-2)$ và $|H(e^{j0})| = 2.5$",
      "$y(n) - 0.4y(n-1) - 0.2y(n-2) = x(n) + 2x(n-1) + x(n-2)$ và $|H(e^{j0})| = 10$"
    ],
    "answer": 0,
    "explanation": "Từ sơ đồ: $w(n) = x(n) + 0.4w(n-1) - 0.2w(n-2)$ và $y(n) = w(n) + 2w(n-1) + w(n-2)$, suy ra $y(n) - 0.4y(n-1) + 0.2y(n-2) = x(n) + 2x(n-1) + x(n-2)$. Tại $\\omega = 0$ ($e^{-j0} = 1$): $|H(e^{j0})| = \\frac{1 + 2 + 1}{1 - 0.4 + 0.2} = \\frac{4}{0.8} = 5$.",
    "trapNote": "Nhắc lại quy tắc dấu: hệ số bên nhánh trái cộng vào $w(n)$, nên khi chuyển về phương trình $y(n)$ ở vế trái phải đảo dấu!"
  },
  {
    "id": "N082",
    "lesson": 6,
    "lessonTitle": "Bài 6: Phương trình sai phân & Sơ đồ khối",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q42",
    "source": "Phát triển từ Q42 · Bài 6",
    "diagramId": null,
    "diagramSpec": {
      "type": "delay_diagram",
      "layout": "iir_df1",
      "b": [
        1,
        -1
      ],
      "fb": [
        -0.5,
        0.25
      ]
    },
    "question": "Từ sơ đồ khối IIR Dạng trực tiếp I bên dưới, tính giá trị đáp ứng biên độ tại tần số cao nhất $\\omega = \\pi$, tức $|H(e^{j\\pi})|$:",
    "options": [
      "$|H(e^{j\\pi})| = 0$",
      "$|H(e^{j\\pi})| = 8$",
      "$|H(e^{j\\pi})| = 4$",
      "$|H(e^{j\\pi})| = \\frac{8}{7}$"
    ],
    "answer": 1,
    "explanation": "Phương trình sai phân đọc từ sơ đồ: $y(n) + 0.5y(n-1) - 0.25y(n-2) = x(n) - x(n-1)$. Thay $e^{-j\\pi} = -1$ và $e^{-j2\\pi} = +1$: $H(e^{j\\pi}) = \\frac{1 - (-1)}{1 + 0.5(-1) - 0.25(1)} = \\frac{2}{0.25} = 8$.",
    "trapNote": "Khi thay $\\omega = \\pi$, chú ý $e^{-j2\\pi} = (-1)^2 = +1$, không phải $-1$!"
  },
  {
    "id": "N083",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q45",
    "source": "Phát triển từ Q45 · Bài 7",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một dãy xung vuông liên tục tuần hoàn có chu kỳ $T_p = 50\\text{ ms}$ và độ rộng xung $\\tau = 10\\text{ ms}$. Khoảng cách giữa hai vạch phổ kề nhau $F_0$ và tần số dương đầu tiên tại đó biên độ phổ bằng $0$ (bậc họa âm bị triệt tiêu đầu tiên) lần lượt là:",
    "options": [
      "$F_0 = 20\\text{ Hz}$; triệt tiêu tại $100\\text{ Hz}$ (họa âm bậc $5$)",
      "$F_0 = 100\\text{ Hz}$; triệt tiêu tại $20\\text{ Hz}$",
      "$F_0 = 10\\text{ Hz}$; triệt tiêu tại $50\\text{ Hz}$ (họa âm bậc $5$)",
      "$F_0 = 20\\text{ Hz}$; triệt tiêu tại $50\\text{ Hz}$ (họa âm bậc $2.5$)"
    ],
    "answer": 0,
    "explanation": "Khoảng cách giữa các vạch phổ là tần số cơ bản $F_0 = \\frac{1}{T_p} = \\frac{1}{0.05} = 20\\text{ Hz}$. Đường bao $\\left|\\mathrm{sinc}(F\\tau)\\right|$ cắt $0$ lần đầu tại $F = \\frac{1}{\\tau} = \\frac{1}{0.01} = 100\\text{ Hz}$, đúng bằng họa âm bậc $k = \\frac{T_p}{\\tau} = 5$.",
    "trapNote": "Đổi $50\\text{ ms} = 0.05\\text{ s}$ và $10\\text{ ms} = 0.01\\text{ s}$; đừng nhầm vai trò của $T_p$ (quyết định bước vạch $F_0$) và $\\tau$ (quyết định bề rộng búp chính $1/\\tau$)."
  },
  {
    "id": "N084",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q46",
    "source": "Phát triển từ Q46 · Bài 7",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Giữ nguyên độ rộng xung $\\tau$ của dãy xung vuông liên tục tuần hoàn (biên độ $A$ không đổi), nếu ta <b>tăng gấp đôi</b> chu kỳ lặp xung $T_p$, phổ vạch của tín hiệu thay đổi như thế nào?",
    "options": [
      "Các vạch phổ thưa ra gấp đôi ($F_0$ tăng gấp $2$), điểm cắt $0$ đầu tiên dịch ra xa gấp đôi",
      "Các vạch phổ xít lại gần nhau gấp đôi ($F_0 = 1/T_p$ giảm một nửa), vị trí điểm cắt $0$ đầu tiên $1/\\tau$ giữ nguyên",
      "Khoảng cách giữa các vạch phổ không đổi, chỉ có điểm cắt $0$ đầu tiên dịch lại gần gốc hơn",
      "Phổ trở thành phổ liên tục tức thì dù $T_p$ vẫn hữu hạn"
    ],
    "answer": 1,
    "explanation": "Vì $F_0 = \\frac{1}{T_p}$, khi $T_p$ tăng $2$ lần thì $F_0$ giảm một nửa $\\implies$ các vạch phổ <b>xít lại dày hơn gấp đôi</b>. Còn vị trí điểm qua $0$ đầu tiên của đường bao là $\\frac{1}{\\tau}$ chỉ phụ thuộc vào $\\tau$ nên không thay đổi.",
    "trapNote": "Ngược lại khi $T_p \\to \\infty$, các vạch phổ xít lại sát vô hạn và nhập thành phổ liên tục của xung đơn!"
  },
  {
    "id": "N085",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q45",
    "source": "Phát triển từ Q45 · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "line_spectrum",
      "f0": 5,
      "fZero": 25,
      "fMax": 50,
      "amp0": 1,
      "title": "Phổ vạch biên độ dãy xung vuông tuần hoàn (F₀ = 5 Hz)"
    },
    "question": "Từ đồ thị phổ vạch của một dãy xung vuông liên tục tuần hoàn dưới đây ($F_0 = 5\\text{ Hz}$, điểm qua $0$ đầu tiên tại $25\\text{ Hz}$), hãy xác định chu kỳ $T_p$, độ rộng xung $\\tau$ và hệ số chu kỳ (duty cycle) $\\tau/T_p$:",
    "options": [
      "$T_p = 0.04\\text{ s},\\ \\tau = 0.2\\text{ s},\\ \\tau/T_p = 5$",
      "$T_p = 0.2\\text{ s},\\ \\tau = 0.02\\text{ s},\\ \\tau/T_p = 10\\%$",
      "$T_p = 0.2\\text{ s},\\ \\tau = 0.04\\text{ s},\\ \\tau/T_p = 20\\%$",
      "$T_p = 0.5\\text{ s},\\ \\tau = 0.04\\text{ s},\\ \\tau/T_p = 8\\%$"
    ],
    "answer": 2,
    "explanation": "Khoảng cách vạch $F_0 = 5\\text{ Hz} \\Rightarrow T_p = \\frac{1}{5} = 0.2\\text{ s}$. Đường bao cắt $0$ lần đầu ở $1/\\tau = 25\\text{ Hz} \\Rightarrow \\tau = \\frac{1}{25} = 0.04\\text{ s}$. Suy ra $\\frac{\\tau}{T_p} = \\frac{0.04}{0.2} = 0.2 = 20\\%$.",
    "trapNote": "Luôn có $\\tau < T_p$ ($\\% \\le 100\\%$); số lượng vạch dương nằm trong búp chính $1/\\tau$ (kể từ $F=0$ tới sát $1/\\tau$) đúng bằng $T_p/\\tau = 5$."
  },
  {
    "id": "N086",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q46",
    "source": "Phát triển từ Q46 · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "sinc_cont",
      "fZero": 10,
      "fMax": 30,
      "amp0": 0.8,
      "title": "Phổ biên độ |X(F)| = Aτ|sinc(Fτ)| của một xung chữ nhật đơn"
    },
    "question": "Một xung chữ nhật liên tục đơn có biên độ $A$ và độ rộng $\\tau$ ($x(t) = A$ khi $|t| \\le \\tau/2$) cho phổ biên độ $|X(F)|$ như hình vẽ (giá trị tại $F = 0$ bằng $0.8$). Cặp thông số $(\\tau,\\ A)$ của xung là:",
    "options": [
      "$\\tau = 0.05\\text{ s},\\ A = 16$",
      "$\\tau = 0.1\\text{ s},\\ A = 0.8$",
      "$\\tau = 0.2\\text{ s},\\ A = 4$",
      "$\\tau = 0.1\\text{ s},\\ A = 8$"
    ],
    "answer": 3,
    "explanation": "Từ điểm qua $0$ đầu tiên: $\\frac{1}{\\tau} = 10\\text{ Hz} \\Rightarrow \\tau = 0.1\\text{ s}$. Giá trị phổ tại gốc tần số $F = 0$ là $|X(0)| = A\\tau = 0.8 \\Rightarrow A = \\frac{0.8}{0.1} = 8$.",
    "trapNote": "Đỉnh phổ $|X(0)|$ bằng diện tích xung $A\\tau$, KHÔNG phải bản thân biên độ $A$!"
  },
  {
    "id": "N087",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q45",
    "source": "Phát triển từ Q45 · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "line_spectrum",
      "f0": 10,
      "fZero": 40,
      "fMax": 80,
      "amp0": 2,
      "title": "Phổ vạch dãy xung vuông tuần hoàn (F₀ = 10 Hz)"
    },
    "question": "Quan sát phổ vạch của một dãy xung vuông liên tục tuần hoàn bên dưới (hình vẽ cho khoảng cách vạch $F_0 = 10\\text{ Hz}$ và không có vạch nào xuất hiện ở $40\\text{ Hz}$). Giá trị tần số của họa âm bậc $6$ và chu kỳ $T_p$ là:",
    "options": [
      "$60\\text{ Hz}$ và $T_p = 0.1\\text{ s}$",
      "$40\\text{ Hz}$ và $T_p = 0.1\\text{ s}$",
      "$60\\text{ Hz}$ và $T_p = 0.025\\text{ s}$",
      "$240\\text{ Hz}$ và $T_p = 0.1\\text{ s}$"
    ],
    "answer": 0,
    "explanation": "Tần số cơ bản $F_0 = 10\\text{ Hz} \\Rightarrow T_p = \\frac{1}{10} = 0.1\\text{ s}$. Họa âm bậc $k = 6$ nằm tại $F_6 = 6 F_0 = 60\\text{ Hz}$ (nằm trong búp phụ đầu tiên giữa $40\\text{ Hz}$ và $80\\text{ Hz}$ như hình vẽ).",
    "trapNote": "Các vạch phổ nằm cách đều nhau một khoảng $F_0$; những vạch rơi đúng bội của $1/\\tau$ ($40\\text{ Hz}, 80\\text{ Hz}$) có biên độ bằng $0$ nên biến mất trên đồ thị."
  },
  {
    "id": "N088",
    "lesson": 7,
    "lessonTitle": "Bài 7: Phân tích phổ tín hiệu liên tục",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q46",
    "source": "Phát triển từ Q46 · Bài 7",
    "diagramId": null,
    "diagramSpec": {
      "type": "cont_spectrum",
      "layout": "sinc_cont",
      "fZero": 50,
      "fMax": 120,
      "amp0": 2,
      "title": "Phổ biên độ |X(F)| của xung vuông đơn ban đầu (1/τ = 50 Hz, đỉnh 2)"
    },
    "question": "Hình dưới biểu diễn phổ biên độ của một xung vuông liên tục đơn độ rộng $\\tau$ và biên độ $A$ (điểm qua $0$ đầu tiên ở $50\\text{ Hz}$, đỉnh ở gốc tần số bằng $2$). Nếu ta <b>giảm độ rộng xung $\\tau$ đi một nửa</b> (giữ nguyên $A$), đỉnh tại $F = 0$ và điểm cắt $0$ đầu tiên mới lần lượt bằng:",
    "options": [
      "Đỉnh bằng $2$, điểm cắt $0$ mới ở $100\\text{ Hz}$",
      "Đỉnh bằng $1$, điểm cắt $0$ mới ở $100\\text{ Hz}$",
      "Đỉnh bằng $4$, điểm cắt $0$ mới ở $25\\text{ Hz}$",
      "Đỉnh bằng $1$, điểm cắt $0$ mới ở $25\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "Khi $\\tau' = \\tau / 2$: đỉnh phổ $|X'(0)| = A\\tau' = \\frac{A\\tau}{2} = \\frac{2}{2} = 1$, đồng thời điểm cắt $0$ đầu tiên là $\\frac{1}{\\tau'} = \\frac{2}{\\tau} = 2 \\times 50 = 100\\text{ Hz}$ (xung hẹp lại trong miền thời gian thì phổ giãn rộng ra trong miền tần số).",
    "trapNote": "Nguyên lý đối ngẫu thời gian–tần số: co miền thời gian $\\implies$ giãn miền tần số nhưng giảm diện tích $A\\tau$."
  },
  {
    "id": "N089",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q47",
    "source": "Phát triển từ Q47 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Biến đổi Fourier thuận (DTFT) của tín hiệu rời rạc $x(n)$ thỏa mãn điều kiện hội tụ tuyệt đối $\\sum |x(n)| < \\infty$ là:",
    "options": [
      "$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}$, hàm tuần hoàn chu kỳ $2\\pi$ theo $\\omega$",
      "$X(e^{j\\omega}) = \\frac{1}{2\\pi}\\sum_{n=-\\infty}^{\\infty} x(n)e^{j\\omega n}$, không tuần hoàn",
      "$X(e^{j\\omega}) = \\sum_{n=0}^{N-1} x(n)e^{-j\\frac{2\\pi}{N}kn}$, tuần hoàn chu kỳ $N$",
      "$X(e^{j\\omega}) = \\int_{-\\pi}^{\\pi} x(n)e^{-j\\omega n}d\\omega$"
    ],
    "answer": 0,
    "explanation": "Định nghĩa DTFT là $X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}$. Vì $e^{-j(\\omega+2\\pi)n} = e^{-j\\omega n}$ với mọi $n$ nguyên, phổ DTFT luôn <b>tuần hoàn theo $\\omega$ với chu kỳ $2\\pi$</b>.",
    "trapNote": "Không nhầm giữa dấu mũ âm của DTFT ($-j\\omega n$, không có hệ số $1/(2\\pi)$) với công thức tích phân ngược IDTFT."
  },
  {
    "id": "N090",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q48",
    "source": "Phát triển từ Q48 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Trong các tín hiệu thực dưới đây, tín hiệu nào có phổ DTFT là <b>số thực không âm</b> (tức phổ pha bằng $0$) tại mọi tần số $\\omega$?",
    "options": [
      "$x(n) = \\delta(n + 1) - 2\\delta(n) + \\delta(n - 1)$",
      "$x(n) = \\delta(n + 1) + 2\\delta(n) + \\delta(n - 1)$",
      "$x(n) = \\delta(n) + 2\\delta(n - 1) + \\delta(n - 2)$",
      "$x(n) = \\delta(n + 1) - \\delta(n - 1)$"
    ],
    "answer": 1,
    "explanation": "Với $x(n) = \\delta(n+1) + 2\\delta(n) + \\delta(n-1)$, phổ là $X(e^{j\\omega}) = e^{j\\omega} + 2 + e^{-j\\omega} = 2 + 2\\cos\\omega \\ge 0$ với mọi $\\omega \\implies$ pha $\\equiv 0$. (Câu A cho $2\\cos\\omega - 2 \\le 0$ nên pha bằng $\\pi$, câu C không đối xứng tại $n=0$, câu D thuần ảo).",
    "trapNote": "Để pha luôn bằng $0$ (không bị nhảy pha $\\pi$ khi đổi dấu âm), $X(e^{j\\omega})$ phải vừa thực vừa <b>không âm</b>!"
  },
  {
    "id": "N091",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q49",
    "source": "Phát triển từ Q49 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tín hiệu nào dưới đây <b>không tồn tại</b> biến đổi Fourier DTFT hội tụ thông thường theo điều kiện $\\sum_{n=-\\infty}^{\\infty} |x(n)| < \\infty$?",
    "options": [
      "$x_1(n) = (-0.9)^n u(n)$",
      "$x_2(n) = 2^n u(-n - 1)$",
      "$x_3(n) = \\left(-\\frac{5}{4}\\right)^n u(n)$",
      "$x_4(n) = (0.5)^{|n|}$"
    ],
    "answer": 2,
    "explanation": "Vì $|-5/4| = 1.25 > 1$, khi $n \\to +\\infty$ tín hiệu $x_3(n)$ tăng ra vô hạn nên chuỗi $\\sum |x_3(n)|$ phân kỳ (không có DTFT). Ngược lại $x_2(n) = (1/2)^{-n}$ với $n \\le -1$ tắt nhanh về $0$ nên hội tụ.",
    "trapNote": "Cẩn thận với $2^n u(-n-1)$: tại $n < 0$, $2^n$ tiến về $0$ nên vẫn tồn tại DTFT!"
  },
  {
    "id": "N092",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q51",
    "source": "Phát triển từ Q51 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Phổ DTFT của tín hiệu $x(n) = \\left(-\\frac{1}{2}\\right)^{n - 2} u(n - 2)$ bằng biểu thức nào sau đây?",
    "options": [
      "$\\frac{e^{-j2\\omega}}{1 - 0.5e^{-j\\omega}}$",
      "$\\frac{2e^{-j2\\omega}}{2 + e^{-j\\omega}}$",
      "$\\frac{1}{1 + 0.5e^{-j\\omega}}$",
      "$\\frac{2e^{-j\\omega}}{2e^{j\\omega} + 1}$"
    ],
    "answer": 3,
    "explanation": "Áp dụng tính chất dịch thời gian cho $g(n) = (-0.5)^n u(n) \\leftrightarrow \\frac{1}{1 + 0.5e^{-j\\omega}}$: $x(n) = g(n-2) \\leftrightarrow \\frac{e^{-j2\\omega}}{1 + 0.5e^{-j\\omega}}$. Nhân cả tử và mẫu với $2e^{j\\omega}$ được $\\frac{2e^{-j\\omega}}{2e^{j\\omega} + 1}$.",
    "trapNote": "Biết quy đổi qua lại giữa dạng $e^{-j\\omega}$ và dạng nhân $e^{j\\omega}$ vì đáp án trắc nghiệm hay viết ở dạng tối giản dương mũ."
  },
  {
    "id": "N093",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q52",
    "source": "Phát triển từ Q52 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Một tín hiệu rời rạc có phổ DTFT là $X(e^{j\\omega}) = \\frac{2}{1 + 0.6e^{-j\\omega}}$. Tính giá trị tích phân năng lượng phổ $I = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2 d\\omega$:",
    "options": [
      "$I = \\frac{25}{4}$",
      "$I = \\frac{5}{2}$",
      "$I = \\frac{25}{16}$",
      "$I = \\frac{5}{4}$"
    ],
    "answer": 0,
    "explanation": "Theo định lý Parseval, $I = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$. Với $X(e^{j\\omega}) = \\frac{2}{1 + 0.6e^{-j\\omega}}$, tín hiệu gốc là $x(n) = 2(-0.6)^n u(n) \\implies I = \\sum_{n=0}^{\\infty} 4(0.36)^n = \\frac{4}{1 - 0.36} = \\frac{4}{0.64} = \\frac{25}{4}$.",
    "trapNote": "Đừng tính tích phân trực tiếp bằng tay — dùng biến đổi ngược $x(n)$ + Parseval ra ngay sau 2 dòng!"
  },
  {
    "id": "N094",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q53",
    "source": "Phát triển từ Q53 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Tính biến đổi DFT $4$ điểm của dãy $x(n) = \\{1,\\ 2,\\ -1,\\ 0\\}$ ($n = 0..3$):",
    "options": [
      "$X(k) = \\{2,\\ 2 + 2j,\\ -2,\\ 2 - 2j\\}$",
      "$X(k) = \\{2,\\ 2 - 2j,\\ -2,\\ 2 + 2j\\}$",
      "$X(k) = \\{4,\\ 2 - 2j,\\ 2,\\ 2 + 2j\\}$",
      "$X(k) = \\{2,\\ -2j,\\ -2,\\ 2j\\}$"
    ],
    "answer": 1,
    "explanation": "Với $W_4 = -j$: $X(0) = 1+2-1+0 = 2$; $X(1) = 1 + 2(-j) + (-1)(-1) + 0 = 2 - 2j$; $X(2) = 1 - 2 - 1 - 0 = -2$; $X(3) = X^*(1) = 2 + 2j$.",
    "trapNote": "Kiểm tra nhanh phần thực của $X(1)$: $x(0) - x(2) = 1 - (-1) = 2$, phần ảo là $x(3) - x(1) = 0 - 2 = -2$."
  },
  {
    "id": "N095",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q54",
    "source": "Phát triển từ Q54 · Bài 8",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Kết quả biến đổi DFT $4$ điểm của dãy $x(n) = \\{2,\\ 0,\\ -2,\\ 4\\}$ tại tần số $k = 1$ và $k = 2$, tức cặp $(X(1),\\ X(2))$, là:",
    "options": [
      "$(4 - 4j,\\ -4)$",
      "$(4j,\\ 4)$",
      "$(4 + 4j,\\ -4)$",
      "$(4 + 4j,\\ 0)$"
    ],
    "answer": 2,
    "explanation": "$X(1) = 2 + 0(-j) + (-2)(-1) + 4(j) = 4 + 4j$; $X(2) = 2 - 0 + (-2) - 4 = -4$.",
    "trapNote": "Với $W_4^{kn} = (-j)^{kn}$: tại $k=1, n=3$ ta có $(-j)^3 = +j$ (rất dễ nhầm thành $-j$!)."
  },
  {
    "id": "N096",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q53",
    "source": "Phát triển từ Q53 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "dft_stem",
      "values": [
        4,
        4,
        0,
        4
      ],
      "yMax": 5,
      "yTicks": [
        0,
        1,
        2,
        3,
        4
      ],
      "title": "Phổ biên độ DFT 4 điểm |X(k)| của dãy thực x(n)"
    },
    "question": "Cho phổ biên độ DFT $N = 4$ điểm $|X(k)| = \\{4,\\ 4,\\ 0,\\ 4\\}$ như đồ thị bên dưới. Áp dụng định lý Parseval cho DFT, tổng năng lượng $E_x = \\sum_{n=0}^{3} |x(n)|^2$ bằng bao nhiêu?",
    "options": [
      "$E_x = 48$",
      "$E_x = 24$",
      "$E_x = 16$",
      "$E_x = 12$"
    ],
    "answer": 3,
    "explanation": "Định lý Parseval cho DFT $N$ điểm: $E_x = \\frac{1}{N}\\sum_{k=0}^{N-1} |X(k)|^2 = \\frac{4^2 + 4^2 + 0^2 + 4^2}{4} = \\frac{48}{4} = 12$.",
    "trapNote": "Nhớ chia cho $N = 4$ ở công thức Parseval miền DFT!"
  },
  {
    "id": "N097",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q55",
    "source": "Phát triển từ Q55 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "dft_stem",
      "values": [
        10,
        3.5,
        1.5,
        2
      ],
      "yMax": 11,
      "yTicks": [
        0,
        2,
        4,
        6,
        8,
        10
      ],
      "title": "Nửa đầu (k = 0..3) của phổ DFT N = 6 điểm |X(k)| (x(n) thực)"
    },
    "question": "Đồ thị dưới đây chỉ vẽ $4$ điểm đầu ($k = 0, 1, 2, 3$) trong phổ biên độ DFT $N = 6$ điểm của một tín hiệu <b>thực</b> $x(n)$. Theo tính chất đối xứng liên hợp $X(N-k) = X^*(k)$, cặp giá trị $(|X(4)|,\\ |X(5)|)$ bằng:",
    "options": [
      "$(1.5,\\ 3.5)$",
      "$(2.0,\\ 3.5)$",
      "$(3.5,\\ 1.5)$",
      "$(1.5,\\ 10)$"
    ],
    "answer": 0,
    "explanation": "Với tín hiệu thực và $N = 6$: $|X(4)| = |X(6 - 4)| = |X(2)| = 1.5$; $|X(5)| = |X(6 - 5)| = |X(1)| = 3.5$.",
    "trapNote": "Không ghép nhầm $|X(4)|$ với $|X(3)|$: tâm đối xứng nằm tại $k = N/2 = 3$."
  },
  {
    "id": "N098",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q53",
    "source": "Phát triển từ Q53 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 3,
        "1": -1,
        "2": 2,
        "3": 4
      },
      "nMin": 0,
      "nMax": 3,
      "yMin": -2,
      "yMax": 5,
      "yStep": 1,
      "title": "Tín hiệu thực x(n) dài N = 4 mẫu (n = 0..3)",
      "showValues": true
    },
    "question": "Cho tín hiệu thực $x(n)$ dài $N = 4$ mẫu như đồ thị dưới đây. Tính hai giá trị phổ DFT $4$ điểm tại $k = 0$ và $k = 2$, tức $(X(0),\\ X(2))$:",
    "options": [
      "$(8,\\ 0)$",
      "$(8,\\ 2)$",
      "$(10,\\ 2)$",
      "$(8,\\ -2)$"
    ],
    "answer": 1,
    "explanation": "Đọc từ đồ thị: $x = \\{3, -1, 2, 4\\}$. Ta có $X(0) = 3 + (-1) + 2 + 4 = 8$; $X(2) = \\sum_{n=0}^{3} x(n)(-1)^n = 3 - (-1) + 2 - 4 = 2$.",
    "trapNote": "Tính $X(2)$ bằng tổng đan dấu $x(0) - x(1) + x(2) - x(3)$; chú ý dấu $-(-1) = +1$!"
  },
  {
    "id": "N099",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q52",
    "source": "Phát triển từ Q52 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "rect_mag",
      "amp": 4,
      "wc": 0.7853981633974483,
      "wcLabel": "π/4",
      "title": "Phổ biên độ DTFT |X(e^(jω))| trên [-π, π]"
    },
    "question": "Một tín hiệu rời rạc $x(n)$ có phổ biên độ DTFT $|X(e^{j\\omega})|$ dạng xung chữ nhật biên độ $4$ trên $[-\\pi/4, \\pi/4]$ như hình vẽ. Theo định lý Parseval, năng lượng $E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$ bằng:",
    "options": [
      "$E_x = 8$",
      "$E_x = 2$",
      "$E_x = 4$",
      "$E_x = 4\\pi$"
    ],
    "answer": 2,
    "explanation": "Áp dụng định lý Parseval cho DTFT: $E_x = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2 d\\omega = \\frac{1}{2\\pi} \\cdot 4^2 \\cdot \\left(\\frac{\\pi}{4} - \\left(-\\frac{\\pi}{4}\\right)\\right) = \\frac{16 \\cdot (\\pi/2)}{2\\pi} = 4$.",
    "trapNote": "Phải bình phương độ cao phổ ($4^2 = 16$) và nhớ bề rộng dải từ $-\\pi/4$ tới $+\\pi/4$ là $\\pi/2$."
  },
  {
    "id": "N100",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q52",
    "source": "Phát triển từ Q52 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "rect_mag",
      "amp": 6,
      "wc": 0.5235987755982988,
      "wcLabel": "π/6",
      "title": "Phổ DTFT thực không âm X(e^(jω)) = 6 trên [-π/6, π/6]"
    },
    "question": "Cho tín hiệu thực chẵn $x(n)$ có phổ DTFT thực không âm $X(e^{j\\omega})$ như hình bên dưới (bằng $6$ trên $[-\\pi/6, \\pi/6]$ và $0$ ngoài đoạn đó). Giá trị mẫu tại gốc $x(0)$ và tổng năng lượng $E_x$ lần lượt là:",
    "options": [
      "$x(0) = 2,\\ E_x = 6$",
      "$x(0) = 1,\\ E_x = 3$",
      "$x(0) = 6,\\ E_x = 12$",
      "$x(0) = 1,\\ E_x = 6$"
    ],
    "answer": 3,
    "explanation": "Từ công thức IDTFT tại $n=0$: $x(0) = \\frac{1}{2\\pi}\\int_{-\\pi/6}^{\\pi/6} 6\\,d\\omega = \\frac{6 \\cdot (\\pi/3)}{2\\pi} = 1$. Theo định lý Parseval: $E_x = \\frac{1}{2\\pi}\\int_{-\\pi/6}^{\\pi/6} 6^2\\,d\\omega = \\frac{36 \\cdot (\\pi/3)}{2\\pi} = 6$.",
    "trapNote": "Phân biệt tích phân IDTFT (lấy $X$) cho $x(0)$ và tích phân Parseval (lấy $|X|^2$) cho năng lượng $E_x$."
  },
  {
    "id": "N101",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q52",
    "source": "Phát triển từ Q52 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "dft_stem",
      "values": [
        8,
        2,
        0,
        2,
        4,
        2,
        0,
        2
      ],
      "yMax": 9,
      "yTicks": [
        0,
        2,
        4,
        6,
        8
      ],
      "title": "Phổ biên độ DFT N = 8 điểm |X(k)| của dãy x(n)"
    },
    "question": "Cho toàn bộ phổ biên độ DFT $N = 8$ điểm $|X(k)| = \\{8, 2, 0, 2, 4, 2, 0, 2\\}$ như hình vẽ. Tính năng lượng $E_x = \\sum_{n=0}^{7} |x(n)|^2$ của tín hiệu $x(n)$:",
    "options": [
      "$E_x = 12$",
      "$E_x = 96$",
      "$E_x = 24$",
      "$E_x = 16$"
    ],
    "answer": 0,
    "explanation": "Theo định lý Parseval cho DFT $N=8$: $E_x = \\frac{1}{8}\\sum_{k=0}^{7} |X(k)|^2 = \\frac{8^2 + 2^2 + 0 + 2^2 + 4^2 + 2^2 + 0 + 2^2}{8} = \\frac{64 + 16 + 16}{8} = \\frac{96}{8} = 12$.",
    "trapNote": "Cẩn thận đếm đủ $4$ vạch bằng $2$ tại $k = 1, 3, 5, 7$ và nhớ chia cho $N = 8$."
  },
  {
    "id": "N102",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q54",
    "source": "Phát triển từ Q54 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "stem_single",
      "map": {
        "0": 2,
        "1": 1,
        "2": 0,
        "3": -1
      },
      "nMin": 0,
      "nMax": 3,
      "yMin": -2,
      "yMax": 3,
      "yStep": 1,
      "title": "Dãy tín hiệu thực x(n) có 4 mẫu (n = 0..3)",
      "showValues": true
    },
    "question": "Đọc dãy $x(n)$ dài $N=4$ từ đồ thị dưới đây và tính giá trị phổ DFT $X(1)$ cùng mô-đun $|X(1)|$:",
    "options": [
      "$X(1) = 2 + 2j,\\ |X(1)| = 2\\sqrt{2}$",
      "$X(1) = 2 - 2j,\\ |X(1)| = 2\\sqrt{2}$",
      "$X(1) = 2 - 2j,\\ |X(1)| = 4$",
      "$X(1) = 1 - j,\\ |X(1)| = \\sqrt{2}$"
    ],
    "answer": 1,
    "explanation": "Từ đồ thị: $x = \\{2, 1, 0, -1\\}$. Khi đó $X(1) = 2 + 1(-j) + 0(-1) + (-1)(+j) = 2 - 2j$, nên $|X(1)| = \\sqrt{2^2 + (-2)^2} = 2\\sqrt{2}$.",
    "trapNote": "Nhớ $(-j)^3 = +j$ nên số hạng cuối $(-1)(+j) = -j$ cộng với $-j$ thành $-2j$!"
  },
  {
    "id": "N103",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q50",
    "source": "Phát triển từ Q50 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "rect_mag",
      "amp": 2,
      "wc": 1.5707963267948966,
      "wcLabel": "π/2",
      "title": "Phổ biên độ |X(e^(jω))| của tín hiệu x(n)"
    },
    "question": "Cho tín hiệu $x(n)$ có đồ thị phổ biên độ DTFT $|X(e^{j\\omega})|$ như hình dưới. Nếu tạo tín hiệu dịch thời gian $y(n) = x(n - 3)$, phổ biên độ $|Y(e^{j\\omega})|$ và tổng năng lượng $E_y$ sẽ là:",
    "options": [
      "Bị nén bề rộng xuống $[-\\pi/6, \\pi/6]$, $E_y = E_x / 3$",
      "Giữ nguyên chiều cao nhưng dịch đỉnh sang $\\omega = 3$, $E_y = E_x$",
      "Phổ biên độ $|Y(e^{j\\omega})|$ giữ nguyên hệt như đồ thị hình vẽ và $E_y = E_x = 2$",
      "Biên độ tăng gấp $3$ thành $6$, $E_y = 18$"
    ],
    "answer": 2,
    "explanation": "Theo tính chất dịch thời gian DTFT: $Y(e^{j\\omega}) = e^{-j3\\omega} X(e^{j\\omega})$. Vì $|e^{-j3\\omega}| = 1$ tại mọi $\\omega$ nên <b>phổ biên độ không đổi</b> ($|Y| = |X|$), chỉ thay đổi phổ pha, và $E_y = E_x = \\frac{1}{2\\pi}\\cdot 4\\cdot \\pi = 2$.",
    "trapNote": "Phép dịch thời gian chỉ làm quay pha thêm $-k\\omega$, hoàn toàn không làm thay đổi phổ biên độ!"
  },
  {
    "id": "N104",
    "lesson": 8,
    "lessonTitle": "Bài 8: Phân tích phổ tín hiệu rời rạc",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q51",
    "source": "Phát triển từ Q51 · Bài 8",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1
      ],
      "a": [
        1,
        -0.5
      ],
      "yMax": 2.4,
      "marks": [
        0,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Phổ biên độ DTFT |X(e^(jω))| trên [-π, π] (đỉnh ω=0 bằng 2, tại ±π bằng 2/3)"
    },
    "question": "Đồ thị dưới biểu diễn phổ biên độ DTFT $|X(e^{j\\omega})|$ của một tín hiệu nhân quả dạng $x(n) = a^n u(n)$ ($|a| < 1$), trong đó giá trị tại $\\omega = 0$ bằng $2$ và tại $\\omega = \\pm\\pi$ bằng $2/3$. Giá trị của $a$ là:",
    "options": [
      "$a = -0.5$",
      "$a = 0.25$",
      "$a = 0.75$",
      "$a = 0.5$"
    ],
    "answer": 3,
    "explanation": "Với $x(n) = a^n u(n)$, $|X(e^{j0})| = \\frac{1}{|1-a|}$ và $|X(e^{j\\pi})| = \\frac{1}{|1+a|}$. Do đỉnh cực đại nằm tại $\\omega = 0$ ($|X(0)|=2 > |X(\\pi)|=2/3$) nên $a > 0$: $\\frac{1}{1-a} = 2 \\Rightarrow a = 0.5$ (thử lại $\\frac{1}{1+0.5} = \\frac{2}{3}$, khớp chính xác).",
    "trapNote": "Nếu $a = -0.5$ thì phổ đạt cực đại tại $\\omega = \\pm\\pi$ (thay vì $\\omega = 0$)!"
  },
  {
    "id": "N105",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q56",
    "source": "Phát triển từ Q56 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Khi đưa tín hiệu điều hòa $x(n) = A\\cos(\\omega_0 n + \\alpha)$ qua một hệ thống TTBB thực có $H(e^{j\\omega}) = |H(e^{j\\omega})| e^{j\\phi(\\omega)}$, đáp ứng xác lập đầu ra $y(n)$ là:",
    "options": [
      "$y(n) = A|H(e^{j\\omega_0})|\\cos\\big(\\omega_0 n + \\alpha + \\phi(\\omega_0)\\big)$",
      "$y(n) = A|H(e^{j\\omega_0})|\\cos\\big(\\omega_0 n + \\alpha - \\phi(\\omega_0)\\big)$",
      "$y(n) = A\\phi(\\omega_0)\\cos\\big(\\omega_0 n + \\alpha + |H(e^{j\\omega_0})|\\big)$",
      "$y(n) = A\\cos\\big(|H(e^{j\\omega_0})|\\omega_0 n + \\alpha + \\phi(\\omega_0)\\big)$"
    ],
    "answer": 0,
    "explanation": "Hệ thống TTBB bảo toàn tần số $\\omega_0$, nhân biên độ đầu vào với <b>đáp ứng biên độ</b> $|H(e^{j\\omega_0})|$ và cộng thêm <b>đáp ứng pha</b> $\\phi(\\omega_0)$ vào góc pha ban đầu.",
    "trapNote": "Tần số $\\omega_0$ không thay đổi khi đi qua hệ thống TTBB; cẩn thận dấu cộng $+\\phi(\\omega_0)$."
  },
  {
    "id": "N106",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q57",
    "source": "Phát triển từ Q57 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Hệ thống TTBB nhân quả mô tả bởi phương trình sai phân $2y(n) + 0.6y(n - 1) = 3x(n) - x(n - 2)$. Đáp ứng tần số $H(e^{j\\omega})$ của hệ là:",
    "options": [
      "$H(e^{j\\omega}) = \\frac{2 + 0.6e^{-j\\omega}}{3 - e^{-j2\\omega}}$",
      "$H(e^{j\\omega}) = \\frac{3 - e^{-j2\\omega}}{2 + 0.6e^{-j\\omega}}$",
      "$H(e^{j\\omega}) = \\frac{3 - e^{-j\\omega}}{2 - 0.6e^{-j\\omega}}$",
      "$H(e^{j\\omega}) = \\frac{3e^{j2\\omega} - 1}{2e^{j2\\omega} + 0.6}$"
    ],
    "answer": 1,
    "explanation": "Biến đổi DTFT hai vế: $(2 + 0.6e^{-j\\omega})Y(e^{j\\omega}) = (3 - e^{-j2\\omega})X(e^{j\\omega}) \\implies H(e^{j\\omega}) = \\frac{Y(e^{j\\omega})}{X(e^{j\\omega})} = \\frac{3 - e^{-j2\\omega}}{2 + 0.6e^{-j\\omega}}$.",
    "trapNote": "Tử số luôn ứng với vế chứa $x$, mẫu số ứng với vế chứa $y$; nhớ đủ số mũ trễ $e^{-j2\\omega}$ của $x(n-2)$."
  },
  {
    "id": "N107",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q58",
    "source": "Phát triển từ Q58 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB có đáp ứng xung $h(n) = \\delta(n) + 3\\delta(n-1) - 3\\delta(n-3) - \\delta(n-4)$. Tính độ lớn đáp ứng tần số tại $\\omega = \\frac{\\pi}{2}$, tức $|H(e^{j\\pi/2})|$:",
    "options": [
      "$0$",
      "$2$",
      "$6$",
      "$8$"
    ],
    "answer": 2,
    "explanation": "$H(e^{j\\pi/2}) = 1 + 3e^{-j\\pi/2} - 3e^{-j3\\pi/2} - e^{-j2\\pi} = 1 + 3(-j) - 3(+j) - 1 = -6j$. Suy ra $|H(e^{j\\pi/2})| = 6$.",
    "trapNote": "Nhớ giá trị quay pha: $e^{-j\\pi/2} = -j$, $e^{-j3\\pi/2} = +j$, $e^{-j2\\pi} = +1$."
  },
  {
    "id": "N108",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q59",
    "source": "Phát triển từ Q59 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB nhân quả $h(n) = (-0.5)^n u(n)$. Đầu ra $y(n)$ ứng với tín hiệu kích thích $x(n) = 5e^{j\\frac{\\pi}{2}n}$ là:",
    "options": [
      "$y(n) = 2\\sqrt{5}\\,e^{j\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)}$",
      "$y(n) = \\frac{10}{\\sqrt{5}}\\,e^{j\\left(\\frac{\\pi}{2}n - \\arctan(0.5)\\right)}$",
      "$y(n) = 4\\sqrt{5}\\,e^{j\\left(\\frac{\\pi}{2}n + \\arctan(2)\\right)}$",
      "$y(n) = 2\\sqrt{5}\\,e^{j\\left(\\frac{\\pi}{2}n + \\arctan(0.5)\\right)}$"
    ],
    "answer": 3,
    "explanation": "Ta có $H(e^{j\\omega}) = \\frac{1}{1 + 0.5e^{-j\\omega}}$. Tại $\\omega = \\frac{\\pi}{2}$: $H(e^{j\\pi/2}) = \\frac{1}{1 - 0.5j} = \\frac{1 + 0.5j}{1 + 0.25} = \\frac{2}{\\sqrt{5}} e^{+j\\arctan(0.5)}$. Nhân với $x(n) = 5 e^{j\\frac{\\pi}{2}n}$ được biên độ $5 \\cdot \\frac{2}{\\sqrt{5}} = 2\\sqrt{5}$ và pha cộng $+\\arctan(0.5)$.",
    "trapNote": "Vì mẫu là $1 - 0.5j$ có góc pha $-\\arctan(0.5)$, nên khi nghịch đảo phân thức góc pha của $H$ mang dấu DƯƠNG $+\\arctan(0.5)$!"
  },
  {
    "id": "N109",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q60",
    "source": "Phát triển từ Q60 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB có $h(n) = (1 - \\sqrt{3})\\delta(n) + \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng của hệ với đầu vào $x(n) = 4\\cos\\left(\\frac{\\pi}{2}n\\right)$ là:",
    "options": [
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n - \\frac{5\\pi}{6}\\right)$",
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{6}\\right)$",
      "$y(n) = 4\\cos\\left(\\frac{\\pi}{2}n + \\frac{5\\pi}{6}\\right)$",
      "$y(n) = 8\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right)$"
    ],
    "answer": 0,
    "explanation": "Tại $\\omega = \\frac{\\pi}{2}$: $H(e^{j\\pi/2}) = (1 - \\sqrt{3}) + (-j) + (-1) = -\\sqrt{3} - j$ (nằm ở góc phần tư thứ III). Khi đó $|H| = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = 2$ và $\\phi = -\\pi + \\frac{\\pi}{6} = -\\frac{5\\pi}{6}$. Suy ra $y(n) = 8\\cos\\left(\\frac{\\pi}{2}n - \\frac{5\\pi}{6}\\right)$.",
    "trapNote": "Cực kỳ chú ý dấu của phần thực $-\\sqrt{3} < 0$ và phần ảo $-1 < 0$ (góc phần tư III, không thể dùng $\\arctan(1/\\sqrt{3}) = \\pi/6$ trực tiếp)."
  },
  {
    "id": "N110",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q62",
    "source": "Phát triển từ Q62 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB thực $h(n) = 2\\delta(n) + 4\\delta(n-1) + 2\\delta(n-2)$ và tín hiệu vào $x(n) = 3\\cos\\left(\\frac{\\pi}{3}n\\right) + 5\\cos(\\pi n)$. Đầu ra $y(n)$ của hệ là:",
    "options": [
      "$y(n) = 18\\cos\\left(\\frac{\\pi}{3}n\\right) + 10\\cos(\\pi n)$",
      "$y(n) = 18\\cos\\left(\\frac{\\pi}{3}n - \\frac{\\pi}{3}\\right)$",
      "$y(n) = 12\\cos\\left(\\frac{\\pi}{3}n - \\frac{\\pi}{3}\\right) + 5\\cos(\\pi n)$",
      "$y(n) = 18\\cos\\left(\\frac{\\pi}{3}n + \\frac{\\pi}{3}\\right)$"
    ],
    "answer": 1,
    "explanation": "Viết $H(e^{j\\omega}) = e^{-j\\omega}(4 + 4\\cos\\omega)$. Tại $\\omega = \\pi$: $4 + 4(-1) = 0 \\implies$ thành phần $5\\cos(\\pi n)$ bị triệt tiêu hoàn toàn! Tại $\\omega = \\frac{\\pi}{3}$: $H(e^{j\\pi/3}) = e^{-j\\pi/3}(4 + 4 \\cdot 0.5) = 6 e^{-j\\pi/3}$. Vậy $y(n) = 18\\cos\\left(\\frac{\\pi}{3}n - \\frac{\\pi}{3}\\right)$.",
    "trapNote": "Hệ $[2, 4, 2]$ có pha tuyến tính trễ $1$ mẫu ($e^{-j\\omega}$), nên dịch pha thêm $-\\frac{\\pi}{3}$ ở tần số $\\pi/3$ và chặn hoàn toàn tần số $\\pi$."
  },
  {
    "id": "N111",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q63",
    "source": "Phát triển từ Q63 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB nhân quả $y(n) + 0.6\\,y(n - 1) = b\\,x(n)$ ($b > 0$). Để giá trị cực đại của $|H(e^{j\\omega})|$ bằng đúng $1$, hãy tìm $b$ và giá trị $|H(e^{j0})|$ khi đó:",
    "options": [
      "$b = 1.6$; $|H(e^{j0})| = 1$",
      "$b = 0.6$; $|H(e^{j0})| = 0.375$",
      "$b = 0.4$; $|H(e^{j0})| = 0.25$",
      "$b = 0.4$; $|H(e^{j0})| = 1$"
    ],
    "answer": 2,
    "explanation": "$H(e^{j\\omega}) = \\frac{b}{1 + 0.6e^{-j\\omega}}$. Vì mẫu $1 + 0.6e^{-j\\omega}$ nhỏ nhất tại $\\omega = \\pi$ ($1 - 0.6 = 0.4$), nên $\\max |H| = \\frac{b}{0.4} = 1 \\Rightarrow b = 0.4$ (bộ lọc thông cao). Khi đó $|H(e^{j0})| = \\frac{0.4}{1 + 0.6} = 0.25$.",
    "trapNote": "Cẩn thận dấu cộng $+0.6 y(n-1)$: cực đại chuyển từ $\\omega = 0$ sang $\\omega = \\pi$ (bộ lọc thông cao, không phải thông thấp)!"
  },
  {
    "id": "N112",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q64",
    "source": "Phát triển từ Q64 · Bài 9",
    "diagramId": null,
    "diagramSpec": null,
    "question": "Cho hệ thống TTBB nhân quả $h(n) = (-0.5)^n u(n)$ và đầu vào $x(n) = 12 + 4\\cos(\\pi n)$. Đáp ứng xác lập $y(n)$ của hệ là:",
    "options": [
      "$y(n) = 24 + \\frac{8}{3}\\cos(\\pi n)$",
      "$y(n) = 12 + 8\\cos(\\pi n)$",
      "$y(n) = 8 + 4\\cos(\\pi n)$",
      "$y(n) = 8 + 8\\cos(\\pi n)$"
    ],
    "answer": 3,
    "explanation": "Với $H(e^{j\\omega}) = \\frac{1}{1 + 0.5e^{-j\\omega}}$: tại $\\omega = 0$, $H(0) = \\frac{1}{1.5} = \\frac{2}{3}$; tại $\\omega = \\pi$, $H(\\pi) = \\frac{1}{1 - 0.5} = 2$. Suy ra $y(n) = 12\\cdot\\frac{2}{3} + 4\\cdot 2\\cos(\\pi n) = 8 + 8\\cos(\\pi n)$.",
    "trapNote": "Không lẫn với hệ $(+0.5)^n u(n)$ (hệ $+0.5$ cho $H(0)=2, H(\\pi)=2/3$, ngược lại hoàn toàn)."
  },
  {
    "id": "N113",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q65",
    "source": "Phát triển từ Q65 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        -1
      ],
      "a": [
        1
      ],
      "yMax": 2.4,
      "marks": [
        0,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| của hệ thống sai phân bậc 1"
    },
    "question": "Quan sát đồ thị đáp ứng biên độ $|H(e^{j\\omega})|$ trên $[-\\pi, \\pi]$ bên dưới (bằng $0$ tại $\\omega = 0$, tăng đều tới $2$ tại $\\omega = \\pm\\pi$). Đặc tính lọc của hệ thống này là:",
    "options": [
      "Bộ lọc thông cao (chặn thành phần một chiều $\\omega=0$, khuếch đại tần số cao quanh $\\pm\\pi$)",
      "Bộ lọc thông thấp (cho tần số thấp quanh $\\omega=0$ đi qua)",
      "Bộ lọc triệt dải ở $\\omega = \\pm\\pi/2$",
      "Bộ lọc thông toàn bộ (All-pass)"
    ],
    "answer": 0,
    "explanation": "Biên độ đáp ứng bằng $0$ tại tần số thấp nhất $\\omega = 0$ (triệt tiêu tín hiệu một chiều DC) và đạt cực đại $= 2$ tại tần số cao nhất $\\omega = \\pm\\pi$ $\\implies$ đây là đặc trưng của <b>bộ lọc thông cao</b>.",
    "trapNote": "Ghi nhớ: $\\omega = 0$ là tần số thấp (DC), $\\omega = \\pm\\pi$ là tần số cao nhất (Nyquist $F_s/2$)."
  },
  {
    "id": "N114",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q65",
    "source": "Phát triển từ Q65 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        1,
        1
      ],
      "a": [
        1
      ],
      "yMax": 3.4,
      "marks": [
        0,
        2.0943951023931953,
        -2.0943951023931953,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| của hệ y(n) = x(n) + x(n-1) + x(n-2)"
    },
    "question": "Hệ thống trung bình trượt $3$ điểm $y(n) = x(n) + x(n-1) + x(n-2)$ có đồ thị $|H(e^{j\\omega})|$ như hình vẽ, hoạt động ở tần số lấy mẫu $F_s = 1500\\text{ Hz}$. Hệ thống này sẽ <b>triệt tiêu hoàn toàn</b> thành phần hình sin tương tự (trong băng $[0, F_s/2]$) có tần số $F_0$ bằng:",
    "options": [
      "$F_0 = 250\\text{ Hz}$",
      "$F_0 = 500\\text{ Hz}$",
      "$F_0 = 750\\text{ Hz}$",
      "$F_0 = 375\\text{ Hz}$"
    ],
    "answer": 1,
    "explanation": "$H(e^{j\\omega}) = e^{-j\\omega}(1 + 2\\cos\\omega) = 0 \\iff \\cos\\omega = -\\frac{1}{2} \\iff \\omega = \\pm\\frac{2\\pi}{3}$. Quy đổi sang tần số tương tự: $F_0 = \\frac{\\omega_0}{2\\pi} F_s = \\frac{1}{3} \\times 1500 = 500\\text{ Hz}$.",
    "trapNote": "Giải phương trình $1 + 2\\cos\\omega = 0 \\Rightarrow \\cos\\omega = -1/2$ cho $\\omega = 2\\pi/3$ (chứ không phải $\\pi/3$)."
  },
  {
    "id": "N115",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q65",
    "source": "Phát triển từ Q65 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        -1.4142135623730951,
        1
      ],
      "a": [
        1
      ],
      "yMax": 3.8,
      "marks": [
        0,
        0.7853981633974483,
        -0.7853981633974483,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đồ thị |H(e^(jω))| của bộ lọc notch bậc 2 (1 - √2 e^(-jω) + e^(-j2ω))"
    },
    "question": "Bộ lọc triệt nhiễu nguồn $y(n) = x(n) - \\sqrt{2}\\,x(n-1) + x(n-2)$ có đồ thị đáp ứng biên độ cắt trục hoành tại $\\pm\\omega_0$ như hình vẽ. Với tốc độ lấy mẫu $F_s = 1600\\text{ Hz}$, hệ thống triệt tiêu hoàn toàn tần số tương tự nào?",
    "options": [
      "$F_0 = 400\\text{ Hz}$",
      "$F_0 = 100\\text{ Hz}$",
      "$F_0 = 200\\text{ Hz}$",
      "$F_0 = 800\\text{ Hz}$"
    ],
    "answer": 2,
    "explanation": "Đưa về dạng đối xứng: $H(e^{j\\omega}) = e^{-j\\omega}(2\\cos\\omega - \\sqrt{2}) = 0 \\iff \\cos\\omega = \\frac{\\sqrt{2}}{2} \\iff \\omega_0 = \\frac{\\pi}{4}$. Với $F_s = 1600\\text{ Hz}$: $F_0 = \\frac{\\pi/4}{2\\pi} \\times 1600 = 200\\text{ Hz}$.",
    "trapNote": "Công thức đổi quy chuẩn: $F = \\frac{\\omega}{2\\pi} F_s$ (tương ứng $\\omega = \\pi \\leftrightarrow F_s/2$)."
  },
  {
    "id": "N116",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "chuan",
    "bankTag": "extended_120",
    "derivedFrom": "Q65",
    "source": "Phát triển từ Q65 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        0.4,
        0,
        -0.4
      ],
      "a": [
        1,
        0,
        0.2
      ],
      "yMax": 1.2,
      "marks": [
        0,
        1.5707963267948966,
        -1.5707963267948966,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| đạt đỉnh = 1 tại ±π/2"
    },
    "question": "Một hệ thống TTBB có đáp ứng biên độ trên $[-\\pi, \\pi]$ như đồ thị bên dưới (bằng $0$ tại $\\omega = 0$ và $\\omega = \\pm\\pi$, đạt đỉnh bằng $1$ tại $\\omega = \\pm\\pi/2$). Nếu làm việc với $F_s = 1200\\text{ Hz}$, đây là bộ lọc gì và cho tần số tương tự nào đi qua mạnh nhất?",
    "options": [
      "Bộ lọc thông cao; tần số $600\\text{ Hz}$",
      "Bộ lọc triệt dải; triệt tần số $300\\text{ Hz}$",
      "Bộ lọc thông thấp; tần số $0\\text{ Hz}$",
      "Bộ lọc thông dải; cho tần số $300\\text{ Hz}$ đi qua mạnh nhất"
    ],
    "answer": 3,
    "explanation": "Đồ thị chỉ cho một dải tần số quanh tâm $\\omega_0 = \\pm\\frac{\\pi}{2}$ đi qua (hệ số $1$) trong khi chặn hoàn toàn cả DC ($\\omega=0$) lẫn tần số Nyquist ($\\omega=\\pm\\pi$) $\\implies$ <b>bộ lọc thông dải</b>. Tần số trung tâm: $F_0 = \\frac{\\pi/2}{2\\pi} \\cdot 1200 = 300\\text{ Hz}$.",
    "trapNote": "Nhìn đỉnh nhọn hay đáy chữ V để phân biệt thông dải (đỉnh $= 1$) với triệt dải/notch (đáy $= 0$)."
  },
  {
    "id": "N117",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q64",
    "source": "Phát triển từ Q64 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_and_phase",
      "b": [
        0.2
      ],
      "a": [
        1,
        0.8
      ],
      "yMax": 1.2,
      "marks": [
        0,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng tần số H(e^(jω)) = 0.2 / (1 + 0.8e^(-jω))"
    },
    "question": "Hệ thống TTBB $H(e^{j\\omega}) = \\frac{0.2}{1 + 0.8e^{-j\\omega}}$ có đồ thị biên độ và pha như hình dưới (tại $\\omega = 0$ biên độ bằng $1/9$, tại $\\omega = \\pm\\pi$ biên độ bằng $1$). Đầu ra $y(n)$ ứng với tín hiệu $x(n) = 18 + 5\\cos(\\pi n)$ là:",
    "options": [
      "$y(n) = 2 + 5\\cos(\\pi n)$",
      "$y(n) = 18 + \\frac{5}{9}\\cos(\\pi n)$",
      "$y(n) = 2 - 5\\cos(\\pi n)$",
      "$y(n) = \\frac{18}{5} + 5\\cos(\\pi n)$"
    ],
    "answer": 0,
    "explanation": "Từ công thức và đồ thị (pha tại $0$ và $\\pm\\pi$ đều bằng $0$): $H(e^{j0}) = \\frac{0.2}{1.8} = \\frac{1}{9}$, $H(e^{j\\pi}) = \\frac{0.2}{0.2} = 1$. Do đó $y(n) = 18\\cdot\\frac{1}{9} + 5\\cdot 1\\cdot\\cos(\\pi n) = 2 + 5\\cos(\\pi n)$.",
    "trapNote": "Dấu $+0.8e^{-j\\omega}$ làm cho thành phần DC ($\\omega=0$) bị suy giảm $9$ lần, còn thành phần $\\pi$ đi qua nguyên vẹn."
  },
  {
    "id": "N118",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q56",
    "source": "Phát triển từ Q56 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_and_phase",
      "b": [
        0,
        0,
        0,
        1
      ],
      "a": [
        1
      ],
      "yMax": 1.5,
      "marks": [
        0,
        1.0471975511965976,
        -1.0471975511965976,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Hệ thống thông toàn bộ có |H(ω)| = 1 và pha tuyến tính độ dốc -3"
    },
    "question": "Một hệ thống TTBB có đáp ứng biên độ $|H(e^{j\\omega})| \\equiv 1$ với mọi $\\omega$ và đáp ứng pha tuyến tính $\\theta(\\omega) = -3\\omega$ (nhảy $2\\pi$ tại $\\pm\\pi/3,\\ \\pm\\pi$ để nằm gọn trong $(-\\pi, \\pi]$) như hình vẽ. Nếu đưa tín hiệu $x(n) = 4\\cos\\left(\\frac{\\pi}{3}n + \\frac{\\pi}{6}\\right)$ vào hệ, đầu ra $y(n)$ là:",
    "options": [
      "$y(n) = 4\\cos\\left(\\frac{\\pi}{3}n + \\frac{\\pi}{6}\\right)$",
      "$y(n) = 4\\cos\\left(\\frac{\\pi}{3}n - \\frac{5\\pi}{6}\\right)$",
      "$y(n) = 4\\cos\\left(\\frac{\\pi}{3}n + \\frac{7\\pi}{6}\\right)$",
      "$y(n) = 12\\cos\\left(\\frac{\\pi}{3}n - \\frac{5\\pi}{6}\\right)$"
    ],
    "answer": 1,
    "explanation": "Độ dốc pha bằng $-3$ tương ứng với hệ thống trễ thuần $3$ mẫu: $h(n) = \\delta(n - 3) \\implies H(e^{j\\omega}) = e^{-j3\\omega}$. Tại $\\omega_0 = \\frac{\\pi}{3}$: $|H| = 1$ và $\\phi(\\frac{\\pi}{3}) = -3\\cdot\\frac{\\pi}{3} = -\\pi$. Vậy $y(n) = 4\\cos\\left(\\frac{\\pi}{3}n + \\frac{\\pi}{6} - \\pi\\right) = 4\\cos\\left(\\frac{\\pi}{3}n - \\frac{5\\pi}{6}\\right)$.",
    "trapNote": "Hoặc thay trực tiếp phép trễ $y(n) = x(n-3) = 4\\cos\\left(\\frac{\\pi}{3}(n-3) + \\frac{\\pi}{6}\\right) = 4\\cos\\left(\\frac{\\pi}{3}n - \\frac{5\\pi}{6}\\right)$."
  },
  {
    "id": "N119",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q64",
    "source": "Phát triển từ Q64 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_and_phase",
      "b": [
        1,
        2,
        1
      ],
      "a": [
        1
      ],
      "yMax": 4.4,
      "marks": [
        0,
        1.5707963267948966,
        -1.5707963267948966,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đồ thị biên độ và pha của bộ lọc h(n) = δ(n) + 2δ(n-1) + δ(n-2)"
    },
    "question": "Bộ lọc $h(n) = \\delta(n) + 2\\delta(n-1) + \\delta(n-2)$ có đồ thị biên độ và pha như hình vẽ. Nếu lấy mẫu tín hiệu $x_a(t) = 2 + 3\\cos(2\\pi\\cdot 500t) + 4\\cos(2\\pi\\cdot 1000t)$ ở $F_s = 2000\\text{ Hz}$ rồi đưa qua hệ thống này, đầu ra $y(n)$ là:",
    "options": [
      "$y(n) = 8 + 6\\cos\\left(\\frac{\\pi}{2}n\\right)$",
      "$y(n) = 2 + 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right)$",
      "$y(n) = 8 + 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right)$",
      "$y(n) = 8 + 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right) + 16\\cos(\\pi n)$"
    ],
    "answer": 2,
    "explanation": "Với $F_s = 2000\\text{ Hz}$, các tần số góc rời rạc của $x(n)$ là: $\\omega_1 = 0$, $\\omega_2 = 2\\pi\\frac{500}{2000} = \\frac{\\pi}{2}$, $\\omega_3 = 2\\pi\\frac{1000}{2000} = \\pi$. Từ đồ thị và công thức $H(e^{j\\omega}) = e^{-j\\omega}(2 + 2\\cos\\omega)$: $H(0) = 4$; $H(\\pi/2) = 2e^{-j\\pi/2}$; $H(\\pi) = 0$. Vậy $y(n) = 8 + 6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{2}\\right)$.",
    "trapNote": "Bài toán tổng hợp Bài 2 + Bài 9 chuẩn đề thi: nhớ quy đổi $F \\to \\omega = 2\\pi F / F_s$ rồi đọc $|H|$ và pha từ đồ thị."
  },
  {
    "id": "N120",
    "lesson": 9,
    "lessonTitle": "Bài 9: Hệ thống trên miền tần số",
    "difficulty": "nang_cao",
    "bankTag": "extended_120",
    "derivedFrom": "Q65",
    "source": "Phát triển từ Q65 · Bài 9",
    "diagramId": null,
    "diagramSpec": {
      "type": "freq_response",
      "layout": "mag_only",
      "b": [
        1,
        0,
        0,
        1
      ],
      "a": [
        1
      ],
      "yMax": 2.4,
      "marks": [
        0,
        1.0471975511965976,
        -1.0471975511965976,
        2.0943951023931953,
        -2.0943951023931953,
        3.141592653589793,
        -3.141592653589793
      ],
      "title": "Đáp ứng biên độ |H(e^(jω))| của bộ lọc lược y(n) = x(n) + x(n-3)"
    },
    "question": "Bộ lọc $y(n) = x(n) + x(n - 3)$ có đồ thị $|H(e^{j\\omega})|$ trên $[-\\pi, \\pi]$ như hình vẽ (triệt tiêu tại $\\pm\\pi/3$ và $\\pm\\pi$, cực đại bằng $2$ tại $0$ và $\\pm 2\\pi/3$). Nếu đưa đầu vào $x(n) = 2 + 5\\cos\\left(\\frac{\\pi}{3}n\\right) - 3\\cos\\left(\\frac{2\\pi}{3}n\\right) + \\cos(\\pi n)$ vào hệ, thành phần nào sẽ cho ra $y(n)$?",
    "options": [
      "$y(n) = 4 + 10\\cos\\left(\\frac{\\pi}{3}n\\right)$",
      "$y(n) = 4 + 6\\cos\\left(\\frac{2\\pi}{3}n\\right)$",
      "$y(n) = 2 - 3\\cos\\left(\\frac{2\\pi}{3}n\\right)$",
      "$y(n) = 4 - 6\\cos\\left(\\frac{2\\pi}{3}n\\right)$"
    ],
    "answer": 3,
    "explanation": "Ta có $H(e^{j\\omega}) = 1 + e^{-j3\\omega}$: tại $\\omega = 0$: $H(0) = 2$; tại $\\omega = \\pi/3$: $1 + e^{-j\\pi} = 0$ (triệt tiêu!); tại $\\omega = 2\\pi/3$: $1 + e^{-j2\\pi} = 2$ (pha $= 0$); tại $\\omega = \\pi$: $1 + e^{-j3\\pi} = 0$ (triệt tiêu!). Do đó $y(n) = 2\\cdot 2 - 3\\cdot 2\\cos\\left(\\frac{2\\pi}{3}n\\right) = 4 - 6\\cos\\left(\\frac{2\\pi}{3}n\\right)$.",
    "trapNote": "Thành phần $\\frac{2\\pi}{3}$ giữ nguyên dấu âm $-3 \\times 2 = -6$ vì tại đó $e^{-j3(2\\pi/3)} = e^{-j2\\pi} = +1$ (pha dịch bằng $0$)."
  }
];

  global.DSP_EXTENDED_QUESTIONS = EXTENDED_QUESTIONS;
  if (Array.isArray(global.DSP_QUESTIONS)) {
    global.DSP_QUESTIONS = global.DSP_QUESTIONS.concat(EXTENDED_QUESTIONS);
  } else {
    global.DSP_QUESTIONS = EXTENDED_QUESTIONS.slice();
  }
})(window);
