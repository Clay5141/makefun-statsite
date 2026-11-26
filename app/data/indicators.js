// 华数观察 · 数据层
// 全部数字来自公开官方统计口径，页面页脚逐项标注来源：
// - 国家统计局《中华人民共和国国民经济和社会发展统计公报》（2015-2024 年）
// - 国家统计局各年度初步核算公告（GDP 总量为各年初步核算数）
// - 教育部《全国教育事业发展统计公报》（2023 年）
// - 国家卫生健康委《我国卫生健康事业发展统计公报》（2023 年）

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// 年末总人口（万人），国家统计局统计公报
export const populationTotal = [137462, 138271, 139008, 139538, 140005, 141178, 141260, 141175, 140967, 140828];

// 常住人口城镇化率（%）
export const urbanizationRate = [56.10, 57.35, 58.52, 59.58, 60.60, 63.89, 64.72, 65.22, 66.16, 67.00];

// 国内生产总值（万亿元，各年初步核算数）
export const gdpTotal = [67.67, 74.41, 82.71, 90.03, 99.09, 101.60, 114.37, 121.02, 126.06, 134.91];

// GDP 实际增速（%，初步核算口径）
export const gdpGrowth = [6.9, 6.7, 6.9, 6.6, 6.1, 2.3, 8.1, 3.0, 5.2, 5.0];

// 人均国内生产总值（元，初步核算口径，2019 年起）
export const gdpPerCapitaYears = [2019, 2020, 2021, 2022, 2023, 2024];
export const gdpPerCapita = [70078, 71828, 80976, 85698, 89358, 95749];

// 全国居民人均可支配收入（元）
export const disposableIncome = [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314];

// 2024 年末人口结构（万人 / %），《2024 年国民经济和社会发展统计公报》
export const ageStructure2024 = [
  { label: '0-15 岁', value: 23999, share: 17.1 },
  { label: '16-59 岁', value: 85798, share: 60.9 },
  { label: '60 岁及以上', value: 31031, share: 22.0 },
];
export const populationFacts2024 = {
  total: 140828,
  urban: 94350,
  rural: 46478,
  urbanRate: 67.00,
  births: 954,
  birthRate: 6.77,
  deaths: 1093,
  deathRate: 7.76,
  naturalRate: -0.99,
  over65: 22023,
  over65Share: 15.6,
  male: 71909,
  female: 68919,
};

// 2024 年三次产业（亿元 / %），初步核算
export const industries2024 = [
  { label: '第一产业', value: 91414, share: 6.8 },
  { label: '第二产业', value: 492087, share: 36.5 },
  { label: '第三产业', value: 765583, share: 56.7 },
];

// 2024 年民生快照（《2024 年统计公报》）
export const societyFacts2024 = {
  incomeAll: 41314,
  incomeUrban: 54188,
  incomeRural: 23119,
  consumption: 28227,
  unemploymentAvg: 5.1,
  cpiGrowth: 0.2,
  tradeTotal: 438468,
  tradeExport: 254545,
  lifeExpectancy: 79.0,
};

// 教育与医疗（2023 年，教育部 / 国家卫生健康委统计公报）
export const educationFacts2023 = [
  { label: '学前教育毛入园率', value: 91.1, unit: '%' },
  { label: '九年义务教育巩固率', value: 95.7, unit: '%' },
  { label: '高中阶段毛入学率', value: 91.8, unit: '%' },
  { label: '高等教育毛入学率', value: 60.2, unit: '%' },
];
export const healthFacts2023 = [
  { label: '每千人口医疗卫生机构床位', value: 7.23, unit: '张' },
  { label: '每千人口执业（助理）医师', value: 3.40, unit: '人' },
  { label: '每千人口注册护士', value: 4.00, unit: '人' },
  { label: '居民人均预期寿命（2023）', value: 78.6, unit: '岁' },
];

// 数据表页可切换的指标集：key -> {名称, 单位, 系列, 小数位}
export const tableSeries = {
  population: { name: '年末总人口', unit: '万人', values: populationTotal, digits: 0 },
  urbanization: { name: '城镇化率', unit: '%', values: urbanizationRate, digits: 2 },
  gdp: { name: '国内生产总值', unit: '万亿元', values: gdpTotal, digits: 2 },
  growth: { name: 'GDP 实际增速', unit: '%', values: gdpGrowth, digits: 1 },
  income: { name: '居民人均可支配收入', unit: '元', values: disposableIncome, digits: 0 },
};
