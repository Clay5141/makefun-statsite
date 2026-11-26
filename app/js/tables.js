// 华数观察 · 数据表页逻辑：指标切换、可排序表格、同步走势图
import { lineChart } from './charts.js';
import { YEARS, tableSeries } from '../data/indicators.js';

const select = document.getElementById('series-select');
const tbody = document.getElementById('table-body');
const summary = document.getElementById('table-summary');
const valueHead = document.getElementById('value-head');
let currentKey = 'population';
let sortCol = 'year';
let sortAsc = true;

function rowsFor(key) {
  const s = tableSeries[key];
  return YEARS.map((year, i) => ({
    year,
    value: s.values[i],
    change: i === 0 ? null : s.values[i] - s.values[i - 1],
  }));
}

function fmt(v, digits, signed = true) {
  if (v === null) return '—';
  const sign = signed && v > 0 ? '+' : '';
  return sign + v.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function render() {
  const s = tableSeries[currentKey];
  const rows = rowsFor(currentKey);
  rows.sort((a, b) => {
    const av = a[sortCol], bv = b[sortCol];
    if (av === null) return 1;
    if (bv === null) return -1;
    return sortAsc ? av - bv : bv - av;
  });
  valueHead.childNodes[0].textContent = `${s.name}（${s.unit}） `;
  const peak = rowsFor(currentKey).reduce((a, b) => (b.value > a.value ? b : a));
  tbody.innerHTML = rows.map((r) => `
    <tr${r.year === peak.year ? ' class="peak-row"' : ''}><td>${r.year} 年</td><td>${fmt(r.value, s.digits, false)}</td><td>${fmt(r.change, s.digits)}</td></tr>`).join('');
  document.querySelectorAll('#data-table th').forEach((th) => {
    th.querySelector('.arrow').textContent =
      th.dataset.col === sortCol ? (sortAsc ? '▲' : '▼') : '';
  });
  const first = s.values[0], last = s.values[s.values.length - 1];
  const peakIdx = s.values.indexOf(Math.max(...s.values));
  summary.innerHTML = `2015 → 2024：<b>${fmt(first, s.digits, false)}</b> → <b>${fmt(last, s.digits, false)}</b> ${s.unit} · 十年峰值在 <b>${YEARS[peakIdx]} 年</b>（${fmt(s.values[peakIdx], s.digits, false)} ${s.unit}）`;
  document.getElementById('table-chart-title').textContent = `${s.name}走势（${s.unit}）`;
  lineChart(document.getElementById('table-chart'), YEARS, s.values, {
    unit: s.unit, digits: s.digits, color: '#20538c',
  });
}

select.addEventListener('change', () => { currentKey = select.value; render(); });
document.querySelectorAll('#data-table th').forEach((th) => {
  th.addEventListener('click', () => {
    const col = th.dataset.col;
    if (sortCol === col) sortAsc = !sortAsc;
    else { sortCol = col; sortAsc = true; }
    render();
  });
});
render();
