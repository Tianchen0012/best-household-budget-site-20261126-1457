// Hearth Budget — charts drawn as inline SVG, no library, no network.
// A donut shows where the money went; grouped bars compare income and
// spending month by month. Both take plain arrays and return SVG strings.

// Donut of spending by category. slices: [{label, value, color}].
function donutChart(slices, size) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, hole = r * 0.62;
  let angle = -Math.PI / 2;
  let arcs = "";
  for (const s of slices) {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    if (frac <= 0) continue;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    arcs += '<path d="M ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
      ' L ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' Z" fill="' + s.color + '"><title>' + s.label + ': ' + money(s.value) + '</title></path>';
  }
  const center = '<circle cx="' + cx + '" cy="' + cy + '" r="' + hole.toFixed(1) + '" fill="#fffdf8"/>' +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#22301f">Total spent</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#1f5c46">' + money(total) + '</text>';
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category">' + arcs + center + '</svg>';
}

// Legend rows to sit beside the donut.
function donutLegend(slices) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  return slices.map(s =>
    '<li><span class="dot" style="background:' + s.color + '"></span>' +
    '<span class="leg-name">' + s.label + '</span>' +
    '<span class="leg-val">' + money(s.value) + ' · ' + pct(s.value, total) + '%</span></li>'
  ).join("");
}

// Grouped bars: income (green) next to spending (terracotta) for each month.
// rows: [{label, income, spent}]. Returns an SVG string. Bars are drawn from
// the top of the plot area down so a taller bar always means more money.
function barsChart(rows, width, height) {
  const max = Math.max(...rows.map(r => Math.max(r.income, r.spent)), 1);
  const padL = 8, padB = 24, padT = 12;
  const plotH = height - padB - padT;
  const groupW = (width - padL * 2) / rows.length;
  const barW = Math.min(26, groupW * 0.32);
  let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Income and spending by month">';
  // gridlines at 0, 25, 50, 75, 100 percent of the max
  for (let g = 0; g <= 4; g++) {
    const y = padT + plotH - (plotH * g) / 4;
    out += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (width - padL) + '" y2="' + y.toFixed(1) + '" stroke="#e7dfd0" stroke-width="1"/>';
    out += '<text x="' + (width - padL) + '" y="' + (y - 3).toFixed(1) + '" text-anchor="end" font-size="10" fill="#8a8272">' + moneyShort((max * g) / 4) + '</text>';
  }
  rows.forEach((r, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const hI = (r.income / max) * plotH, hS = (r.spent / max) * plotH;
    out += '<rect x="' + (gx - barW - 3).toFixed(1) + '" y="' + (padT + plotH - hI).toFixed(1) + '" width="' + barW + '" height="' + hI.toFixed(1) + '" rx="3" fill="#2f6f5e"><title>' + r.label + ' income ' + money(r.income) + '</title></rect>';
    out += '<rect x="' + (gx + 3).toFixed(1) + '" y="' + (padT + plotH - hS).toFixed(1) + '" width="' + barW + '" height="' + hS.toFixed(1) + '" rx="3" fill="#d96c4f"><title>' + r.label + ' spent ' + money(r.spent) + '</title></rect>';
    out += '<text x="' + gx.toFixed(1) + '" y="' + (height - 7) + '" text-anchor="middle" font-size="11" fill="#5c5546">' + r.label + '</text>';
  });
  out += '</svg>';
  return out;
}
