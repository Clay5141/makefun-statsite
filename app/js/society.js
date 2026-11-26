// 华数观察 · 社会民生页逻辑：收入折线、教育与医疗指标卡
import { lineChart } from './charts.js';
import { YEARS, disposableIncome, educationFacts2023, healthFacts2023 } from '../data/indicators.js';

lineChart(document.getElementById('income-line'), YEARS, disposableIncome, {
  unit: '元', digits: 0, color: '#3e7d4e',
});

function renderFacts(boxId, facts) {
  document.getElementById(boxId).innerHTML = facts.map((x) => `
    <div class="fact"><div class="f-label">${x.label}</div>
    <div class="f-value">${x.value} <span class="unit">${x.unit}</span></div></div>`).join('');
}
renderFacts('edu-facts', educationFacts2023);
renderFacts('health-facts', healthFacts2023);
