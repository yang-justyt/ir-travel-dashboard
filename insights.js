// ============================================================
// 旅游看板洞察投影 — 请勿手改
// 权威：data/canonical/travel-insights.json
// 重新生成：ir industry generate-dashboard
// ============================================================

const INSIGHTS = {
  "meta": {
    "basedOnTravelJsonUpdatedAt": "2026-10-17",
    "confirmedAt": {
      "weekly": "2026-10-22",
      "monthly": "2026-10-20",
      "quarterly": "2026-12-16"
    },
    "stale": {
      "weekly": true,
      "monthly": true,
      "quarterly": false
    }
  },
  "weekly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "酒店 RevPAR 同比转正 +0.4%",
        "body": "10/11–10/17 酒店 RevPAR 同比 <span class=\"num-highlight\">+0.4%</span>，ADR <span class=\"num-highlight\">+1.3%</span>、入住率 <span class=\"num-highlight\">-0.9%</span>；价格转正、入住率仍微降，修复幅度仍小，后续看入住率能否止跌。",
        "refs": [
          "weekly.hotelRevPAR@10/11-10/17",
          "weekly.hotelADR@10/11-10/17",
          "weekly.hotelOccupancy@10/11-10/17"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Hotel RevPAR turned positive at +0.4% YoY",
        "body": "During October 11–17, hotel RevPAR rose <span class=\"num-highlight\">0.4% YoY</span>, with ADR up <span class=\"num-highlight\">1.3%</span> and occupancy down <span class=\"num-highlight\">0.9%</span>. Prices turned positive while occupancy remained slightly lower; the recovery is still modest—watch whether occupancy stops declining.",
        "refs": [
          "weekly.hotelRevPAR@10/11-10/17",
          "weekly.hotelADR@10/11-10/17",
          "weekly.hotelOccupancy@10/11-10/17"
        ]
      }
    ]
  },
  "monthly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "8月酒店 RevPAR 小幅转正",
        "body": "8月酒店 RevPAR 同比 <span class=\"num-highlight\">+0.3%</span>，较7月 -4.0% 回正；ADR +0.6%，入住率仍为 -0.4%。回正幅度较小，后续看房价能否保持正增长。",
        "refs": [
          "monthly.hotelRevPAR@8月",
          "monthly.hotelRevPAR@7月",
          "monthly.hotelADR@8月",
          "monthly.hotelOccupancy@8月"
        ]
      },
      {
        "tag": "highlight",
        "title": "9月国内航空客流增速放缓但维持正增长",
        "body": "9月国内客运量同比民航局口径 <span class=\"num-highlight\">+2.3%</span>、三大航 <span class=\"num-highlight\">+3.7%</span>，较8月 +4.8% / +5.1% 均放缓约2个百分点，但连续第三个月正增长。中秋国庆假期错位影响下增速回落，后续看10月国庆出行数据。",
        "refs": [
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationBig3@9月",
          "monthly.domAviationCAAC@8月",
          "monthly.domAviationBig3@8月"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Hotel RevPAR edged back into growth in August",
        "body": "Hotel RevPAR rose <span class=\"num-highlight\">0.3% YoY</span> in August, compared with a 4.0% decline in July. ADR increased 0.6%, while occupancy remained down 0.4%. The recovery is modest; watch whether room rates can stay in positive territory.",
        "refs": [
          "monthly.hotelRevPAR@8月",
          "monthly.hotelRevPAR@7月",
          "monthly.hotelADR@8月",
          "monthly.hotelOccupancy@8月"
        ]
      },
      {
        "tag": "highlight",
        "title": "Domestic air traffic growth moderated but stayed positive in September",
        "body": "Domestic passenger traffic rose <span class=\"num-highlight\">2.3% YoY</span> on the CAAC measure and <span class=\"num-highlight\">3.7%</span> for the three major carriers in September, both roughly 2 points slower than August's 4.8% / 5.1%, but still a third consecutive month of growth. The slowdown partly reflects the shifted Mid-Autumn/National Day holiday calendar; watch October holiday travel data next.",
        "refs": [
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationBig3@9月",
          "monthly.domAviationCAAC@8月",
          "monthly.domAviationBig3@8月"
        ]
      }
    ]
  },
  "quarterly": {
    "zh": [
      {
        "tag": "highlight",
        "title": "Q3 国内航空回正至 +3.8%",
        "body": "Q3 国内航空客运量同比民航局口径 <span class=\"num-highlight\">+3.8%</span>、三大航 <span class=\"num-highlight\">+4.7%</span>，Q2 分别为 -5.2% 和 -6.0%，摆动 9.0 与 10.7 个百分点。7–9 月各月都为正，9 月民航局口径已放缓到 +2.3%。10 月民航局口径转负 -3.7%，回正停在三季度。",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.domAviationBig3",
          "quarterly.q2.domAviationCAAC",
          "quarterly.q2.domAviationBig3",
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationCAAC@10月"
        ]
      },
      {
        "tag": "highlight",
        "title": "三大航国际客运加快至 +6.2%",
        "body": "Q3 国际客运量三大航 <span class=\"num-highlight\">+6.2%</span>、民航局 <span class=\"num-highlight\">+3.1%</span>，Q2 为 +1.2% 和 +2.7%。国际航班运力（对比 2019 年）<span class=\"num-highlight\">-12.0%</span>，缺口较 Q2 的 -14.0% 收窄 2.0 个百分点。10 月运力缺口进一步收到 -7.4%。",
        "refs": [
          "quarterly.q3.intlAviationBig3",
          "quarterly.q3.intlAviationCAAC",
          "quarterly.q2.intlAviationBig3",
          "quarterly.q2.intlAviationCAAC",
          "quarterly.q3.intlCapacity",
          "quarterly.q2.intlCapacity",
          "monthly.intlCapacity@10月"
        ]
      },
      {
        "tag": "risk",
        "title": "Q3 酒店 RevPAR 转负 -1.6%",
        "body": "Q3 酒店 RevPAR 同比 <span class=\"num-highlight\">-1.6%</span>，Q2 仍为 +2.0%。ADR 从 +2.9% 落到 <span class=\"num-highlight\">-0.2%</span>，入住率从 -0.8% 落到 <span class=\"num-highlight\">-1.5%</span>。二季度靠房价托住的正增长在三季度没有保住。10 月 RevPAR 回到 +1.2%，11 月为 +5.4%。",
        "refs": [
          "quarterly.q3.hotelRevPAR",
          "quarterly.q2.hotelRevPAR",
          "quarterly.q3.hotelADR",
          "quarterly.q2.hotelADR",
          "quarterly.q3.hotelOccupancy",
          "quarterly.q2.hotelOccupancy",
          "monthly.hotelRevPAR@10月",
          "monthly.hotelRevPAR@11月"
        ]
      },
      {
        "tag": "risk",
        "title": "铁路 Q3 放缓至 +2.3%",
        "body": "Q3 铁路客运量同比 <span class=\"num-highlight\">+2.3%</span>，低于 Q2 的 +4.6% 和 Q1 的 +5.7%，连续两个季度放缓。季内波动大：7 月 -2.6%、8 月 +1.0%、9 月 +10.6%。10 月为 +4.4%。",
        "refs": [
          "quarterly.q3.railway",
          "quarterly.q2.railway",
          "quarterly.q1.railway",
          "monthly.railway@7月",
          "monthly.railway@8月",
          "monthly.railway@9月",
          "monthly.railway@10月"
        ]
      },
      {
        "tag": "outlook",
        "title": "四季度开局国内航空已转负",
        "body": "10 月是四季度第一个完整月：国内航空民航局口径 -3.7%、三大航 -2.9%，酒店 RevPAR +1.2%，铁路 +4.4%，国际运力缺口 -7.4%。11 月酒店 RevPAR +5.4%，航空和铁路月度尚未入库。接下来看国内航空会不会连续两个月为负，以及酒店正增长能否稳住。",
        "refs": [
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月",
          "monthly.hotelRevPAR@10月",
          "monthly.railway@10月",
          "monthly.intlCapacity@10月",
          "monthly.hotelRevPAR@11月"
        ]
      }
    ],
    "en": [
      {
        "tag": "highlight",
        "title": "Q3 domestic aviation back to +3.8%",
        "body": "Q3 domestic air passenger volume was <span class=\"num-highlight\">+3.8%</span> YoY on the CAAC measure and <span class=\"num-highlight\">+4.7%</span> for the Big 3, against -5.2% and -6.0% in Q2, swings of 9.0pp and 10.7pp. Every month from July to September was positive, and the CAAC reading had already slowed to +2.3% in September. October turned negative at -3.7%, so the recovery stayed inside the third quarter.",
        "refs": [
          "quarterly.q3.domAviationCAAC",
          "quarterly.q3.domAviationBig3",
          "quarterly.q2.domAviationCAAC",
          "quarterly.q2.domAviationBig3",
          "monthly.domAviationCAAC@9月",
          "monthly.domAviationCAAC@10月"
        ]
      },
      {
        "tag": "highlight",
        "title": "Big 3 international passengers accelerate to +6.2%",
        "body": "Q3 international passenger volume was <span class=\"num-highlight\">+6.2%</span> for the Big 3 and <span class=\"num-highlight\">+3.1%</span> on the CAAC measure, against +1.2% and +2.7% in Q2. International capacity versus 2019 was <span class=\"num-highlight\">-12.0%</span>, the gap 2.0pp narrower than Q2's -14.0%. October narrowed it further to -7.4%.",
        "refs": [
          "quarterly.q3.intlAviationBig3",
          "quarterly.q3.intlAviationCAAC",
          "quarterly.q2.intlAviationBig3",
          "quarterly.q2.intlAviationCAAC",
          "quarterly.q3.intlCapacity",
          "quarterly.q2.intlCapacity",
          "monthly.intlCapacity@10月"
        ]
      },
      {
        "tag": "risk",
        "title": "Q3 hotel RevPAR turns negative at -1.6%",
        "body": "Q3 hotel RevPAR was <span class=\"num-highlight\">-1.6%</span> YoY after +2.0% in Q2. ADR fell from +2.9% to <span class=\"num-highlight\">-0.2%</span>, and occupancy from -0.8% to <span class=\"num-highlight\">-1.5%</span>. The second-quarter pattern of rate holding volume positive did not last. RevPAR returned to +1.2% in October and +5.4% in November.",
        "refs": [
          "quarterly.q3.hotelRevPAR",
          "quarterly.q2.hotelRevPAR",
          "quarterly.q3.hotelADR",
          "quarterly.q2.hotelADR",
          "quarterly.q3.hotelOccupancy",
          "quarterly.q2.hotelOccupancy",
          "monthly.hotelRevPAR@10月",
          "monthly.hotelRevPAR@11月"
        ]
      },
      {
        "tag": "risk",
        "title": "Railway slows to +2.3% in Q3",
        "body": "Q3 railway passenger volume was <span class=\"num-highlight\">+2.3%</span> YoY, below +4.6% in Q2 and +5.7% in Q1, a second consecutive quarter of slowing. Inside the quarter the path was uneven: -2.6% in July, +1.0% in August and +10.6% in September. October was +4.4%.",
        "refs": [
          "quarterly.q3.railway",
          "quarterly.q2.railway",
          "quarterly.q1.railway",
          "monthly.railway@7月",
          "monthly.railway@8月",
          "monthly.railway@9月",
          "monthly.railway@10月"
        ]
      },
      {
        "tag": "outlook",
        "title": "Domestic aviation is already negative at the start of Q4",
        "body": "October is the first complete month of the fourth quarter: domestic aviation was -3.7% on the CAAC measure and -2.9% for the Big 3, hotel RevPAR +1.2%, railway +4.4%, and the international capacity gap -7.4%. November hotel RevPAR was +5.4%, while aviation and railway months are not in yet. The next readings are whether domestic aviation stays negative for a second month, and whether the hotel recovery holds.",
        "refs": [
          "monthly.domAviationCAAC@10月",
          "monthly.domAviationBig3@10月",
          "monthly.hotelRevPAR@10月",
          "monthly.railway@10月",
          "monthly.intlCapacity@10月",
          "monthly.hotelRevPAR@11月"
        ]
      }
    ]
  }
};
