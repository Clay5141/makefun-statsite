// 华数观察 · 经济页逻辑：GDP 总量/增速切换、三次产业环形图、人均 GDP 柱状图
import { barChart, donutChart } from './charts.js';
import {
  YEARS, gdpTotal, gdpGrowth, industries2024, gdpPerCapitaYears, gdpPerCapita,
} from '../data/indicators.js';

const chartBox = document.getElementById('eco-chart');
const title = document.getElementById('eco-title');
function drawEco(key) {
  if (key === 'growth') {
    title.textContent = 'GDP 实际增速（%）';
    barChart(chartBox, YEARS, gdpGrowth, { unit: '%', digits: 1, color: '#c8862a' });
  } else {
    title.textContent = '国内生产总值（万亿元）';
    barChart(chartBox, YEARS, gdpTotal, { unit: '万亿元', digits: 2, color: '#20538c' });
  }
}
document.getElementById('eco-switch').addEventListener('click', (ev) => {
  const btn = ev.target.closest('button[data-key]');
  if (!btn) return;
  document.querySelectorAll('#eco-switch button').forEach((b) => b.classList.toggle('active', b === btn));
  drawEco(btn.dataset.key);
});
drawEco('total');

donutChart(document.getElementById('industry-donut'), industries2024, {
  unit: '亿元', colors: ['#3e7d4e', '#20538c', '#b3352c'],
});
barChart(document.getElementById('percap-chart'), gdpPerCapitaYears, gdpPerCapita, {
  unit: '元', digits: 0, color: '#3e7d4e', height: 260,
});
