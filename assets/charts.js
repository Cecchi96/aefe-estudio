/* =========================================================
   AEFE · Gráficos SVG
   Sin librerías. Todos los gráficos usan los tokens de styles.css.
   ========================================================= */

window.AEFE_CHARTS = (() => {
  const esc = (value) => String(value);

  function frame(w, h, label, desc, inner) {
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
      <title>${esc(label)}</title>
      <desc>${esc(desc)}</desc>
      ${inner}
    </svg>`;
  }

  function gridLines(x1, x2, yTop, yBottom, values, scale, suffix = "%") {
    return values.map((value) => {
      const y = yBottom - (value / scale) * (yBottom - yTop);
      return `<line class="chart-grid" x1="${x1}" x2="${x2}" y1="${y}" y2="${y}"></line>
        <text class="chart-label chart-label--right" x="${x1 - 10}" y="${y + 4}">${value}${suffix}</text>`;
    }).join("");
  }

  /* 1. Composición de la RAT: barra apilada */
  function ratComposition() {
    const x = 70, y = 58, width = 580, height = 46;
    const total = 2.57;
    const parts = [
      { value: 1.72, label: "RAOP", detail: "1,72 pp", cls: "petrol" },
      { value: 0.64, label: "RAOS 1", detail: "0,64 pp", cls: "amber" },
      { value: 0.21, label: "RAOS 2", detail: "0,21 pp", cls: "sage" }
    ];
    let cursor = x;
    const bars = parts.map((part) => {
      const w = (part.value / total) * width;
      const rect = `<rect class="chart-bar chart-bar--${part.cls}" x="${cursor}" y="${y}" width="${w}" height="${height}" rx="2"></rect>`;
      const label = `<text class="chart-value" x="${cursor + w / 2}" y="${y - 12}" text-anchor="middle">${part.detail}</text>`;
      cursor += w;
      return rect + label;
    }).join("");

    const inner = `
      <text class="chart-kicker" x="${x}" y="28">Contribución a la RAT</text>
      <text class="chart-total" x="${x + width}" y="28" text-anchor="end">RAT 2,57%</text>
      ${bars}
      <line class="chart-axis" x1="${x}" x2="${x + width}" y1="${y + height + 10}" y2="${y + height + 10}"></line>
      <text class="chart-label" x="${x}" y="${y + height + 34}">Operación principal</text>
      <text class="chart-label" x="${x + width / 2}" y="${y + height + 34}" text-anchor="middle">Inmobiliaria</text>
      <text class="chart-label" x="${x + width}" y="${y + height + 34}" text-anchor="end">Financiera</text>
      <text class="chart-small" x="${x}" y="${y + height + 56}">81,10% del activo</text>
      <text class="chart-small" x="${x + width / 2}" y="${y + height + 56}" text-anchor="middle">15,34% del activo</text>
      <text class="chart-small" x="${x + width}" y="${y + height + 56}" text-anchor="end">3,56% del activo</text>
    `;

    return frame(720, 170, "Composición de la RAT de RENDA", "La operación principal aporta 1,72 puntos porcentuales, la inmobiliaria 0,64 y la financiera 0,21; en total, 2,57%.", inner);
  }

  /* 2. Puente RAT → RPN */
  function ratToRpnBridge() {
    const left = 70, right = 650, bottom = 246, top = 40;
    const max = 4.2;
    const scale = (value) => bottom - (value / max) * (bottom - top);
    const barW = 86;
    const bars = [
      { x: 150, from: 0, to: 2.57, cls: "petrol", label: "2,57%", sub: "RAT" },
      { x: 310, from: 2.57, to: 3.63, cls: "amber", label: "+1,06 pp", sub: "Efecto deuda" },
      { x: 470, from: 0, to: 3.63, cls: "petrol", label: "3,63%", sub: "RPN" }
    ];
    const grid = gridLines(left, right, top, bottom, [0, 1, 2, 3, 4], max);

    const rects = bars.map((bar) => {
      const y = scale(bar.to);
      const h = scale(bar.from) - y;
      return `<rect class="chart-bar chart-bar--${bar.cls}" x="${bar.x}" y="${y}" width="${barW}" height="${h}" rx="3"></rect>
        <text class="chart-value" x="${bar.x + barW / 2}" y="${y - 12}" text-anchor="middle">${bar.label}</text>
        <text class="chart-small" x="${bar.x + barW / 2}" y="${bottom + 26}" text-anchor="middle">${bar.sub}</text>`;
    }).join("");

    const connectors = `
      <line class="chart-connector" x1="${150 + barW}" x2="310" y1="${scale(2.57)}" y2="${scale(2.57)}"></line>
      <line class="chart-connector" x1="${310 + barW}" x2="470" y1="${scale(3.63)}" y2="${scale(3.63)}"></line>
    `;

    const inner = `
      <text class="chart-kicker" x="${left}" y="24">Puente RAT → RPN</text>
      ${grid}
      ${rects}
      ${connectors}
      <line class="chart-axis" x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}"></line>
    `;

    return frame(720, 300, "Puente entre la RAT y la RPN de RENDA", "La RAT es 2,57%; el efecto del endeudamiento agrega 1,06 puntos porcentuales; la RPN llega a 3,63%.", inner);
  }

  /* 3. Sensibilidad de la RPN al endeudamiento */
  function leverageSensitivity() {
    const left = 70, right = 660, bottom = 250, top = 40;
    const maxY = 6.5, maxX = 2.5;
    const x = (value) => left + (value / maxX) * (right - left);
    const y = (value) => bottom - (value / maxY) * (bottom - top);

    const gridY = [0, 2, 4, 6].map((value) => `<line class="chart-grid" x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}"></line>
      <text class="chart-label chart-label--right" x="${left - 10}" y="${y(value) + 4}">${value}%</text>`).join("");

    const gridX = [0, 0.5, 1, 1.5, 2, 2.5].map((value) => `<line class="chart-grid chart-grid--vertical" x1="${x(value)}" x2="${x(value)}" y1="${top}" y2="${bottom}"></line>
      <text class="chart-label" x="${x(value)}" y="${bottom + 22}" text-anchor="middle">${value.toString().replace(".", ",")}x</text>`).join("");

    const rat = 2.57, cp = 1.26;
    const rpnAt = (ie) => rat + (rat - cp) * ie;
    const line = `<polyline class="chart-line chart-line--petrol" points="${x(0)},${y(rpnAt(0))} ${x(maxX)},${y(rpnAt(maxX))}"></polyline>`;
    const ratLine = `<line class="chart-line chart-line--dashed" x1="${left}" x2="${right}" y1="${y(rat)}" y2="${y(rat)}"></line>
      <text class="chart-small" x="${right}" y="${y(rat) - 8}" text-anchor="end">RAT 2,57%</text>`;
    const point = `<circle class="chart-point" cx="${x(0.8095)}" cy="${y(3.63)}" r="5"></circle>
      <text class="chart-value" x="${x(0.8095) + 12}" y="${y(3.63) - 10}">RENDA · 3,63%</text>`;

    const inner = `
      <text class="chart-kicker" x="${left}" y="24">RPN según el nivel de endeudamiento</text>
      ${gridY}
      ${gridX}
      ${ratLine}
      ${line}
      ${point}
      <line class="chart-axis" x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}"></line>
      <text class="chart-label" x="${right}" y="${bottom + 44}" text-anchor="end">Índice de endeudamiento (IE)</text>
      <text class="chart-label" x="${left}" y="${top - 8}">RPN</text>
    `;

    return frame(720, 310, "Sensibilidad de la RPN al endeudamiento", "Con RAT de 2,57% y costo del pasivo de 1,26%, cada punto de endeudamiento agrega 1,31 puntos porcentuales a la RPN. El punto RENDA está en IE 0,8095 y RPN 3,63%.", inner);
  }

  /* 4. Punto de equilibrio */
  function breakEven() {
    const left = 70, right = 660, bottom = 250, top = 40;
    const maxX = 60, maxY = 140;
    const x = (units) => left + (units / maxX) * (right - left);
    const y = (value) => bottom - (value / maxY) * (bottom - top);

    const gridY = [0, 20, 40, 60, 80, 100, 120, 140].map((value) => `<line class="chart-grid" x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}"></line>
      <text class="chart-label chart-label--right" x="${left - 10}" y="${y(value) + 4}">$${value}</text>`).join("");

    const gridX = [0, 10, 20, 30, 40, 50, 60].map((value) => `<line class="chart-grid chart-grid--vertical" x1="${x(value)}" x2="${x(value)}" y1="${top}" y2="${bottom}"></line>
      <text class="chart-label" x="${x(value)}" y="${bottom + 22}" text-anchor="middle">${value}</text>`).join("");

    const revenue = `<line class="chart-line chart-line--petrol" x1="${x(0)}" y1="${y(0)}" x2="${x(60)}" y2="${y(120)}"></line>`;
    const totalCost = `<line class="chart-line chart-line--brick" x1="${x(0)}" y1="${y(20)}" x2="${x(60)}" y2="${y(80)}"></line>`;
    const fixed = `<line class="chart-line chart-line--dashed" x1="${x(0)}" y1="${y(20)}" x2="${x(60)}" y2="${y(20)}"></line>`;

    const loss = `<polygon class="chart-area chart-area--loss" points="${x(0)},${y(0)} ${x(20)},${y(40)} ${x(0)},${y(20)}"></polygon>`;
    const profit = `<polygon class="chart-area chart-area--profit" points="${x(20)},${y(40)} ${x(60)},${y(120)} ${x(60)},${y(80)}"></polygon>`;
    const point = `<circle class="chart-point" cx="${x(20)}" cy="${y(40)}" r="5"></circle>
      <text class="chart-value" x="${x(20) + 12}" y="${y(40) - 10}">PE · 20 u</text>`;

    const inner = `
      <text class="chart-kicker" x="${left}" y="24">Punto de equilibrio económico</text>
      ${gridY}
      ${gridX}
      ${loss}
      ${profit}
      ${fixed}
      ${revenue}
      ${totalCost}
      ${point}
      <line class="chart-axis" x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}"></line>
      <text class="chart-label" x="${right}" y="${bottom + 44}" text-anchor="end">Unidades vendidas</text>
      <text class="chart-label" x="${left}" y="${top - 8}">$</text>
      <text class="chart-small" x="${x(44)}" y="${y(108)}">Ingresos</text>
      <text class="chart-small" x="${x(44)}" y="${y(70)}">Costos totales</text>
      <text class="chart-small" x="${x(7)}" y="${y(30)}">Costos fijos</text>
    `;

    return frame(720, 310, "Punto de equilibrio", "Con precio de venta 2, costo variable 1 y costos fijos 20, el punto de equilibrio es 20 unidades. A la izquierda hay pérdida; a la derecha, ganancia.", inner);
  }

  function miniRatRpn(rat = 2.57, rpn = 3.63) {
    const max = Math.max(rat, rpn, 5);
    const w = (value) => `${Math.min(100, (value / max) * 100)}%`;
    return `<div class="mini-bars" role="img" aria-label="RAT ${rat}% y RPN ${rpn}%">
      <div class="mini-bars__row"><span>RAT</span><i><b style="width:${w(rat)}"></b></i><em>${rat.toString().replace(".", ",")}%</em></div>
      <div class="mini-bars__row"><span>RPN</span><i><b class="is-amber" style="width:${w(rpn)}"></b></i><em>${rpn.toString().replace(".", ",")}%</em></div>
    </div>`;
  }

  function progressRing(percent, size = 72, stroke = 5) {
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference;
    return `<svg class="progress-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${percent}% de la clase estudiada">
      <circle class="progress-ring__track" cx="${size / 2}" cy="${size / 2}" r="${radius}" stroke-width="${stroke}"></circle>
      <circle class="progress-ring__value" cx="${size / 2}" cy="${size / 2}" r="${radius}" stroke-width="${stroke}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" transform="rotate(-90 ${size / 2} ${size / 2})"></circle>
      <text class="progress-ring__text" x="${size / 2}" y="${size / 2 + 4}" text-anchor="middle">${percent}%</text>
    </svg>`;
  }

  return { ratComposition, ratToRpnBridge, leverageSensitivity, breakEven, miniRatRpn, progressRing };
})();
