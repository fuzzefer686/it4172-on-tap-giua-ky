// Thư viện vẽ sơ đồ và đồ thị SVG vector cho ngân hàng câu hỏi IT4172 (Bài 1 - Bài 9)
(function (global) {
  "use strict";

  const C = {
    ink: "#111827",
    muted: "#4B5563",
    grid: "#E2E8F0",
    axis: "#64748B",
    blue: "#0F52BA",
    blueFill: "#EFF6FF",
    amber: "#C2410C",
    amberFill: "#FFF7ED",
    red: "#B91C1C",
    white: "#FFFFFF"
  };

  function singleStemSVG(valsMap, nMin, nMax, yMax, yLabel, color, title) {
    const W = 540, H = 195;
    const pad = { l: 48, r: 20, t: 24, b: 32 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const xPx = (n) => pad.l + ((n - nMin) / (nMax - nMin)) * pw;
    const yPx = (v) => pad.t + ((yMax - v) / yMax) * ph;

    let grid = "";
    const yStep = yMax <= 4 ? 1 : 1;
    for (let v = 0; v <= yMax; v += yStep) {
      const y = yPx(v);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
      grid += `<text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
    }
    for (let n = nMin; n <= nMax; n++) {
      const x = xPx(n);
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${n === 0 ? C.axis : C.grid}" stroke-width="${n === 0 ? 1 : 0.8}" stroke-dasharray="${n === 0 ? "3,3" : "none"}"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="11" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${n}</text>`;
    }

    let stems = "";
    for (let n = nMin; n <= nMax; n++) {
      const v = valsMap[n] !== undefined ? valsMap[n] : 0;
      const x = xPx(n);
      const y0 = yPx(0);
      const y1 = yPx(v);
      if (v !== 0) {
        stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${color}" stroke-width="2.2"/>`;
        stems += `<circle cx="${x}" cy="${y1}" r="4.2" fill="${C.white}" stroke="${color}" stroke-width="2.2"/>`;
      } else {
        stems += `<circle cx="${x}" cy="${y0}" r="2.6" fill="${C.white}" stroke="${C.axis}" stroke-width="1.3"/>`;
      }
    }

    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${stems}
      <text x="${pad.l}" y="15" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11.5" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">${yLabel}</text>
      <text x="${pad.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-size="11" fill="${C.muted}">n</text>
    </svg>`;
  }

  function renderStemPairSVG(config) {
    const nMin = config.nMin ?? -5;
    const nMax = config.nMax ?? 5;
    const yMax = config.yMax ?? 4;
    const s1 = singleStemSVG(config.xMap, nMin, nMax, yMax, "x(n)", C.blue, config.xTitle || "Tín hiệu x(n)");
    const s2 = singleStemSVG(config.yMap, nMin, nMax, yMax, "y(n)", C.amber, config.yTitle || "Tín hiệu y(n)");
    return `<div class="diagram-stack">${s1}${s2}</div>`;
  }

  function renderSampledSineSVG(config) {
    const N0 = config.periodSamples || 20;
    const Nmax = config.nMax || 50;
    const amp = config.amp || 100;
    const W = 560, H = 235;
    const pad = { l: 50, r: 18, t: 26, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const xPx = (n) => pad.l + (n / Nmax) * pw;
    const yPx = (v) => pad.t + ((amp - v) / (2 * amp)) * ph;

    let grid = "";
    for (let v = -amp; v <= amp; v += amp / 2) {
      const y = yPx(v);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
    }
    const xStep = config.xStep || 5;
    for (let n = 0; n <= Nmax; n += xStep) {
      const x = xPx(n);
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${C.grid}" stroke-width="0.8"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${n}</text>`;
    }

    let stems = "";
    const y0 = yPx(0);
    for (let n = 0; n <= Nmax; n++) {
      const val = amp * Math.sin((2 * Math.PI * n) / N0);
      const x = xPx(n);
      const y = yPx(val);
      stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="1.5"/>`;
      stems += `<circle cx="${x}" cy="${y}" r="2.7" fill="${C.white}" stroke="${C.blue}" stroke-width="1.5"/>`;
    }

    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Đồ thị tín hiệu sin lấy mẫu">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${stems}
      <text x="${pad.l}" y="16" font-size="12" font-weight="600" fill="${C.ink}">${config.title || "Tín hiệu hình sin sau lấy mẫu"}</text>
      <text x="15" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 15 ${pad.t + ph / 2})">Biên độ</text>
      <text x="${pad.l + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="${C.muted}">Mẫu (n)</text>
    </svg>`;
  }

  function renderSignalWaveSVG(type) {
    const W = 540, H = 205;
    const pad = { l: 48, r: 18, t: 24, b: 34 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const y0 = pad.t + ph / 2;

    let grid = "";
    [-1, -0.5, 0, 0.5, 1].forEach((v) => {
      const y = pad.t + ((1 - v) / 2) * ph;
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.1 : 0.8}"/>`;
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
    });
    for (let k = 0; k <= 10; k++) {
      const x = pad.l + (k / 10) * pw;
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${C.grid}" stroke-width="0.8"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${k * 10}</text>`;
    }

    let content = "";
    let xLabel = "Thời gian (s)";
    let title = "Dạng biểu diễn tín hiệu";

    if (type === "continuous_wave") {
      let pts = [];
      for (let i = 0; i <= 160; i++) {
        const u = i / 160;
        const x = pad.l + u * pw;
        const y = pad.t + ((1 - Math.sin(2 * Math.PI * u)) / 2) * ph;
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      content = `<polyline fill="none" stroke="${C.blue}" stroke-width="2.4" points="${pts.join(" ")}"/>`;
      title = "Biểu diễn tín hiệu theo thời gian";
    } else if (type === "quantized_wave") {
      let pts = [];
      const levels = 8;
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const raw = Math.sin(2 * Math.PI * u);
        const q = Math.round(raw * (levels / 2)) / (levels / 2);
        const x = pad.l + u * pw;
        const y = pad.t + ((1 - q) / 2) * ph;
        if (i > 0) {
          const prevY = pts[pts.length - 1].split(",")[1];
          pts.push(`${x.toFixed(1)},${prevY}`);
        }
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      content = `<polyline fill="none" stroke="${C.amber}" stroke-width="2.2" points="${pts.join(" ")}"/>`;
      title = "Tín hiệu đã rời rạc hóa trục biên độ trên thời gian liên tục";
    } else {
      xLabel = "Mẫu (n)";
      for (let i = 0; i <= 20; i++) {
        const u = i / 20;
        const x = pad.l + u * pw;
        const y = pad.t + ((1 - Math.sin(2 * Math.PI * u)) / 2) * ph;
        content += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="1.6"/>`;
        content += `<circle cx="${x}" cy="${y}" r="3.2" fill="${C.white}" stroke="${C.blue}" stroke-width="1.7"/>`;
      }
      title = "Dãy mẫu rời rạc theo chỉ số nguyên";
    }

    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${content}
      <text x="${pad.l}" y="16" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">Biên độ (V)</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">${xLabel}</text>
    </svg>`;
  }

  function svgArrowDefs() {
    return `<defs>
      <marker id="arr-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${C.ink}"/>
      </marker>
    </defs>`;
  }

  function blockBox(x, y, label, w = 68, h = 34, fill = C.blueFill, stroke = C.blue) {
    return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${C.ink}" font-family="IBM Plex Mono, monospace">${label}</text>`;
  }

  function sumCircle(x, y, r = 13) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.white}" stroke="${C.ink}" stroke-width="1.6"/>
      <line x1="${x - 6}" y1="${y}" x2="${x + 6}" y2="${y}" stroke="${C.ink}" stroke-width="1.5"/>
      <line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 6}" stroke="${C.ink}" stroke-width="1.5"/>`;
  }

  function renderBlockInterconnectSVG(variant) {
    const W = 540, H = 180;
    let body = "";
    if (variant === "ma02_c14") {
      body = `
        <text x="20" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="52" y1="90" x2="96" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(134, 90, "h₁(n)")}
        <line x1="168" y1="90" x2="220" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="220" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="220,90 220,45 272,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="220,90 220,135 272,135" marker-end="url(#arr-b)"/>
        ${blockBox(310, 45, "h₂(n)")}
        ${blockBox(310, 135, "h₃(n)")}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="344,45 415,45 415,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="344,135 415,135 415,105" marker-end="url(#arr-b)"/>
        ${sumCircle(415, 90)}
        <line x1="428" y1="90" x2="486" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="494" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else if (variant === "ma02_c15") {
      body = `
        <text x="38" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="72" y1="90" x2="140" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="140" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="140,90 140,45 215,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="140,90 140,135 215,135" marker-end="url(#arr-b)"/>
        ${blockBox(255, 45, "h₁(n)")}
        ${blockBox(255, 135, "h₂(n)")}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="289,45 385,45 385,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="289,135 385,135 385,105" marker-end="url(#arr-b)"/>
        ${sumCircle(385, 90)}
        <line x1="398" y1="90" x2="475" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="484" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else {
      // ck20211_c1: [(h1 -> h2) || h3] -> h4
      body = `
        <text x="16" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="46" y1="90" x2="80" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="80" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="80,90 80,45 124,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="80,90 80,135 176,135" marker-end="url(#arr-b)"/>
        ${blockBox(162, 45, "h₁(n)", 62, 32)}
        <line x1="193" y1="45" x2="225" y2="45" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(262, 45, "h₂(n)", 62, 32)}
        ${blockBox(212, 135, "h₃(n)", 64, 32)}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="293,45 345,45 345,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="244,135 345,135 345,105" marker-end="url(#arr-b)"/>
        ${sumCircle(345, 90)}
        <line x1="358" y1="90" x2="394" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(430, 90, "h₄(n)", 62, 32)}
        <line x1="461" y1="90" x2="496" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="503" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống TTBB">${svgArrowDefs()}${body}</svg>`;
  }

  function gainTriangleRight(x, y, val) {
    return `<polygon points="${x - 14},${y - 12} ${x - 14},${y + 12} ${x + 12},${y}" fill="${C.blueFill}" stroke="${C.blue}" stroke-width="1.5"/>
      <text x="${x - 2}" y="${y - 17}" text-anchor="middle" font-size="12" font-weight="600" fill="${C.blue}" font-family="IBM Plex Mono, monospace">${val}</text>`;
  }

  function gainTriangleLeft(x, y, val) {
    return `<polygon points="${x + 14},${y - 12} ${x + 14},${y + 12} ${x - 12},${y}" fill="${C.amberFill}" stroke="${C.amber}" stroke-width="1.5"/>
      <text x="${x + 2}" y="${y - 17}" text-anchor="middle" font-size="12" font-weight="600" fill="${C.amber}" font-family="IBM Plex Mono, monospace">${val}</text>`;
  }

  function delayBox(x, y) {
    return `<rect x="${x - 15}" y="${y - 14}" width="30" height="28" rx="3" fill="${C.white}" stroke="${C.ink}" stroke-width="1.6"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}" font-family="IBM Plex Mono, monospace">D</text>`;
  }

  function renderDelayDiagramSVG(variant) {
    const W = 540, H = 235;
    let body = "";
    if (variant === "fir_325" || variant === "iir_325_fb4") {
      // Left side: x(n) -> D -> D -> D, taps 3, 2, 5
      body += `
        <text x="16" y="42" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="48" y1="38" x2="152" y2="38" stroke="${C.ink}" stroke-width="1.6"/>
        ${gainTriangleRight(165, 38, "3")}
        <line x1="177" y1="38" x2="255" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>

        <line x1="88" y1="38" x2="88" y2="62" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${delayBox(88, 78)}
        <line x1="88" y1="92" x2="88" y2="122" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="88" cy="105" r="2.6" fill="${C.ink}"/>
        <line x1="88" y1="105" x2="152" y2="105" stroke="${C.ink}" stroke-width="1.6"/>
        ${gainTriangleRight(165, 105, "2")}
        <line x1="177" y1="105" x2="255" y2="105" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>

        ${delayBox(88, 138)}
        <line x1="88" y1="152" x2="88" y2="174" stroke="${C.ink}" stroke-width="1.6"/>
        ${delayBox(88, 190)}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="88,204 88,220 152,220"/>
        ${gainTriangleRight(165, 220, "5")}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="177,220 270,220 270,120" marker-end="url(#arr-b)"/>

        ${sumCircle(270, 105)}
        <line x1="270" y1="92" x2="270" y2="53" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(270, 38)}`;

      if (variant === "fir_325") {
        body += `
          <line x1="283" y1="38" x2="480" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          <text x="490" y="42" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
      } else {
        body += `
          <line x1="283" y1="38" x2="352" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          ${sumCircle(367, 38)}
          <line x1="380" y1="38" x2="485" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          <text x="493" y="42" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>
          <circle cx="445" cy="38" r="2.6" fill="${C.ink}"/>
          <line x1="445" y1="38" x2="445" y2="68" stroke="${C.amber}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          ${delayBox(445, 84)}
          <polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="445,98 445,115 415,115"/>
          ${gainTriangleLeft(402, 115, "4")}
          <polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="390,115 367,115 367,53" marker-end="url(#arr-b)"/>`;
      }
    } else {
      // df2_canonical: y(n) - 0.5y(n-1) + 0.25y(n-2) = x(n) + 2x(n-1) - x(n-2)
      body = `
        <text x="20" y="42" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="52" y1="38" x2="175" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(190, 38)}
        <line x1="203" y1="38" x2="270" y2="38" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="242" y="27" text-anchor="middle" font-size="11.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">w(n)</text>
        <line x1="270" y1="38" x2="365" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="322" y="27" text-anchor="middle" font-size="11.5" font-weight="600" fill="${C.blue}" font-family="IBM Plex Mono, monospace">× 1</text>
        ${sumCircle(380, 38)}
        <line x1="393" y1="38" x2="480" y2="38" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="488" y="42" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>

        <circle cx="270" cy="38" r="2.6" fill="${C.ink}"/>
        <line x1="270" y1="38" x2="270" y2="70" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${delayBox(270, 86)}
        <line x1="270" y1="100" x2="270" y2="152" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${delayBox(270, 168)}

        <!-- Middle node at y=122 -->
        <circle cx="270" cy="122" r="2.6" fill="${C.ink}"/>
        <line x1="270" y1="122" x2="236" y2="122" stroke="${C.amber}" stroke-width="1.6"/>
        ${gainTriangleLeft(224, 122, "0.5")}
        <polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="212,122 190,122 190,53" marker-end="url(#arr-b)"/>

        <line x1="270" y1="122" x2="316" y2="122" stroke="${C.blue}" stroke-width="1.6"/>
        ${gainTriangleRight(328, 122, "2")}
        <line x1="340" y1="122" x2="365" y2="122" stroke="${C.blue}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(380, 122)}
        <line x1="380" y1="109" x2="380" y2="53" stroke="${C.blue}" stroke-width="1.6" marker-end="url(#arr-b)"/>

        <!-- Bottom node at y=206 -->
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="270,182 270,206"/>
        <line x1="270" y1="206" x2="236" y2="206" stroke="${C.amber}" stroke-width="1.6"/>
        ${gainTriangleLeft(224, 206, "-0.25")}
        <polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="212,206 168,206 168,122 190,122"/>

        <line x1="270" y1="206" x2="316" y2="206" stroke="${C.blue}" stroke-width="1.6"/>
        ${gainTriangleRight(328, 206, "-1")}
        <polyline fill="none" stroke="${C.blue}" stroke-width="1.6" points="340,206 380,206 380,137" marker-end="url(#arr-b)"/>
      `;
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Sơ đồ khối phần tử trễ D">${svgArrowDefs()}${body}</svg>`;
  }

  function renderMagResponseSVG(variant) {
    const W = 540, H = 220;
    const pad = { l: 48, r: 20, t: 26, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const xPx = (w) => pad.l + ((w + Math.PI) / (2 * Math.PI)) * pw;
    const yMax = 3.2;
    const yPx = (v) => pad.t + ((yMax - v) / yMax) * ph;

    let grid = "";
    [0, 1, 2, 3].forEach((v) => {
      const y = yPx(v);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
    });

    const wZero = variant === "notch_pi_2" ? Math.PI / 2 : Math.PI / 3;
    const xTicks = variant === "notch_pi_2"
      ? [[-Math.PI, "-π"], [-Math.PI / 2, "-π/2"], [0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"]]
      : [[-Math.PI, "-π"], [-Math.PI / 3, "-π/3"], [0, "0"], [Math.PI / 3, "π/3"], [Math.PI, "π"]];

    xTicks.forEach(([w, lbl]) => {
      const x = xPx(w);
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${w === 0 ? C.axis : C.grid}" stroke-width="${w === 0 ? 1 : 0.8}"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="11" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
    });

    let pts = [];
    for (let i = 0; i <= 240; i++) {
      const w = -Math.PI + (2 * Math.PI * i) / 240;
      const mag = variant === "notch_pi_2"
        ? Math.abs(2 * Math.cos(w))
        : Math.abs(2 * Math.cos(w) - 1);
      pts.push(`${xPx(w).toFixed(1)},${yPx(mag).toFixed(1)}`);
    }

    const zL = xPx(-wZero), zR = xPx(wZero), zY = yPx(0);
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Đồ thị đáp ứng biên độ">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      <polyline fill="none" stroke="${C.blue}" stroke-width="2.3" points="${pts.join(" ")}"/>
      <circle cx="${zL}" cy="${zY}" r="4.5" fill="${C.red}"/>
      <circle cx="${zR}" cy="${zY}" r="4.5" fill="${C.red}"/>
      <text x="${pad.l}" y="16" font-size="12" font-weight="600" fill="${C.ink}">Đáp ứng biên độ |H(e^(jω))| trên [-π, π]</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">|H(ω)|</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">Tần số góc rời rạc ω (rad/mẫu)</text>
    </svg>`;
  }

  // ================= PARAMETERIZED SPEC RENDERERS (FOR G01..G45) =================

  function renderSpecSignalWave(spec) {
    const W = 540, H = 210;
    const pad = { l: 50, r: 18, t: 28, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const amp = spec.amp || 1;
    const cycles = spec.cycles || 1;
    const mode = spec.mode || "continuous";
    const levels = spec.levels || 4;

    const yPx = (v) => pad.t + ((amp - v) / (2 * amp)) * ph;
    const y0 = yPx(0);

    let grid = "";
    const yTicks = mode === "digital_stem"
      ? [-1, -0.5, 0, 0.5, 1].map((r) => r * amp)
      : [-amp, -amp / 2, 0, amp / 2, amp];

    yTicks.forEach((v) => {
      const y = yPx(v);
      const isQuant = mode === "digital_stem" && v !== 0;
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : isQuant ? "#CBD5E1" : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.85}" stroke-dasharray="${isQuant ? "4,3" : "none"}"/>`;
      const lbl = Number.isInteger(v) ? String(v) : v.toFixed(1);
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
    });

    const nMax = spec.nMax || 16;
    const xStep = spec.xStep || 2;
    const isDiscreteX = mode === "discrete_stem" || mode === "digital_stem";
    if (isDiscreteX) {
      for (let n = 0; n <= nMax; n += xStep) {
        const x = pad.l + (n / nMax) * pw;
        grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${C.grid}" stroke-width="0.8"/>`;
        grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${n}</text>`;
      }
    } else {
      for (let k = 0; k <= 10; k++) {
        const x = pad.l + (k / 10) * pw;
        grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${C.grid}" stroke-width="0.8"/>`;
        grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${k}</text>`;
      }
    }

    let content = "";
    if (mode === "continuous") {
      const pts = [];
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const val = amp * Math.sin(2 * Math.PI * cycles * u);
        pts.push(`${(pad.l + u * pw).toFixed(1)},${yPx(val).toFixed(1)}`);
      }
      content = `<polyline fill="none" stroke="${C.blue}" stroke-width="2.3" points="${pts.join(" ")}"/>`;
    } else if (mode === "quantized_cont") {
      const pts = [];
      for (let i = 0; i <= 140; i++) {
        const u = i / 140;
        const raw = Math.sin(2 * Math.PI * cycles * u);
        const q = (Math.round(raw * (levels / 2)) / (levels / 2)) * amp;
        const x = pad.l + u * pw;
        const y = yPx(q);
        if (i > 0) pts.push(`${x.toFixed(1)},${pts[pts.length - 1].split(",")[1]}`);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      content = `<polyline fill="none" stroke="${C.amber}" stroke-width="2.2" points="${pts.join(" ")}"/>`;
    } else if (mode === "discrete_stem") {
      for (let n = 0; n <= nMax; n++) {
        const u = n / nMax;
        const val = amp * Math.sin(2 * Math.PI * cycles * u);
        const x = pad.l + u * pw;
        const y = yPx(val);
        content += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="1.8"/>`;
        content += `<circle cx="${x}" cy="${y}" r="3.4" fill="${C.white}" stroke="${C.blue}" stroke-width="1.8"/>`;
      }
    } else {
      // digital_stem: discrete time + discrete quantized levels shown on dashed grid
      for (let n = 0; n <= nMax; n++) {
        const u = n / nMax;
        const raw = Math.sin(2 * Math.PI * cycles * u);
        const q = (Math.round(raw * 2) / 2) * amp; // snapped strictly to [-amp, -0.5amp, 0, 0.5amp, amp]
        const x = pad.l + u * pw;
        const y = yPx(q);
        content += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.amber}" stroke-width="2"/>`;
        content += `<circle cx="${x}" cy="${y}" r="3.8" fill="${C.amber}" stroke="${C.white}" stroke-width="1"/>`;
      }
    }

    const title = spec.title || "Biểu diễn tín hiệu";
    const xLbl = spec.xLabel || (isDiscreteX ? "Chỉ số mẫu (n)" : "Thời gian t (ms)");
    const yLbl = spec.yLabel || "Biên độ";
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${content}
      <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">${yLbl}</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">${xLbl}</text>
    </svg>`;
  }

  function renderSpecSampledSine(spec) {
    const W = 560, H = 235;
    const pad = { l: 50, r: 18, t: 28, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const amp = spec.amp || 1;
    const nMax = spec.nMax || 24;
    const xStep = spec.xStep || 2;
    const f = spec.f || 0.1;
    const phase = spec.phase || 0;
    const wave = spec.wave || "sin";

    const evalWave = (freq, nVal) => {
      const arg = 2 * Math.PI * freq * nVal + phase;
      return amp * (wave === "cos" ? Math.cos(arg) : Math.sin(arg));
    };

    const xPx = (n) => pad.l + (n / nMax) * pw;
    const yPx = (v) => pad.t + ((amp * 1.15 - v) / (2.3 * amp)) * ph;
    const y0 = yPx(0);

    let grid = "";
    [-amp, -amp / 2, 0, amp / 2, amp].forEach((v) => {
      const y = yPx(v);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
      const lbl = Number.isInteger(v) ? String(v) : v.toFixed(1);
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
    });

    for (let n = 0; n <= nMax; n += xStep) {
      const x = xPx(n);
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${C.grid}" stroke-width="0.8"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${n}</text>`;
    }

    let overlay = "";
    if (spec.overlayF) {
      const ptsLow = [];
      const ptsHigh = [];
      for (let i = 0; i <= 320; i++) {
        const u = (i / 320) * nMax;
        ptsLow.push(`${xPx(u).toFixed(1)},${yPx(evalWave(f, u)).toFixed(1)}`);
        ptsHigh.push(`${xPx(u).toFixed(1)},${yPx(evalWave(spec.overlayF, u)).toFixed(1)}`);
      }
      overlay += `<polyline fill="none" stroke="${C.grid}" stroke-width="1.4" points="${ptsLow.join(" ")}"/>`;
      overlay += `<polyline fill="none" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="5,3" points="${ptsHigh.join(" ")}"/>`;
    }

    let stems = "";
    for (let n = 0; n <= nMax; n++) {
      const val = evalWave(f, n);
      const x = xPx(n);
      const y = yPx(val);
      stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="1.7"/>`;
      stems += `<circle cx="${x}" cy="${y}" r="3.2" fill="${C.white}" stroke="${C.blue}" stroke-width="1.7"/>`;
    }

    const title = spec.title || "Tín hiệu hình sin sau lấy mẫu";
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${overlay}
      ${stems}
      <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">Biên độ</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">Mẫu (n)</text>
    </svg>`;
  }

  function renderSpecSingleStem(valsMap, opts) {
    const W = 540, H = opts.height || 205;
    const pad = { l: 48, r: 20, t: 28, b: 34 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const nMin = opts.nMin ?? -4;
    const nMax = opts.nMax ?? 4;
    const yMin = opts.yMin ?? 0;
    const yMax = opts.yMax ?? 4;
    const yStep = opts.yStep || 1;
    const color = opts.color || C.blue;

    const xPx = (n) => pad.l + ((n - nMin) / (nMax - nMin)) * pw;
    const yPx = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * ph;
    const y0 = yPx(0);

    let grid = "";
    for (let v = yMin; v <= yMax + 1e-9; v += yStep) {
      const vr = Math.round(v * 100) / 100;
      const y = yPx(vr);
      const isZero = Math.abs(vr) < 1e-9;
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${isZero ? C.axis : C.grid}" stroke-width="${isZero ? 1.25 : 0.8}"/>`;
      grid += `<text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${vr}</text>`;
    }
    for (let n = nMin; n <= nMax; n++) {
      const x = xPx(n);
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${n === 0 ? C.axis : C.grid}" stroke-width="${n === 0 ? 1 : 0.8}" stroke-dasharray="${n === 0 ? "3,3" : "none"}"/>`;
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="11" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${n}</text>`;
    }

    let stems = "";
    for (let n = nMin; n <= nMax; n++) {
      const v = valsMap[n] !== undefined ? valsMap[n] : (valsMap[String(n)] !== undefined ? valsMap[String(n)] : 0);
      const x = xPx(n);
      const y1 = yPx(v);
      if (Math.abs(v) > 1e-9) {
        stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${color}" stroke-width="2.2"/>`;
        stems += `<circle cx="${x}" cy="${y1}" r="4.1" fill="${C.white}" stroke="${color}" stroke-width="2.2"/>`;
        if (opts.showValues) {
          const dy = v >= 0 ? -8 : 15;
          stems += `<text x="${x}" y="${y1 + dy}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${C.ink}" font-family="IBM Plex Mono, monospace">${v}</text>`;
        }
      } else {
        stems += `<circle cx="${x}" cy="${y0}" r="2.5" fill="${C.white}" stroke="${C.axis}" stroke-width="1.3"/>`;
      }
    }

    const title = opts.title || "Tín hiệu rời rạc";
    const yLbl = opts.yLabel || "x(n)";
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${stems}
      <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">${yLbl}</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">n</text>
    </svg>`;
  }

  function renderSpecStemPair(spec) {
    const s1 = renderSpecSingleStem(spec.xMap || {}, {
      nMin: spec.nMin, nMax: spec.nMax, yMin: spec.yMin, yMax: spec.yMax, yStep: spec.yStep,
      color: C.blue, title: spec.xTitle || "Tín hiệu x(n)", yLabel: spec.xLabelY || "x(n)",
      showValues: spec.showValues, height: 190
    });
    const s2 = renderSpecSingleStem(spec.yMap || {}, {
      nMin: spec.nMin, nMax: spec.nMax, yMin: spec.yMin, yMax: spec.yMax, yStep: spec.yStep,
      color: C.amber, title: spec.yTitle || "Tín hiệu y(n)", yLabel: spec.yLabelY || "y(n)",
      showValues: spec.showValues, height: 190
    });
    return `<div class="diagram-stack">${s1}${s2}</div>`;
  }

  function renderSpecBlockInterconnect(spec) {
    const W = 540, H = 185;
    const lbl = spec.labels || ["h₁(n)", "h₂(n)", "h₃(n)", "h₄(n)"];
    const layout = spec.layout || "parallel_2";
    let body = "";

    if (layout === "parallel_2" || layout === "parallel_2_sub") {
      const isSub = layout === "parallel_2_sub";
      body = `
        <text x="38" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="72" y1="90" x2="140" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="140" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="140,90 140,45 215,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="140,90 140,135 215,135" marker-end="url(#arr-b)"/>
        ${blockBox(255, 45, lbl[0])}
        ${blockBox(255, 135, lbl[1])}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="289,45 385,45 385,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="289,135 385,135 385,105" marker-end="url(#arr-b)"/>
        ${sumCircle(385, 90)}
        <text x="396" y="69" font-size="13" font-weight="700" fill="${C.ink}">+</text>
        <text x="396" y="121" font-size="14" font-weight="700" fill="${isSub ? C.amber : C.ink}">${isSub ? "−" : "+"}</text>
        <line x1="398" y1="90" x2="475" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="484" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else if (layout === "series_then_parallel") {
      body = `
        <text x="20" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="52" y1="90" x2="96" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(134, 90, lbl[0])}
        <line x1="168" y1="90" x2="220" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="220" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="220,90 220,45 272,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="220,90 220,135 272,135" marker-end="url(#arr-b)"/>
        ${blockBox(310, 45, lbl[1])}
        ${blockBox(310, 135, lbl[2])}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="344,45 415,45 415,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="344,135 415,135 415,105" marker-end="url(#arr-b)"/>
        ${sumCircle(415, 90)}
        <line x1="428" y1="90" x2="486" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="494" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else if (layout === "parallel_then_series") {
      body = `
        <text x="20" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="52" y1="90" x2="105" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="105" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="105,90 105,45 155,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="105,90 105,135 155,135" marker-end="url(#arr-b)"/>
        ${blockBox(193, 45, lbl[0])}
        ${blockBox(193, 135, lbl[1])}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="227,45 295,45 295,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="227,135 295,135 295,105" marker-end="url(#arr-b)"/>
        ${sumCircle(295, 90)}
        <line x1="308" y1="90" x2="348" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(386, 90, lbl[2])}
        <line x1="420" y1="90" x2="482" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="490" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else {
      // four_block_mix: [(h1 -> h2) || h3] -> h4
      body = `
        <text x="16" y="94" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="46" y1="90" x2="80" y2="90" stroke="${C.ink}" stroke-width="1.6"/>
        <circle cx="80" cy="90" r="2.8" fill="${C.ink}"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="80,90 80,45 124,45" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="80,90 80,135 176,135" marker-end="url(#arr-b)"/>
        ${blockBox(162, 45, lbl[0], 62, 32)}
        <line x1="193" y1="45" x2="225" y2="45" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(262, 45, lbl[1], 62, 32)}
        ${blockBox(212, 135, lbl[2], 64, 32)}
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="293,45 345,45 345,75" marker-end="url(#arr-b)"/>
        <polyline fill="none" stroke="${C.ink}" stroke-width="1.6" points="244,135 345,135 345,105" marker-end="url(#arr-b)"/>
        ${sumCircle(345, 90)}
        <line x1="358" y1="90" x2="394" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${blockBox(430, 90, lbl[3], 62, 32)}
        <line x1="461" y1="90" x2="496" y2="90" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="503" y="94" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Sơ đồ khối hệ thống TTBB">${svgArrowDefs()}${body}</svg>`;
  }

  function renderSpecDelayDiagram(spec) {
    const b = spec.b || [1];
    const fb = spec.fb || [];
    const layout = spec.layout || "fir";
    const W = 560;
    const rowY = [42, 118, 194, 266];

    if (layout === "iir_df2") {
      const depth = Math.max(b.length - 1, fb.length);
      const H = Math.max(175, 76 + depth * 76);
      const cx = 280;
      let body = `
        <text x="20" y="${rowY[0] + 4}" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
        <line x1="52" y1="${rowY[0]}" x2="175" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(190, rowY[0])}
        <line x1="203" y1="${rowY[0]}" x2="${cx}" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6"/>
        <text x="242" y="${rowY[0] - 10}" text-anchor="middle" font-size="11.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">w(n)</text>
        <line x1="${cx}" y1="${rowY[0]}" x2="364" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6"/>
        ${gainTriangleRight(376, rowY[0], String(b[0]))}
        <line x1="388" y1="${rowY[0]}" x2="418" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(433, rowY[0])}
        <line x1="446" y1="${rowY[0]}" x2="506" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="514" y="${rowY[0] + 4}" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>
        <circle cx="${cx}" cy="${rowY[0]}" r="2.8" fill="${C.ink}"/>
      `;

      for (let k = 1; k <= depth; k++) {
        const yPrev = rowY[k - 1];
        const yCur = rowY[k];
        const yMid = (yPrev + yCur) / 2;
        body += `
          <line x1="${cx}" y1="${yPrev}" x2="${cx}" y2="${yMid - 14}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          ${delayBox(cx, yMid)}
          <line x1="${cx}" y1="${yMid + 14}" x2="${cx}" y2="${yCur}" stroke="${C.ink}" stroke-width="1.6"/>
          <circle cx="${cx}" cy="${yCur}" r="2.8" fill="${C.ink}"/>
        `;
        const fbVal = fb[k - 1];
        if (fbVal !== undefined && fbVal !== 0) {
          body += `
            <line x1="${cx}" y1="${yCur}" x2="246" y2="${yCur}" stroke="${C.amber}" stroke-width="1.6"/>
            ${gainTriangleLeft(234, yCur, String(fbVal))}
          `;
          if (k === 1) {
            body += `<polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="222,${yCur} 190,${yCur} 190,${rowY[0] + 15}" marker-end="url(#arr-b)"/>`;
          } else {
            body += `${sumCircle(190, rowY[k - 1])}`;
            body += `<line x1="190" y1="${rowY[k - 1] - 13}" x2="190" y2="${rowY[k - 2] + 15}" stroke="${C.amber}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
            body += `<polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="222,${yCur} 190,${yCur} 190,${rowY[k - 1] + 15}" marker-end="url(#arr-b)"/>`;
          }
        }
        const bVal = b[k];
        if (bVal !== undefined && bVal !== 0) {
          body += `
            <line x1="${cx}" y1="${yCur}" x2="364" y2="${yCur}" stroke="${C.blue}" stroke-width="1.6"/>
            ${gainTriangleRight(376, yCur, String(bVal))}
          `;
          if (k === 1) {
            body += `<polyline fill="none" stroke="${C.blue}" stroke-width="1.6" points="388,${yCur} 433,${yCur} 433,${rowY[0] + 15}" marker-end="url(#arr-b)"/>`;
          } else {
            body += `${sumCircle(433, rowY[k - 1])}`;
            body += `<line x1="433" y1="${rowY[k - 1] - 13}" x2="433" y2="${rowY[k - 2] + 15}" stroke="${C.blue}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
            body += `<polyline fill="none" stroke="${C.blue}" stroke-width="1.6" points="388,${yCur} 433,${yCur} 433,${rowY[k - 1] + 15}" marker-end="url(#arr-b)"/>`;
          }
        }
      }
      return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Sơ đồ khối Dạng trực tiếp II">${svgArrowDefs()}${body}</svg>`;
    }

    // FIR or IIR Direct Form I
    const maxDelay = Math.max(b.length - 1, fb.length);
    const H = Math.max(165, 76 + maxDelay * 76);
    const xDelayX = 96;
    const fSumX = 278;

    let body = `
      <text x="16" y="${rowY[0] + 4}" font-size="13" font-weight="600" fill="${C.ink}">x(n)</text>
      <line x1="48" y1="${rowY[0]}" x2="156" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6"/>
      ${gainTriangleRight(168, rowY[0], String(b[0]))}
      <line x1="180" y1="${rowY[0]}" x2="${fSumX - 15}" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
      ${sumCircle(fSumX, rowY[0])}
    `;

    // Forward x delay chain
    const xMaxIdx = b.length - 1;
    let activeForwardRows = [];
    for (let k = 1; k <= xMaxIdx; k++) {
      const yPrev = rowY[k - 1];
      const yCur = rowY[k];
      const yMid = (yPrev + yCur) / 2;
      body += `
        <circle cx="${xDelayX}" cy="${yPrev}" r="2.6" fill="${C.ink}"/>
        <line x1="${xDelayX}" y1="${yPrev}" x2="${xDelayX}" y2="${yMid - 14}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${delayBox(xDelayX, yMid)}
        <line x1="${xDelayX}" y1="${yMid + 14}" x2="${xDelayX}" y2="${yCur}" stroke="${C.ink}" stroke-width="1.6"/>
      `;
      if (b[k] !== 0) {
        activeForwardRows.push(k);
        body += `
          <line x1="${xDelayX}" y1="${yCur}" x2="156" y2="${yCur}" stroke="${C.blue}" stroke-width="1.6"/>
          ${gainTriangleRight(168, yCur, String(b[k]))}
        `;
      }
    }
    for (let idx = 0; idx < activeForwardRows.length; idx++) {
      const k = activeForwardRows[idx];
      const yCur = rowY[k];
      if (idx === activeForwardRows.length - 1) {
        const yTarget = idx === 0 ? rowY[0] : rowY[activeForwardRows[idx - 1]];
        body += `<polyline fill="none" stroke="${C.blue}" stroke-width="1.6" points="180,${yCur} ${fSumX},${yCur} ${fSumX},${yTarget + 15}" marker-end="url(#arr-b)"/>`;
      } else {
        const yTarget = idx === 0 ? rowY[0] : rowY[activeForwardRows[idx - 1]];
        body += `${sumCircle(fSumX, yCur)}`;
        body += `<line x1="180" y1="${yCur}" x2="${fSumX - 15}" y2="${yCur}" stroke="${C.blue}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
        body += `<line x1="${fSumX}" y1="${yCur - 13}" x2="${fSumX}" y2="${yTarget + 15}" stroke="${C.blue}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
      }
    }

    if (layout === "fir" || fb.length === 0) {
      body += `
        <line x1="${fSumX + 13}" y1="${rowY[0]}" x2="485" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="493" y="${rowY[0] + 4}" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>`;
    } else {
      const fbSumX = 368;
      const yTapX = 468;
      body += `
        <line x1="${fSumX + 13}" y1="${rowY[0]}" x2="${fbSumX - 15}" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        ${sumCircle(fbSumX, rowY[0])}
        <line x1="${fbSumX + 13}" y1="${rowY[0]}" x2="508" y2="${rowY[0]}" stroke="${C.ink}" stroke-width="1.6" marker-end="url(#arr-b)"/>
        <text x="515" y="${rowY[0] + 4}" font-size="13" font-weight="600" fill="${C.ink}">y(n)</text>
      `;
      let activeFbRows = [];
      for (let k = 1; k <= fb.length; k++) {
        const yPrev = rowY[k - 1];
        const yCur = rowY[k];
        const yMid = (yPrev + yCur) / 2;
        body += `
          <circle cx="${yTapX}" cy="${yPrev}" r="2.6" fill="${C.ink}"/>
          <line x1="${yTapX}" y1="${yPrev}" x2="${yTapX}" y2="${yMid - 14}" stroke="${C.amber}" stroke-width="1.6" marker-end="url(#arr-b)"/>
          ${delayBox(yTapX, yMid)}
          <line x1="${yTapX}" y1="${yMid + 14}" x2="${yTapX}" y2="${yCur}" stroke="${C.amber}" stroke-width="1.6"/>
        `;
        if (fb[k - 1] !== 0) {
          activeFbRows.push(k);
          body += `
            <line x1="${yTapX}" y1="${yCur}" x2="424" y2="${yCur}" stroke="${C.amber}" stroke-width="1.6"/>
            ${gainTriangleLeft(412, yCur, String(fb[k - 1]))}
          `;
        }
      }
      for (let idx = 0; idx < activeFbRows.length; idx++) {
        const k = activeFbRows[idx];
        const yCur = rowY[k];
        const yTarget = idx === 0 ? rowY[0] : rowY[activeFbRows[idx - 1]];
        if (idx === activeFbRows.length - 1) {
          body += `<polyline fill="none" stroke="${C.amber}" stroke-width="1.6" points="400,${yCur} ${fbSumX},${yCur} ${fbSumX},${yTarget + 15}" marker-end="url(#arr-b)"/>`;
        } else {
          body += `${sumCircle(fbSumX, yCur)}`;
          body += `<line x1="400" y1="${yCur}" x2="${fbSumX + 15}" y2="${yCur}" stroke="${C.amber}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
          body += `<line x1="${fbSumX}" y1="${yCur - 13}" x2="${fbSumX}" y2="${yTarget + 15}" stroke="${C.amber}" stroke-width="1.6" marker-end="url(#arr-b)"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="Sơ đồ khối phần tử trễ D">${svgArrowDefs()}${body}</svg>`;
  }

  function renderSpecContSpectrum(spec) {
    const W = 550, H = 220;
    const pad = { l: 50, r: 20, t: 28, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const fMax = spec.fMax || 30;
    const fZero = spec.fZero || 20;
    const amp0 = spec.amp0 || 1;
    const xPx = (F) => pad.l + ((F + fMax) / (2 * fMax)) * pw;
    const yPx = (v) => pad.t + ((amp0 * 1.15 - v) / (amp0 * 1.15)) * ph;
    const y0 = yPx(0);

    const sincVal = (F) => {
      if (Math.abs(F) < 1e-6) return amp0;
      const arg = Math.PI * (F / fZero);
      return amp0 * Math.abs(Math.sin(arg) / arg);
    };

    let grid = "";
    [0, amp0 / 2, amp0].forEach((v) => {
      const y = yPx(v);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
      const lbl = Number.isInteger(v) ? String(v) : v.toFixed(2);
      grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
    });

    const fStep = spec.fStep || fZero / 2;
    for (let F = -fMax; F <= fMax + 1e-6; F += fStep) {
      const x = xPx(F);
      const isZero = Math.abs(F) < 1e-6;
      grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${isZero ? C.axis : C.grid}" stroke-width="${isZero ? 1 : 0.8}"/>`;
      const lbl = Number.isInteger(F) ? String(F) : F.toFixed(1);
      grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
    }

    const pts = [];
    for (let i = 0; i <= 260; i++) {
      const F = -fMax + (2 * fMax * i) / 260;
      pts.push(`${xPx(F).toFixed(1)},${yPx(sincVal(F)).toFixed(1)}`);
    }

    let content = "";
    if (spec.layout === "line_spectrum") {
      const f0 = spec.f0 || 4;
      content += `<polyline fill="none" stroke="${C.amber}" stroke-width="1.3" stroke-dasharray="4,3" points="${pts.join(" ")}"/>`;
      for (let k = -Math.floor(fMax / f0); k <= Math.floor(fMax / f0); k++) {
        const F = k * f0;
        const v = sincVal(F);
        const x = xPx(F);
        const y = yPx(v);
        if (v > 0.005) {
          content += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="2"/>`;
          content += `<circle cx="${x}" cy="${y}" r="2.8" fill="${C.blue}"/>`;
        }
      }
      content += `<text x="${xPx(f0)}" y="${yPx(sincVal(f0)) - 7}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${C.ink}" font-family="IBM Plex Mono, monospace">F₀=${f0}</text>`;
    } else {
      content += `<polyline fill="none" stroke="${C.blue}" stroke-width="2.2" points="${pts.join(" ")}"/>`;
    }

    content += `<circle cx="${xPx(fZero)}" cy="${y0}" r="4" fill="${C.red}"/>`;
    content += `<circle cx="${xPx(-fZero)}" cy="${y0}" r="4" fill="${C.red}"/>`;
    content += `<text x="${xPx(fZero)}" y="${y0 - 8}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${C.red}" font-family="IBM Plex Mono, monospace">1/τ=${fZero}Hz</text>`;

    const title = spec.title || "Phổ biên độ tín hiệu liên tục";
    return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
      <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
      ${grid}
      ${content}
      <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
      <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">Biên độ phổ</text>
      <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">Tần số F (Hz)</text>
    </svg>`;
  }

  function evalFreqH(b, a, w) {
    let nr = 0, ni = 0;
    for (let m = 0; m < b.length; m++) {
      nr += b[m] * Math.cos(w * m);
      ni -= b[m] * Math.sin(w * m);
    }
    let dr = 0, di = 0;
    for (let k = 0; k < a.length; k++) {
      dr += a[k] * Math.cos(w * k);
      di -= a[k] * Math.sin(w * k);
    }
    const den = dr * dr + di * di;
    const hr = (nr * dr + ni * di) / den;
    const hi = (ni * dr - nr * di) / den;
    return {
      mag: Math.hypot(hr, hi),
      phase: Math.atan2(hi, hr)
    };
  }

  function renderSpecFreqResponse(spec) {
    const layout = spec.layout || "mag_only";
    if (layout === "dft_stem") {
      const vals = spec.values || [3, 1, 1, 1];
      const N = vals.length;
      const W = 540, H = 205;
      const pad = { l: 48, r: 24, t: 28, b: 36 };
      const pw = W - pad.l - pad.r;
      const ph = H - pad.t - pad.b;
      const yMax = spec.yMax || Math.max(...vals) * 1.2;
      const xPx = (k) => pad.l + ((k + 0.5) / N) * pw;
      const yPx = (v) => pad.t + ((yMax - v) / yMax) * ph;
      const y0 = yPx(0);

      let grid = "";
      const yTicks = spec.yTicks || [0, Math.round(yMax / 2), Math.floor(yMax)];
      yTicks.forEach((v) => {
        const y = yPx(v);
        grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
        grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
      });
      let stems = "";
      vals.forEach((v, k) => {
        const x = xPx(k);
        const y = yPx(v);
        grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="11" fill="${C.muted}" font-family="IBM Plex Mono, monospace">k=${k}</text>`;
        stems += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${C.blue}" stroke-width="2.6"/>`;
        stems += `<circle cx="${x}" cy="${y}" r="4.3" fill="${C.white}" stroke="${C.blue}" stroke-width="2.2"/>`;
        stems += `<text x="${x}" y="${y - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="${C.ink}" font-family="IBM Plex Mono, monospace">${v}</text>`;
      });
      const title = spec.title || `Phổ biên độ DFT (N = ${N})`;
      return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
        <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
        ${grid}${stems}
        <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
        <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">|X(k)|</text>
        <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">Chỉ số tần số rời rạc k</text>
      </svg>`;
    }

    if (layout === "rect_mag") {
      const W = 540, H = 205;
      const pad = { l: 48, r: 20, t: 28, b: 36 };
      const pw = W - pad.l - pad.r;
      const ph = H - pad.t - pad.b;
      const A = spec.amp || 3;
      const wc = spec.wc || Math.PI / 3;
      const yMax = A * 1.25;
      const xPx = (w) => pad.l + ((w + Math.PI) / (2 * Math.PI)) * pw;
      const yPx = (v) => pad.t + ((yMax - v) / yMax) * ph;
      const y0 = yPx(0);

      let grid = "";
      [0, A].forEach((v) => {
        const y = yPx(v);
        grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${v === 0 ? C.axis : C.grid}" stroke-width="${v === 0 ? 1.2 : 0.8}"/>`;
        grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${v}</text>`;
      });
      const wcLabel = spec.wcLabel || "π/3";
      [[-Math.PI, "-π"], [-wc, `-${wcLabel}`], [0, "0"], [wc, wcLabel], [Math.PI, "π"]].forEach(([w, lbl]) => {
        const x = xPx(w);
        grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${w === 0 ? C.axis : C.grid}" stroke-width="${w === 0 ? 1 : 0.8}"/>`;
        grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
      });
      const xL = xPx(-wc), xR = xPx(wc), yTop = yPx(A);
      const poly = `${xPx(-Math.PI)},${y0} ${xL},${y0} ${xL},${yTop} ${xR},${yTop} ${xR},${y0} ${xPx(Math.PI)},${y0}`;
      const title = spec.title || "Phổ biên độ DTFT |X(e^(jω))| trên [-π, π]";
      return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
        <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
        ${grid}
        <polygon points="${xL},${y0} ${xL},${yTop} ${xR},${yTop} ${xR},${y0}" fill="${C.blueFill}" opacity="0.8"/>
        <polyline fill="none" stroke="${C.blue}" stroke-width="2.4" points="${poly}"/>
        <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
        <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">|X(ω)|</text>
        <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">Tần số góc ω (rad/mẫu)</text>
      </svg>`;
    }

    // mag_only or mag_and_phase from b, a
    const b = spec.b || [1];
    const a = spec.a || [1];
    const samples = [];
    let maxMag = 0.5;
    for (let i = 0; i <= 300; i++) {
      const w = -Math.PI + (2 * Math.PI * i) / 300;
      const val = evalFreqH(b, a, w);
      samples.push({ w, ...val });
      if (val.mag > maxMag) maxMag = val.mag;
    }
    const yMaxMag = spec.yMax || Math.ceil(maxMag * 1.12 * 2) / 2;

    function buildCurveSVG(kind) {
      const W = 540, H = layout === "mag_and_phase" ? 185 : 215;
      const pad = { l: 48, r: 20, t: 26, b: 34 };
      const pw = W - pad.l - pad.r;
      const ph = H - pad.t - pad.b;
      const xPx = (w) => pad.l + ((w + Math.PI) / (2 * Math.PI)) * pw;
      const yMin = kind === "phase" ? -Math.PI * 1.08 : 0;
      const yMax = kind === "phase" ? Math.PI * 1.08 : yMaxMag;
      const yPx = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * ph;

      let grid = "";
      const yTicks = kind === "phase"
        ? [[-Math.PI, "-π"], [-Math.PI / 2, "-π/2"], [0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"]]
        : [[0, "0"], [yMaxMag / 2, (yMaxMag / 2).toFixed(1).replace(/\.0$/, "")], [yMaxMag, yMaxMag.toFixed(1).replace(/\.0$/, "")]];

      yTicks.forEach(([v, lbl]) => {
        const y = yPx(v);
        grid += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="${Math.abs(v) < 1e-6 ? C.axis : C.grid}" stroke-width="${Math.abs(v) < 1e-6 ? 1.2 : 0.8}"/>`;
        grid += `<text x="${pad.l - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
      });

      [[-Math.PI, "-π"], [-Math.PI / 2, "-π/2"], [0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"]].forEach(([w, lbl]) => {
        const x = xPx(w);
        grid += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="${w === 0 ? C.axis : C.grid}" stroke-width="${w === 0 ? 1 : 0.8}"/>`;
        grid += `<text x="${x}" y="${pad.t + ph + 15}" text-anchor="middle" font-size="10.5" fill="${C.muted}" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
      });

      let pathD = "";
      for (let i = 0; i < samples.length; i++) {
        const cur = samples[i];
        const v = kind === "phase" ? cur.phase : cur.mag;
        const x = xPx(cur.w).toFixed(1);
        const y = yPx(v).toFixed(1);
        const jump = kind === "phase" && i > 0 && Math.abs(cur.phase - samples[i - 1].phase) > Math.PI * 1.1;
        pathD += (i === 0 || jump ? `M${x},${y} ` : `L${x},${y} `);
      }

      const strokeCol = kind === "phase" ? C.amber : C.blue;
      let marksHtml = "";
      (spec.marks || []).forEach((wMark) => {
        const ev = evalFreqH(b, a, wMark);
        const v = kind === "phase" ? ev.phase : ev.mag;
        const mx = xPx(wMark);
        const my = yPx(v);
        marksHtml += `<circle cx="${mx}" cy="${my}" r="4.2" fill="${C.red}" stroke="${C.white}" stroke-width="1.2"/>`;
      });

      const title = kind === "phase"
        ? (spec.phaseTitle || "Đáp ứng pha θ(ω) (rad)")
        : (spec.title || "Đáp ứng biên độ |H(e^(jω))| trên [-π, π]");
      return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg" role="img" aria-label="${title}">
        <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.grid}"/>
        ${grid}
        <path fill="none" stroke="${strokeCol}" stroke-width="2.2" d="${pathD}"/>
        ${marksHtml}
        <text x="${pad.l}" y="17" font-size="12" font-weight="600" fill="${C.ink}">${title}</text>
        <text x="14" y="${pad.t + ph / 2}" text-anchor="middle" font-size="11" fill="${C.ink}" transform="rotate(-90 14 ${pad.t + ph / 2})">${kind === "phase" ? "θ(ω)" : "|H(ω)|"}</text>
        <text x="${pad.l + pw / 2}" y="${H - 5}" text-anchor="middle" font-size="11" fill="${C.muted}">ω (rad/mẫu)</text>
      </svg>`;
    }

    if (layout === "mag_and_phase") {
      return `<div class="diagram-stack">${buildCurveSVG("mag")}${buildCurveSVG("phase")}</div>`;
    }
    return buildCurveSVG("mag");
  }

  function renderDiagramSpec(spec) {
    if (!spec || !spec.type) return "";
    switch (spec.type) {
      case "signal_wave":
        return renderSpecSignalWave(spec);
      case "sampled_sine":
        return renderSpecSampledSine(spec);
      case "stem_single":
        return renderSpecSingleStem(spec.map || {}, spec);
      case "stem_pair":
        return renderSpecStemPair(spec);
      case "block_interconnect":
        return renderSpecBlockInterconnect(spec);
      case "delay_diagram":
        return renderSpecDelayDiagram(spec);
      case "cont_spectrum":
        return renderSpecContSpectrum(spec);
      case "freq_response":
        return renderSpecFreqResponse(spec);
      default:
        return "";
    }
  }

  const DIAGRAMS = {
    stem_shift_left: () => renderStemPairSVG({
      xMap: { "-1": 1, 0: 1, 1: 1, 2: 2, 3: 3 },
      yMap: { "-2": 1, "-1": 1, 0: 1, 1: 2, 2: 3 },
      xTitle: "Tín hiệu vào x(n)",
      yTitle: "Tín hiệu ra y(n)"
    }),
    stem_flip_1_minus_n: () => renderStemPairSVG({
      xMap: { "-1": 1, 0: 1, 1: 1, 2: 2, 3: 3 },
      yMap: { "-2": 3, "-1": 2, 0: 1, 1: 1, 2: 1 },
      xTitle: "Tín hiệu vào x(n)",
      yTitle: "Tín hiệu ra y(n)"
    }),
    stem_flip_2_minus_n: () => renderStemPairSVG({
      xMap: { 0: 1, 1: 2, 2: 3, 3: 1 },
      yMap: { "-1": 1, 0: 3, 1: 2, 2: 1 },
      xTitle: "Tín hiệu vào x(n)",
      yTitle: "Tín hiệu ra y(n)"
    }),
    stem_downsample_2n_minus_1: () => renderStemPairSVG({
      xMap: { "-1": 2, 0: 1, 1: 3, 2: 4, 3: 1, 4: 2 },
      yMap: { 0: 2, 1: 3, 2: 1 },
      xTitle: "Tín hiệu gốc x(n)",
      yTitle: "Tín hiệu biến đổi y(n)"
    }),
    sine_20_samples: () => renderSampledSineSVG({
      periodSamples: 20, nMax: 50, amp: 100, xStep: 5,
      title: "Tín hiệu sin lấy mẫu với Fs = 1 kHz (n = 0..50)"
    }),
    sine_12_samples: () => renderSampledSineSVG({
      periodSamples: 12, nMax: 36, amp: 100, xStep: 3,
      title: "Tín hiệu sin lấy mẫu với Fs = 600 Hz (n = 0..36)"
    }),
    continuous_wave: () => renderSignalWaveSVG("continuous_wave"),
    quantized_wave: () => renderSignalWaveSVG("quantized_wave"),
    ma02_c14: () => renderBlockInterconnectSVG("ma02_c14"),
    ma02_c15: () => renderBlockInterconnectSVG("ma02_c15"),
    ck20211_c1: () => renderBlockInterconnectSVG("ck20211_c1"),
    fir_325: () => renderDelayDiagramSVG("fir_325"),
    iir_325_fb4: () => renderDelayDiagramSVG("iir_325_fb4"),
    df2_canonical: () => renderDelayDiagramSVG("df2_canonical"),
    notch_pi_3: () => renderMagResponseSVG("notch_pi_3"),
    notch_pi_2: () => renderMagResponseSVG("notch_pi_2")
  };

  global.DSP_DIAGRAMS = DIAGRAMS;
  global.renderDiagramSpec = renderDiagramSpec;
})(window);
