// 华数观察 · 人口页逻辑：总量折线、年龄/城乡环形图、城镇化率折线、事实卡
import { lineChart, donutChart } from './charts.js';
import {
  YEARS, populationTotal, urbanizationRate, ageStructure2024, populationFacts2024,
} from '../data/indicators.js';

lineChart(document.getElementById('pop-line'), YEARS, populationTotal, { unit: '万人', digits: 0, color: '#b3352c' });
donutChart(document.getElementById('age-donut'), ageStructure2024, { unit: '万人' });
donutChart(document.getElementById('urban-donut'), [
  { label: '城镇常住人口', value: populationFacts2024.urban, share: 67.0 },
  { label: '乡村常住人口', value: populationFacts2024.rural, share: 33.0 },
], { unit: '万人', colors: ['#20538c', '#c8862a'] });
lineChart(document.getElementById('urban-line'), YEARS, urbanizationRate, { unit: '%', digits: 2, color: '#c8862a' });

const f0 = (v) => v.toLocaleString('zh-CN');
const facts = [
  { label: '出生人口（2024）', value: f0(populationFacts2024.births), unit: '万人', note: '出生率 6.77‰' },
  { label: '死亡人口（2024）', value: f0(populationFacts2024.deaths), unit: '万人', note: '死亡率 7.76‰' },
  { label: '男性人口', value: f0(populationFacts2024.male), unit: '万人', note: '占总人口 51.1%' },
  { label: '女性人口', value: f0(populationFacts2024.female), unit: '万人', note: '占总人口 48.9%' },
  { label: '65 岁及以上人口', value: f0(populationFacts2024.over65), unit: '万人', note: '占总人口 15.6%' },
  { label: '自然增长率', value: '-0.99', unit: '‰', note: '2024 年' },
];
document.getElementById('pop-facts').innerHTML = facts.map((x) => `
  <div class="fact"><div class="f-label">${x.label}</div>
  <div class="f-value">${x.value} <span class="unit">${x.unit}</span></div>
  <div class="f-label">${x.note}</div></div>`).join('');
