# makefun-statsite

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Clay5141/makefun-statsite/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Clay5141/makefun-statsite/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

「华数观察」——一个原创的中国国家统计静态站：国家概览仪表盘、人口、经济、社会民生四个板块加一张可切换指标、可排序的历年数据表（2015-2024）。全部数字来自国家统计局历年统计公报与初步核算公告（教育、医疗分别注明教育部、国家卫生健康委口径），图表由站内 SVG 代码现场绘制，零外部库、零网络请求，桌面与手机均可直接打开。

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # 生成 out/app、out/screenshots 与 out/dossier.json
python3 -m http.server 8080 --directory app           # 本地预览站点本体
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ahtj9qgx&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
