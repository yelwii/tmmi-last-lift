// Last Lift | Unit K5 | Content, interactions and assessment items.
window.rooms.push({
  "name": "Test lab",
  "code": "K5",
  "place": "Quality lab",
  "desc": "Peer reviews and non-functional testing",
  "story": "The winter timetable is ready, but the team still disagrees about what “fast” means. Inspect the blueprint and calibrate the console before the report goes to the archive.",
  "intro": "Review defects are cheapest to fix when they are still words. A repeatable quality test needs a measurable property, workload, environment and decision rule. Use the agreement that belongs to this build.",
  "door": [
    92,
    47
  ],
  "label": "Archive door",
  "guide": [
    [
      "3.5  Peer Reviews",
      "Choose work products and a review approach, involve reviewers, record findings and check their resolution. Ask whether different testers can derive the same expected result from the text.",
      "TMMi 2.0 • pp. 103–106"
    ],
    [
      "3.4  Non-Functional Testing",
      "Assess product risks, choose an approach and an exit rule, design and implement tests, then execute and report. A useful threshold names the metric, load and time window.",
      "TMMi 2.0 • pp. 95–102"
    ],
    [
      "Reading a percentile",
      "A p95 of 2 seconds means at least 95% of observed requests took at most 2 seconds. Averages can conceal slow requests. A representative run must match the planned conditions.",
      "Local measurement note • E07–E08"
    ]
  ],
  "locks": [
    {
      "title": "Red pencil",
      "object": "Drawing board",
      "point": [
        16,
        55
      ],
      "type": "mark",
      "prompt": "Mark exactly two clauses that cannot yield one unambiguous expected result. Then choose the proper way to close both findings.",
      "docs": [
        [
          "E05",
          "Draft fare rules",
          "Specification B17 / pending review",
          "The four numbered clauses below are the entire draft. Each states a separate obligation. There is no external definition of “soon” or “busy”. Review testability before coding begins."
        ],
        [
          "E06",
          "Review procedure",
          "Engineering / RP-04",
          "Reviewers check terms, measurable limits and uncovered boundaries. Log each issue with an owner. A second reviewer must verify the revision against the finding before resolution is recorded."
        ]
      ],
      "options": [
        "01   Issue one receipt per paid booking.",
        "02   When busy, confirm the booking soon.",
        "03   Under 12 rides free. Over 12 pays the full fare.",
        "04   Show the fare in EUR to two decimal places."
      ],
      "actions": [
        "Close when the author replies",
        "Log, revise, verify and record",
        "Wait for customer complaints"
      ],
      "key": [
        1,
        2,
        1
      ],
      "hint": "Test an exactly 12-year-old rider. Then look for a time limit that two reviewers could measure.",
      "wrong": [
        "A single receipt can be counted. Look for an undefined workload and response time.",
        "At age 12 neither “under” nor “over” applies. A missing boundary blocks a unique expected result.",
        "A reply alone does not verify a fix. Keep the finding open until a reviewer checks the revision."
      ],
      "why": "Clauses 02 and 03 leave the workload, response time and exact age boundary unresolved. Log both issues, assign owners, verify the revised rules and record closure. The signed revision is now at the bench.",
      "myth": "A grammatically clear or acknowledged requirement is automatically testable.",
      "ref": "TMMi 2.0 · 3.5 G2 · P2.1–P2.3 · pp. 105–106",
      "gain": "The independent reviewer has signed B18. Read the new limits at the oscilloscope."
    },
    {
      "title": "The winter load",
      "object": "Oscilloscope",
      "point": [
        54,
        52
      ],
      "type": "dial",
      "prompt": "Set all three controls to reproduce the signed workload. Then choose the run that both qualifies and meets the exit rule.",
      "docs": [
        [
          "E07",
          "Signed revision B18",
          "Booking platform / winter risk register",
          "Slow confirmations cause riders to retry. At 240 concurrent users on the winter profile for 15 steady minutes, confirmation p95 must be at most 2.0 seconds. Count no warm-up traffic. Age 12 pays the full fare."
        ],
        [
          "E08",
          "Steady-state traces",
          "Load bench / winter profile",
          "Run A   240 users   15 min   mean 1.1 s   p95 2.4 s\nRun B   120 users   15 min   mean 0.8 s   p95 1.2 s\nRun C   240 users   15 min   mean 1.4 s   p95 2.0 s\nRun D   240 users     5 min   mean 1.0 s   p95 1.7 s"
        ]
      ],
      "rows": [
        "Users",
        "Minutes",
        "p95 limit · s"
      ],
      "scales": [
        [
          60,
          120,
          180,
          240,
          300
        ],
        [
          5,
          10,
          15,
          20,
          25
        ],
        [
          1,
          1.5,
          2,
          2.5,
          3
        ]
      ],
      "options": [
        "Run A",
        "Run B",
        "Run C",
        "Run D"
      ],
      "key": [
        3,
        2,
        2,
        2
      ],
      "hint": "Match the population and duration first. “At most” includes equality. Compare p95 rather than the mean.",
      "wrong": [
        "The concurrent population defines peak demand. Use the signed risk profile.",
        "A short burst cannot stand in for the agreed steady interval.",
        "The ceiling comes from the agreement, not the measured average.",
        "A misses p95, B halves demand and D ends early. Check the inclusive boundary on the remaining trace."
      ],
      "why": "Run C holds 240 users for 15 minutes and meets the inclusive 2.0 s p95 limit exactly. Run A has a fast mean but a slow tail. B and D cannot qualify under this protocol. One passing run does not establish organization-wide maturity.",
      "myth": "The fastest average is enough to pass a performance gate.",
      "ref": "TMMi 2.0 · 3.4 G1 P1.1–1.2, G2 P2.2–2.3, G5 P5.1 · pp. 96–98, 101",
      "gain": "The trace printer releases the winter report. The archive door is ready."
    }
  ],
  "tests": [
    [
      [
        "Which wording blocks a repeatable check?",
        "Exactly two tickets|Respond promptly|At most five seconds|At least 20 orders",
        1,
        "Promptly has no measurable limit."
      ],
      [
        "A discount applies below 30 and expires above 30. What should a tester flag?",
        "Discount precision|Upper input bound|Expiry time zone|The exact value of 30",
        3,
        "Neither condition covers equality."
      ]
    ],
    [
      [
        "When can a review issue safely close under a verification policy?",
        "After triage|After the author edits it|After a fix is scheduled|After checking and recording the fix",
        3,
        "Verification and resolution are separate from acknowledgment."
      ],
      [
        "A reviewer finds an ambiguous limit. What completes the review action?",
        "Approve the proposed fix|Ask the author to confirm|Verify the changed rule and log the result|Attach the revised draft",
        2,
        "Check the change and record the resolution."
      ]
    ],
    [
      [
        "Target p95 ≤ 3 s at 100 users. Which run qualifies?",
        "100 users, p95 3 s|50 users, p95 1 s|100 users, mean 1 s only|100 users, p95 4 s",
        0,
        "The load and metric must both match."
      ],
      [
        "Target p95 ≤ 4 s at 500 users for 10 minutes. Which run passes?",
        "250 users, 10 min, p95 2 s|500 users, 10 min, p95 4 s|500 users, 2 min, p95 1 s|500 users, 10 min, mean 2 s only",
        1,
        "Equality is allowed under the stated load and duration."
      ]
    ]
  ]
});
