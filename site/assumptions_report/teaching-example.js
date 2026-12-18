/* Shared teaching answers for the app and Example 3.1. CC BY-SA 4.0. */
window.PainReportExample = {
  "sections": [
    [
      "Question and design",
      [
        [
          "question",
          "Research question"
        ],
        [
          "population",
          "Population"
        ],
        [
          "intervention",
          "Intervention or exposure"
        ],
        [
          "comparator",
          "Comparator"
        ],
        [
          "outcome_detail",
          "Primary outcome and time point"
        ],
        [
          "design",
          "Design, sampling and allocation"
        ]
      ]
    ],
    [
      "Assumptions and evidence",
      [
        [
          "scale",
          "Effect scale and direction of benefit"
        ],
        [
          "expected",
          "Difference observed in previous data"
        ],
        [
          "clinical",
          "Clinically important difference (clinical threshold)"
        ],
        [
          "planning",
          "Target difference: used in the calculation"
        ],
        [
          "variation",
          "Variation or event probabilities"
        ],
        [
          "evidence_review",
          "Evidence relevance and uncertainty"
        ],
        [
          "sensitivity",
          "Sensitivity analysis: alternative assumptions"
        ]
      ]
    ],
    [
      "Calculation",
      [
        [
          "analysis",
          "Planned analysis"
        ],
        [
          "software",
          "Calculation procedure and software"
        ],
        [
          "power",
          "Type I error probability and target power"
        ],
        [
          "counts",
          "Sample size needed or available for analysis"
        ]
      ]
    ],
    [
      "Recruitment and conclusion",
      [
        [
          "recruitment",
          "Losses, missing data and recruitment"
        ],
        [
          "resources",
          "Feasibility and resources"
        ],
        [
          "conclusion",
          "Intended conclusion and limitations"
        ]
      ]
    ]
  ],
  "answers": {
    "question": "Does neravixa increase the percentage achieving pain relief at four weeks compared with duloxetine in adults with painful diabetic peripheral neuropathy?",
    "population": "Eligible adults have type 1 or type 2 diabetes mellitus, bilateral lower-extremity pain due to diabetic peripheral neuropathy for at least one year, and BMI at least 18 and below 40 kg/m².",
    "intervention": "The fictional treatment neravixa requires four additional safety-monitoring visits and carries a risk of short-lived dizziness. The protocol should specify its regimen and permitted background care.",
    "comparator": "The comparison group will receive duloxetine, the standard treatment, for four weeks.",
    "outcome_detail": "A responder has at least a 30% reduction from baseline in average pain score at four weeks. Both groups use the same 0 to 10 scale and assessment schedule. Compare the percentages of responders.",
    "design": "Consecutive eligible patients attending the participating clinics will be invited during recruitment. Participants will be individually randomized 1:1 to neravixa or duloxetine. Each participant contributes one four-week outcome. Outcomes from different participants are assumed independent.",
    "scale": "The treatment effect is the percentage with relief on neravixa minus the percentage with relief on duloxetine. A positive difference favors neravixa.",
    "expected": "In the pilot, 7 of 10 patients (70%) versus 3 of 10 (30%) reported relief, a difference of 40 percentage points. The small groups make this estimate uncertain.",
    "clinical": "A benefit of 20 percentage points corresponds to one additional patient with relief per five treated. In this teaching case, patient and clinical advisers judge this the minimum benefit to justify four additional safety-monitoring visits and the risk of short-lived dizziness.",
    "planning": "The calculation targets a difference of 30 percentage points, below the pilot estimate of 40 points. The team must assess whether the lower power at the clinically worthwhile 20 points is acceptable given the recruitment limit.",
    "variation": "The assumed relief rates are 30% with duloxetine and 60% with neravixa.",
    "evidence_review": "The pilot included only ten patients per group. The assumed relief percentages should be checked against larger studies involving comparable patients, treatments and outcome definitions.",
    "sensitivity": "With 56 analyzable patients per group and 30% experiencing relief with duloxetine, power is 58.1%, 90.2% and 99.3% for benefits of 20, 30 and 40 percentage points, respectively. For a benefit of 20 percentage points, power is 76.1% if relief increases from 10% to 30%, and 58.1% if it increases from 50% to 70%. These alternative duloxetine response rates are illustrative. Evidence from comparable studies is needed to justify a plausible range.",
    "progression": "Retention at four weeks would inform feasibility. The proceed, amend, and stop thresholds remain to be agreed before data collection.",
    "analysis": "A two-sided pooled score test for independent proportions without continuity correction. The difference in response percentages will be reported with a 95% Newcombe–Wilson interval.",
    "software": "The normal approximation in stats::power.prop.test(), with a two-sided test and strict = TRUE. Software versions are recorded with the calculation.",
    "power": "The Type I error probability is 5% and target power is 90% at the stated difference.",
    "precision": "A 95% interval with full width 20 percentage points gives a margin of about 10 points. Its clinical usefulness remains to be justified.",
    "counts": "The calculated 55.68382 patients per group is rounded upward to 56, giving 112 analyzable patients in total.",
    "recruitment": "With illustrative 5% unavailable primary outcomes, 56 / 0.95 rounds up to 59 per group (118 total). The 5% assumption represents 190 of 200 patients returning in a hypothetical earlier study. Follow-up continues after treatment changes, with patients compared by assigned group. The impact of missing outcomes needs assessment under alternative assumptions.",
    "resources": "Screening records suggest 100 potentially relevant patients per month. Of these, 40 are eligible, 30 are available after competing studies and practical barriers, and half are expected to consent. At 15 recruits per month, 118 recruits require about eight months. The plan also allows for site-opening delays.",
    "conclusion": "The trial has approximately 90% power to detect a difference of 30 percentage points. A statistically significant result may nevertheless leave uncertainty about whether the benefit exceeds the clinical threshold of 20 percentage points. The anticipated relief percentage of 60% with neravixa warrants particular scrutiny. If it is 50%, while 30% experience relief with duloxetine, power falls to approximately 58%. Detecting that smaller benefit with 90% power would require 124 analyzable patients per group. The team should assess whether the proposed sample provides enough information about the benefits patients value."
  }
};
