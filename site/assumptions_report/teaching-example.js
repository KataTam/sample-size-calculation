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
    "population": "Adults with type 1 or type 2 diabetes mellitus, bilateral lower-extremity pain due to diabetic peripheral neuropathy for at least one year, and BMI at least 18 and below 40 kg/m².",
    "intervention": "neravixa, the fictional novel treatment in this teaching case, requires four additional safety-monitoring visits and carries a risk of short-lived dizziness. The protocol should specify its regimen and permitted background care.",
    "comparator": "Duloxetine, the standard treatment, over four weeks. The protocol should specify its regimen and the background care permitted in both groups.",
    "outcome_detail": "A responder has at least a 30% reduction from baseline in average pain score at four weeks. Both groups use the same 0 to 10 scale and assessment schedule. Compare the percentages of responders.",
    "design": "Eligible adults will be recruited from participating clinics using [selection method] and individually randomized 1:1 to neravixa or duloxetine. Each participant contributes one four-week outcome. Outcomes from different participants are assumed independent.",
    "scale": "The difference in pain-relief percentages, neravixa minus duloxetine, in percentage points. A positive difference favors neravixa.",
    "expected": "40 percentage points: the pilot observed relief in 7 of 10 patients (70%) versus 3 of 10 (30%). The small groups make this estimate uncertain.",
    "clinical": "20 percentage points: one additional patient with relief per five treated. In this teaching case, patient and clinical advisers judge this the minimum benefit to justify four additional safety-monitoring visits and the risk of short-lived dizziness.",
    "planning": "30 percentage points, selected as a clinically worthwhile difference below the 40-point pilot estimate to allow for uncertainty in that small study.",
    "variation": "30% pain relief with duloxetine and 60% with neravixa.",
    "evidence_review": "The hypothetical pilot described in Chapter 1 recorded pain relief in 7 of 10 participants receiving the novel treatment and 3 of 10 receiving standard treatment at four weeks. These observations provide preliminary information about the event percentages, with substantial uncertainty because each group contains only ten participants. The calculation uses 60% versus 30% as an illustrative planning assumption. Its suitability would need to be assessed against relevant external evidence. The 20 percentage point clinical threshold represents the patient and clinical judgment described in the teaching case. For each real source, record its full reference or internal record identifier, population, outcome, assessment time, numerical estimate and relevance to the planned study.",
    "sensitivity": "Sensitivity analysis will assess power at 20-, 30-, and 40-point benefits with the sample fixed, then vary standard-treatment relief over an evidence-supported range.",
    "progression": "Retention at four weeks would inform feasibility. The proceed, amend, and stop thresholds remain to be agreed before data collection.",
    "analysis": "A two-sided pooled score test for independent proportions without continuity correction.",
    "software": "The normal approximation in stats::power.prop.test(), with a two-sided test and strict = TRUE. Software versions are recorded with the calculation.",
    "power": "A 5% Type I error probability and 90% target power at the stated target difference.",
    "precision": "A 95% interval with full width 20 percentage points gives a margin of about 10 points. Its clinical usefulness remains to be justified.",
    "counts": "The calculated 55.68382 patients per group is rounded upward to 56, giving 112 analyzable patients in total.",
    "recruitment": "With illustrative 5% unavailable primary outcomes, 56 / 0.95 rounds up to 59 per group (118 total). The loss assumption needs evidence, and the analysis plan should address missing outcomes and treatment changes.",
    "resources": "Screening records suggest 100 potentially relevant patients per month: 40 eligible, 30 available after competing studies and practical barriers, and half consenting. At 15 recruits per month, 118 recruits require about eight months. The plan also allows for site-opening delays.",
    "conclusion": "The planned test evaluates whether pain-relief percentages differ between treatments. Power is lower if the true difference is smaller than the target difference, including at the clinical threshold. The assumed 60% response on neravixa is uncertain because the pilot included only ten patients per group. It should be checked against trials using the same response rule. A sensitivity analysis assumes 50% versus 30%. At 56 patients per group, power would fall to about 58%."
  }
};
