// 华数观察 · 轻量 SVG 图表库（无外部依赖）
// 提供折线图、柱状图、环形图三种图型，统一带悬停读数提示层。

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  return node;
}

function ensureTip(container) {
  let tip = container.querySelector('.chart-tip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'chart-tip';
    tip.hidden = true;
    container.appendChild(tip);
  }
  return tip;
}

function bindTip(container, tip, node, html) {
  node.addEventListener('pointermove', (ev) => {
    const box = container.getBoundingClientRect();
    tip.innerHTML = html;
    tip.hidden = false;
    tip.style.left = Math.min(ev.clientX - box.left + 12, box.width - 130) + 'px';
    tip.style.top = Math.max(ev.clientY - box.top - 14, 2) + 'px';
  });
  node.addEventListener('pointerleave', () => { tip.hidden = true; });
}

function fmt(v, digits) {
  return v.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// 折线图：labels 与 values 等长；opts: {unit, digits, color, height}
export function lineChart(container, labels, values, opts = {}) {
  const { unit = '', digits = 0, color = '#b3352c', height = 240 } = opts;
  container.innerHTML = '';
  const tip = ensureTip(container);
  const W = 640, H = height, padL = 52, padR = 14, padT = 16, padB = 30;
  const min = Math.min(...values), max = Math.max(...values);
  const span = (max - min) || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const x = (i) => padL + (i * (W - padL - padR)) / (values.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (H - padT - padB);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  for (let g = 0; g <= 4; g++) {
    const gv = lo + ((hi - lo) * g) / 4, gy = y(gv);
    svg.appendChild(el('line', { x1: padL, y1: gy, x2: W - padR, y2: gy, class: 'grid-line' }));
    const t = el('text', { x: padL - 6, y: gy + 4, class: 'axis-text', 'text-anchor': 'end' });
    t.textContent = fmt(gv, digits);
    svg.appendChild(t);
  }
  const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  svg.appendChild(el('polyline', { points: pts, class: 'line-path', stroke: color }));
  const area = el('polygon', { points: `${padL},${H - padB} ${pts} ${W - padR},${H - padB}`, class: 'line-area', fill: color });
  svg.appendChild(area);
  values.forEach((v, i) => {
    const c = el('circle', { cx: x(i), cy: y(v), r: 9, class: 'hit-dot', fill: 'transparent' });
    const dot = el('circle', { cx: x(i), cy: y(v), r: 3.5, class: 'data-dot', fill: color });
    svg.append(c, dot);
    bindTip(container, tip, c, `<b>${labels[i]}</b><br>${fmt(v, digits)} ${unit}`);
    if (i % 2 === 0 || i === values.length - 1) {
      const t = el('text', { x: x(i), y: H - 8, class: 'axis-text', 'text-anchor': 'middle' });
      t.textContent = labels[i];
      svg.appendChild(t);
    }
  });
  container.appendChild(svg);
}

// 柱状图：opts: {unit, digits, color, height}
export function barChart(container, labels, values, opts = {}) {
  const { unit = '', digits = 0, color = '#20538c', height = 240 } = opts;
  container.innerHTML = '';
  const tip = ensureTip(container);
  const W = 640, H = height, padL = 52, padR = 14, padT = 16, padB = 30;
  const max = Math.max(...values) * 1.12;
  const bw = (W - padL - padR) / values.length;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img' });
  for (let g = 0; g <= 4; g++) {
    const gv = (max * g) / 4, gy = padT + (1 - g / 4) * (H - padT - padB);
    svg.appendChild(el('line', { x1: padL, y1: gy, x2: W - padR, y2: gy, class: 'grid-line' }));
    const t = el('text', { x: padL - 6, y: gy + 4, class: 'axis-text', 'text-anchor': 'end' });
    t.textContent = fmt(gv, digits);
    svg.appendChild(t);
  }
  values.forEach((v, i) => {
    const bh = (v / max) * (H - padT - padB);
    const rect = el('rect', {
      x: padL + i * bw + bw * 0.18, y: H - padB - bh,
      width: bw * 0.64, height: bh, class: 'bar-rect', fill: color, rx: 3,
    });
    svg.appendChild(rect);
    bindTip(container, tip, rect, `<b>${labels[i]}</b><br>${fmt(v, digits)} ${unit}`);
    const t = el('text', { x: padL + i * bw + bw / 2, y: H - 8, class: 'axis-text', 'text-anchor': 'middle' });
    t.textContent = labels[i];
    svg.appendChild(t);
  });
  container.appendChild(svg);
}

// 环形图：items = [{label, value, share}]，opts: {colors, unit}
export function donutChart(container, items, opts = {}) {
  const { colors = ['#b3352c', '#20538c', '#c8862a', '#3e7d4e'], unit = '万人' } = opts;
  container.innerHTML = '';
  const tip = ensureTip(container);
  const size = 260, cx = size / 2, cy = size / 2, rO = 108, rI = 66;
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, class: 'chart donut', role: 'img' });
  let angle = -Math.PI / 2;
  const total = items.reduce((s, d) => s + d.value, 0);
  items.forEach((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    const path = el('path', {
      d: `M ${p(rO, a0)} A ${rO} ${rO} 0 ${large} 1 ${p(rO, a1)} L ${p(rI, a1)} A ${rI} ${rI} 0 ${large} 0 ${p(rI, a0)} Z`,
      class: 'donut-seg', fill: colors[i % colors.length],
    });
    svg.appendChild(path);
    bindTip(container, tip, path, `<b>${d.label}</b><br>${fmt(d.value, 0)} ${unit} · ${d.share}%`);
    angle = a1;
  });
  const center = el('text', { x: cx, y: cy + 5, class: 'donut-center', 'text-anchor': 'middle' });
  center.textContent = fmt(total, 0);
  svg.appendChild(center);
  container.appendChild(svg);
  const legend = document.createElement('ul');
  legend.className = 'donut-legend';
  items.forEach((d, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="swatch" style="background:${colors[i % colors.length]}"></span>${d.label}：${fmt(d.value, 0)} ${unit}（${d.share}%）`;
    legend.appendChild(li);
  });
  container.appendChild(legend);
}
