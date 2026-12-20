// Last Lift | Unit K4 | Content, interactions and assessment items.
window.rooms.push({
  "name": "Dispatch",
  "code": "K4",
  "desc": "Test organization, training and integration",
  "place": "Dispatch office",
  "story": "A power cut split the audit report into six sealed records. Northline needs your findings before the last gondola leaves. Rebuild the booking team’s duty board and recover its rollout plan.",
  "inspect": "A plan for winter service",
  "intro": "The ticketing team moved from one release a month to one a week. Three squads now share a test service. Your first two locks ask who can do the work and how the same practices survive the next release.",
  "door": [
    92,
    47
  ],
  "label": "Lab door",
  "guide": [
    [
      "3.1  Test Organization",
      "Give testing a recognized home. Establish a test organization, define specialist functions, support career development and run improvements. A title alone does not demonstrate competence.",
      "TMMi 2.0 • pp. 73–81"
    ],
    [
      "3.2  Test Training Program",
      "Plan for skill gaps, deliver training, keep records and check whether people can apply what they learned. Attendance and performance answer different questions.",
      "TMMi 2.0 • pp. 82–86"
    ],
    [
      "3.3  Test Process and Integration",
      "Build shared test assets, connect testing to development and track adoption. Define who reviews requirements before implementation. The course also calls this lifecycle integration.",
      "TMMi 2.0 • pp. 87–93"
    ]
  ],
  "locks": [
    {
      "title": "The duty board",
      "object": "Shift terminal",
      "point": [
        12,
        53
      ],
      "type": "match",
      "prompt": "Assign a different specialist to each duty. Use verified skills and the independence rule. One badge stays on the desk.",
      "docs": [
        [
          "E01",
          "Winter staffing memo",
          "Northline • Booking unit / 17:40",
          "A reviewer must be able to derive boundary cases and must not have written the fare rules. Peak-load work requires a signed load drill. Only a person with an observed coaching session can teach the new shift."
        ],
        [
          "E02",
          "Skills register",
          "People operations / 18:05",
          "Mara passed the boundary exercise and wrote no fare rules. Eli passed it too but authored the rules. Jo passed the load drill and has no coaching record. Ren led an observed coaching session. No other qualifications have been verified."
        ]
      ],
      "rows": [
        "Fare reviewer",
        "Load analyst",
        "Night coach"
      ],
      "options": [
        "Jo",
        "Eli",
        "Ren",
        "Mara"
      ],
      "key": [
        3,
        0,
        2
      ],
      "hint": "Check authorship as well as exam results. Which badge has a conflict of interest?",
      "wrong": [
        "Eli wrote the rules. The second reviewer must be independent and have demonstrated boundary analysis.",
        "A role title cannot replace the signed load drill in the register.",
        "Teaching requires observed coaching. A technical skills test measures a different ability."
      ],
      "why": "Mara is the independent reviewer. Jo has the load qualification and Ren has demonstrated coaching. The organization defines responsibilities first, then matches people to the competence each duty requires.",
      "myth": "The most senior or familiar person is always the right reviewer.",
      "ref": "TMMi 2.0 · 3.1 G2 · P2.1–P2.3 · pp. 76–77",
      "gain": "The shift roster is signed. A second file appears beside the dispatch console."
    },
    {
      "title": "Before the first run",
      "object": "Red logbook",
      "point": [
        46,
        83
      ],
      "type": "order",
      "prompt": "Reconstruct the five milestones in the agreed order. Leave two shortcuts out. Select a step again to remove it.",
      "docs": [
        [
          "E03",
          "Rollout agreement",
          "Release lead / Week 48",
          "First compare staff skills with the new procedure. Use the gaps to plan and run a workshop. Trained staff and developers must then agree on a review point before coding. Try it on the next fare story."
        ],
        [
          "E04",
          "Training record",
          "Learning office / Week 49",
          "Workshop attendance was 12 of 12. In a first trial only 5 of 12 spotted an ambiguous requirement. After the trial, repeat the exercise on unseen fare rules and compare performance."
        ]
      ],
      "options": [
        "Run the early review on a fare story",
        "Mark attendance as proof of skill",
        "Record gaps against role needs",
        "Check transfer on unseen rules",
        "Run a workshop for the gaps",
        "Wait until release to involve testers",
        "Agree on a pre-code review with developers"
      ],
      "key": [
        2,
        4,
        6,
        0,
        3
      ],
      "hint": "Needs come before training. The teams must agree on the checkpoint before trying it. Evaluate transfer last.",
      "wrong": [
        "The plan depends on observed gaps. A course chosen before identifying them may train the wrong skills.",
        "Attendance alone says nothing about transfer. Use the gaps to target the workshop.",
        "The trial needs a shared, early review point. Testing starts while requirements can still change.",
        "Apply the agreed checkpoint on a real story before checking transfer.",
        "A new exercise shows whether the skill transfers. Recounting attendance cannot do that."
      ],
      "why": "The team checks needs, trains, agrees on an early checkpoint, trials it and checks transfer. This order comes from the local rollout agreement. TMMi asks for effective training and integration, without prescribing this exact sequence.",
      "myth": "A complete attendance sheet proves the training worked.",
      "ref": "TMMi 2.0 · 3.2 G1 P1.1, G2 P2.1–2.3 · pp. 83–86 / 3.3 G2 P2.1–2.2 · p. 91",
      "gain": "Power returns to the lab door. Take the stamped dispatch file through to the test bench."
    }
  ],
  "tests": [
    [
      [
        "Who should review a rule under an independence policy?",
        "The rule’s author|A qualified non-author|An untrained peer|A lead who co-wrote it",
        1,
        "Qualification and the local independence rule both matter."
      ],
      [
        "An interface author and a trained independent analyst are available. Who fits a role requiring independent analysis?",
        "The author with a checklist|The author after a delay|The trained analyst|A trainee with no practice",
        2,
        "Compare role requirements with evidence of skill and conflicts."
      ]
    ],
    [
      [
        "Which record best shows a workshop changed performance?",
        "Attendance|Training hours|An observed task on new material|A satisfaction poll",
        2,
        "Unseen tasks test transfer."
      ],
      [
        "Everyone attended a course on defect reports. What checks transfer?",
        "Score a new report against a rubric|Repeat the class example|Compare course ratings|Check a vocabulary quiz",
        0,
        "A fresh work sample tests application."
      ]
    ],
    [
      [
        "When should testability concerns first shape a story?",
        "At test case design|At code review|At acceptance testing|During requirements work",
        3,
        "An integrated lifecycle brings testing into development decisions early."
      ],
      [
        "Which change integrates testing with development?",
        "Prepare tests after coding|Agree on a testability review during refinement|Review tests at handover|Use a separate test backlog",
        1,
        "An agreed checkpoint connects the two workflows."
      ]
    ]
  ]
});
