// 华数观察 · 首页仪表盘逻辑：指标卡、趋势图切换、年份滑杆读数
import { lineChart, donutChart } from './charts.js';
import {
  YEARS, populationTotal, urbanizationRate, gdpTotal, disposableIncome,
  ageStructure2024, populationFacts2024, societyFacts2024,
} from '../data/indicators.js';

const f0 = (v) => v.toLocaleString('zh-CN');

// ---- 关键指标卡（2024 年） ----
const kpis = [
  { label: '年末总人口（2024）', value: f0(populationFacts2024.total), unit: '万人', note: '比上年末减少 <b>139 万人</b>' },
  { label: '国内生产总值（2024）', value: f0(1349084), unit: '亿元', note: '实际增长 <b>5.0%</b>（初步核算）' },
  { label: '人均 GDP（2024）', value: f0(95749), unit: '元', note: '按常住人口计算' },
  { label: '常住人口城镇化率（2024）', value: '67.00', unit: '%', note: '比上年末提高 <b>0.84</b> 个百分点' },
  { label: '居民人均可支配收入（2024）', value: f0(societyFacts2024.incomeAll), unit: '元', note: '实际增长 <b>5.1%</b>' },
  { label: '陆地国土面积', value: '约 960', unit: '万平方公里', note: '省级行政区划 <b>34</b> 个 · 民族 <b>56</b> 个' },
];
document.getElementById('kpi-grid').innerHTML = kpis.map((k) => `
  <article class="kpi-card">
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value} <span class="unit">${k.unit}</span></div>
    <div class="kpi-note">${k.note}</div>
  </article>`).join('');

// ---- 趋势图切换 ----
const trendDefs = {
  population: { title: '年末总人口（万人）', values: populationTotal, unit: '万人', digits: 0, color: '#b3352c' },
  gdp: { title: '国内生产总值（万亿元，初步核算）', values: gdpTotal, unit: '万亿元', digits: 2, color: '#20538c' },
  urbanization: { title: '常住人口城镇化率（%）', values: urbanizationRate, unit: '%', digits: 2, color: '#c8862a' },
  income: { title: '全国居民人均可支配收入（元）', values: disposableIncome, unit: '元', digits: 0, color: '#3e7d4e' },
};
const trendChart = document.getElementById('trend-chart');
const trendTitle = document.getElementById('trend-title');
function drawTrend(key) {
  const d = trendDefs[key];
  trendTitle.textContent = '十年趋势 · ' + d.title;
  lineChart(trendChart, YEARS, d.values, { unit: d.unit, digits: d.digits, color: d.color });
}
document.getElementById('trend-switch').addEventListener('click', (ev) => {
  const btn = ev.target.closest('button[data-key]');
  if (!btn) return;
  document.querySelectorAll('#trend-switch button').forEach((b) => b.classList.toggle('active', b === btn));
  drawTrend(btn.dataset.key);
});
drawTrend('population');

// ---- 年龄结构环形图 ----
donutChart(document.getElementById('age-donut'), ageStructure2024, { unit: '万人' });

// ---- 年份滑杆 ----
const range = document.getElementById('year-range');
const readout = document.getElementById('year-readout');
const factsBox = document.getElementById('year-facts');
function drawYearFacts(year) {
  const i = YEARS.indexOf(year);
  readout.textContent = year;
  const facts = [
    { label: '年末总人口', value: f0(populationTotal[i]), unit: '万人' },
    { label: '国内生产总值', value: gdpTotal[i].toFixed(2), unit: '万亿元' },
    { label: '城镇化率', value: urbanizationRate[i].toFixed(2), unit: '%' },
    { label: '居民人均可支配收入', value: f0(disposableIncome[i]), unit: '元' },
  ];
  factsBox.innerHTML = facts.map((x) => `
    <div class="fact"><div class="f-label">${x.label}</div>
    <div class="f-value">${x.value} <span class="unit">${x.unit}</span></div></div>`).join('');
}
range.addEventListener('input', () => drawYearFacts(Number(range.value)));
drawYearFacts(2024);
