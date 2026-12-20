// Last Lift | Unit K6 | Content, interactions and assessment items.
window.rooms.push({
  "name": "Archive",
  "place": "Assessment vault",
  "code": "K6",
  "desc": "TAMAR evidence, rating and improvement",
  "story": "The morning crew wants a Level 3 badge. You need to reconstruct the assessment before signing the report. Use the full sample, including the pair of squads missing from the early notes.",
  "intro": "TMMi describes the testing process. TAMAR governs how it is assessed. This exercise reconstructs a fictional formal assessment. The game issues no certificate.",
  "door": [
    48,
    45
  ],
  "label": "Open vault",
  "guide": [
    [
      "Plan and collect",
      "Agree on purpose, scope, resources, schedule, responsibilities and outputs. For a formal assessment, use interviews and supporting documents. Keep evidence confidential. An informal assessment provides findings without an official rating.",
      "TAMAR 1.3 • pp. 7–13, 16"
    ],
    [
      "Practice scale",
      "N = not achieved, little or no implementation. P = partially achieved, significant gaps. L = largely achieved, systematic with minor gaps. F = fully achieved, no meaningful weakness. NR = not rated when evidence cannot support a decision. NA only applies to an inapplicable process area.",
      "TAMAR 1.3 • pp. 13–15"
    ],
    [
      "From goals to a level",
      "Assessors judge goals across all supporting practices. A goal above the weakest practice needs a documented reason. Areas take their lowest goal. A level takes its lowest applicable area. To achieve it, all must be L or F and lower levels achieved. An unresolved NR propagates upward.",
      "TAMAR 1.3 • pp. 14–15, 28–30"
    ]
  ],
  "locks": [
    {
      "title": "The evidence desk",
      "object": "Audit ledger",
      "point": [
        21,
        80
      ],
      "type": "rate",
      "prompt": "Recover the signed assessment scope and classify three independent practice snapshots. Rate only what the records support. Use the field guide for the scale.",
      "docs": [
        [
          "E09",
          "Assessment plan",
          "Sponsor and lead / signed 10 Dec",
          "Formal assessment of the whole Booking unit through Level 3. Include all three squads. Interview staff and compare their claims with change records. A fourth squad maintains the café system outside the unit."
        ],
        [
          "E10",
          "Interview cross-check",
          "Consensus notes / preliminary file",
          "A • Coaches say transfer is measured. Interviews and a full review confirm regular checks in only one squad. The other two omit them, with no alternative.\nB • A damaged folder contradicts a reviewer’s account. No additional sources yet resolve the conflict.\nC • All squads apply published job descriptions systematically. A minor formatting omission has no effect on use. No other weakness remains."
        ]
      ],
      "rows": [
        "Assessment scope",
        "A · Training transfer",
        "B · Review closure",
        "C · Job descriptions"
      ],
      "scales": [
        [
          "Flagship squad",
          "Booking unit",
          "Entire company"
        ],
        [
          "N",
          "P",
          "L",
          "F",
          "NR"
        ],
        [
          "N",
          "P",
          "L",
          "F",
          "NR"
        ],
        [
          "N",
          "P",
          "L",
          "F",
          "NR"
        ]
      ],
      "key": [
        1,
        1,
        4,
        3
      ],
      "hint": "Distinguish a confirmed weakness from an unknown. One file is contradictory. A cosmetic defect can be trivial.",
      "wrong": [
        "The sponsor approved three booking squads. The café system lies outside that boundary.",
        "There is real implementation in one squad but confirmed material gaps elsewhere. A partial practice is different from an unknown one.",
        "Conflicting, incomplete records justify NR. Missing proof alone does not establish failed performance.",
        "Consistent use with only a trivial cosmetic issue supports the highest practice rating."
      ],
      "why": "Booking is the agreed unit. The confirmed transfer gap is P. Review closure stays NR until the conflict is resolved. The job descriptions merit F. These judgments use evidence about implementation, not a computed pass rate.",
      "myth": "Insufficient evidence automatically means Not Achieved.",
      "ref": "TAMAR 1.3 · §§3.2, 3.3, 3.4.2 · pp. 10–15 / TMMi 3.2 P2.3, 3.5 P2.3, 3.1 P2.2",
      "gain": "A backup closure log has arrived. The final panel contains the resolved ratings."
    },
    {
      "title": "Sign the report",
      "object": "Rating console",
      "point": [
        84,
        49
      ],
      "type": "rating",
      "prompt": "Use E11 and E12. Start with the lowest training goal, then compare all applicable areas. Rate both the area and Level 3 on the same scale. Next, choose the highest level achieved and a repair.",
      "docs": [
        [
          "E11",
          "Final consensus",
          "All three squads / signed 18 Dec",
          "The backup and follow-up interviews resolve the earlier conflict. No NR remains. Training G1 = F. Training G2 = P because two squads still skip transfer checks. All supporting practices were considered. Other areas are final."
        ],
        [
          "E12",
          "Level worksheet",
          "Booking unit / all areas applicable",
          "Level 2 achieved. All six areas are L or F.\n3.1 Organization   L\n3.2 Training       G1 F   G2 P\n3.3 Integration    L\n3.4 Non-functional F\n3.5 Peer reviews   L\nThe next audit is in four weeks."
        ]
      ],
      "rows": [
        "1 · Training area 3.2",
        "2 · Level 3 rating",
        "3 · Highest level achieved",
        "4 · Improvement plan"
      ],
      "scales": [
        [
          "N",
          "P",
          "L",
          "F",
          "NR"
        ],
        [
          "N",
          "P",
          "L",
          "F",
          "NR"
        ],
        [
          "Level 1",
          "Level 2",
          "Level 3"
        ],
        [
          "Repeat the workshop in four weeks",
          "Count attendance in every squad",
          "Check transfer in all squads in four weeks"
        ]
      ],
      "key": [
        1,
        1,
        1,
        2
      ],
      "hint": "Take the lowest goal for 3.2, then the lowest area for the level. Keep the rating of the target separate from the level achieved.",
      "wrong": [
        "A strong G1 cannot offset G2. The lower goal sets the rating of 3.2.",
        "A level inherits its lowest applicable area. No averaging or majority vote is allowed.",
        "Level 2 is already achieved. One P blocks Level 3 even if four areas are strong.",
        "Target the observed gap. The training lead needs fresh evidence of skill transfer from every squad at the next review."
      ],
      "why": "Training is P, so Level 3 is P. The achieved maturity level remains 2. Have the training lead collect and verify a fresh task from each squad within four weeks. Reassess before changing the result.",
      "myth": "Strong areas compensate for a weak area in a maturity decision.",
      "ref": "TAMAR 1.3 · sections 3.4.3.3–3.4.3.5, 3.5 · pp. 15–16, 28–30 / TMMi 3.1 G4 P4.4 · pp. 79–80",
      "gain": "The report is signed. Open the archive vault and catch the final gondola."
    }
  ],
  "tests": [
    [
      [
        "Conflicting records leave a practice impossible to judge. Which status fits?",
        "F|NA|NR|N",
        2,
        "Unresolved insufficient evidence requires NR."
      ],
      [
        "A formal assessment needs evidence across three squads. Two accounts conflict and records are unavailable. What now?",
        "Use NR and seek corroboration|Rate F on the first account|Mark the disputed practice NA|Assign N until a record appears",
        0,
        "Insufficient evidence is a reason to investigate, not a rating of failure."
      ]
    ],
    [
      [
        "Level 2 is achieved. Level 3 areas are F, L, F, P, L. What level has been achieved?",
        "Level 2|Level 3|Level 1|No level can be reported",
        0,
        "An applicable area rated P blocks Level 3."
      ],
      [
        "Level 2 is achieved. One Level 3 area has goals F and P. Other areas are L. What follows?",
        "Area L and Level 3|Area F and Level 3|Area P and Level 1|Area P and Level 2",
        3,
        "The lowest goal sets the area rating and Level 3 is not achieved."
      ]
    ]
  ]
});
