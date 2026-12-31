import type { CaseStudyContent } from "./types";

/* ==========================================================================
   CASE STUDY CONTENT
   All four CarePortal case studies structured to match Figma node 2734:50
   (CONTEXT -> PROBLEM -> SOLUTION -> IMPACT -> RETRO).
   ========================================================================== */

export const CASE_STUDY_CONTENT: CaseStudyContent[] = [
  /* ------------------------------------------------------------------------
     01 · Core Experience Redesign (MRE)
     ------------------------------------------------------------------------ */
  {
    slug: "carepotal-core-experience",
    next: "onboarding-responder-dashboard",
    title:
      "Designing the “Uber of Foster Care”: A Core Experience Redesign That Nearly Doubled Response Completion for Families in Need (30% → 58%)",
    summary:
      "Mainstream Request Engagement (MRE) rebuilt how every role in CarePortal views and responds to requests across 22 features, nearly doubling response completion from 30% to 58% in beta.",

    context: {
      heroMedia: {
        alt: "Desktop Request Details page paired with mobile Browse Open Requests map and mini request card",
        label: "Hero · Request Details & Browse Open Requests",
        ratio: "16/9",
      },
      description:
        "CarePortal connects child welfare caseworkers with vetted churches and neighbors who meet a family’s urgent needs (a crib, a utility bill, a car seat) before those needs push a child toward foster care. Mainstream Request Engagement (MRE) rebuilt how every role views and responds to requests, with two goals: free Network Leaders from technical handholding to focus on relationships and training, and lower friction so every role could act with confidence.",
      duration: {
        range: "July 2022 – March 2025",
        detail: "(2 years 9 months)",
        milestones: "Beta December 2024 · GA March 2025",
      },
      roles: [
        "Founding Product Designer →",
        "Product Design Manager (promoted June 2024)",
      ],
      roleSummary:
        "Led strategy, design, and research across Search & Discovery (browsing), Giving, Social & Checkout (request engagement), and Multi-Role Leadership Workflows (church leader tools).",
      links: [
        {
          label: "WSJ “The Uber of Foster Care”",
          href: "https://www.wsj.com/opinion/the-uber-of-foster-care-593866cd",
        },
        {
          label: "Browse requests near you",
          href: "https://system.careportal.org/request-engagement/requests?search=",
        },
        {
          label: "MrBeast Philanthropy meeting a request",
          href: "https://system.careportal.org/request-engagement/requests/253524",
        },
        {
          label: "2025 Post-launch impact",
          href: "https://blog.careportal.org/article/2025-impact-report/",
        },
      ],
      team: [
        "Co-Founding Product Designer → Sr. Product Designer",
        "VP of Platform Ops (manager & PM)",
        "Founder & President of CarePortal",
        "Product Manager",
        "2 Senior Engineers & Dev team",
        "Junior UX/UI Designer → Product Designer",
        "Copywriter · Training, Support & Marketing partners",
      ],
      tools: "Figma • ChatGPT",
      scope: {
        heading: "22 features across three core initiatives",
        media: {
          alt: "Overview of 22 MRE features across Search & Discovery, Giving Social & Checkout, and Multi-Role Leadership Workflows",
          label: "Scope overview · 22 features across 3 core initiatives",
          ratio: "16/9",
        },
        groups: [
          {
            title: "Search & Discovery",
            count: 6,
            items: [
              "Map View",
              "Grid View",
              "Table View",
              "Request Card",
              "Filters",
              "Quick Filters",
            ],
          },
          {
            title: "Giving, Social & Checkout",
            count: 11,
            items: [
              "Request Details",
              "Needs Section",
              "Provide/Fund Flow",
              "My Donations Modal",
              "Checkout*",
              "Activity Feed*",
              "Pray*",
              "Share*",
              "Network Section*",
              "Edit Response",
              "Pause Request",
            ],
          },
          {
            title: "Multi-Role Leadership Workflows",
            count: 5,
            items: [
              "Take the Lead & Engage My Community",
              "Engage My Team",
              "My Team & Community Responses",
              "Verify My Participation & Share a Story",
              "Request Closure",
            ],
          },
        ],
        footnote:
          "*I led design for 17 of the 22 features. My co-founding designer led the designs for the 5 marked with an asterisk; I contributed pre-handoff iterations, brought them into our WCAG 2.1 AA design system, and later led post-beta updates—including the Activity Feed’s PII guardrails—after she left.",
      },
    },

    problem: {
      eyebrow: "PROBLEM",
      heading:
        "Helping a family in crisis felt like it required an insider’s training",
      media: {
        alt: "Annotated legacy horizontal request card list and legacy Leader Actions menu showing Commit & Claim",
        label: "Problem annotation · Legacy request cards & Leader Actions",
        ratio: "16/9",
      },
      blocks: [
        {
          type: "paragraph",
          spans: [{ text: "CarePortal works only when ordinary people say yes." }],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "A caseworker posts a family’s request; someone nearby needs to understand it, choose what to give, and follow through. Dense cards, role-specific rules, and internal jargon made newcomers feel they needed insider knowledge first. Even trained leaders stumbled over labels like “Commit & Claim,” and Regional Managers fixed mistaken responses by deleting and re-adding items by hand, distorting impact data.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "Responders hit cognitive overload right when generosity needs momentum. Network Leaders spent their weeks on tech support instead of relationships.",
            },
          ],
        },
        {
          type: "paragraph",
          bold: true,
          spans: [
            {
              text: "The goal: make giving as intuitive as modern-day donation platforms, so more families could be helped and leaders could spend their time fostering relationships to grow the platform.",
            },
          ],
        },
      ],
    },

    solution: {
      subsections: [
        {
          category: "Search & Discovery (Browse Requests)",
          heading:
            "I separated helping from managing so newcomers saw only what they could act on",
          media: {
            alt: "Before and after split comparing Phase 1 dense filter panel to responder Browse Open Requests and leader Manage Requests",
            label: "Before → After · Browse Open Requests vs. Manage Requests",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Familiarity lowers fear." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "I modeled browsing on common map-search interfaces: a map, card grid, or table, with a mini card that rises when you tap a pin. Version one served everyone at once, so first-time neighbors waded through power-user filters. After our second pilot, I partnered with our PM to split it by persona:",
                },
              ],
            },
            {
              type: "bullets",
              items: [
                [
                  { text: "Browse Open Requests", bold: true },
                  {
                    text: " for responders: actionable requests only, 8 context-aware filter groups, and 6 one-tap Quick Filters.",
                  },
                ],
                [
                  { text: "Manage Requests", bold: true },
                  {
                    text: " for Network Leaders: full request history, including closed requests, with advanced saved views.",
                  },
                ],
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "We cut closed requests, column customization, export, and RSS from the responder view. Each cut removed one decision between a person and a family.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Choice overload dropped because each audience finally saw an interface sized to its job.",
                },
              ],
            },
          ],
        },
        {
          category: "Giving, Social & Checkout (Request Engagement)",
          heading:
            "I designed giving the way people give in real life, with guardrails for the families behind every request",
          media: {
            alt: "A/B comparison of Select Needs Design A vs winning Design B with Fund and Provide buttons and Activity Feed PII alert inset",
            label: "A/B Variant Comparison · Select Needs (Design A vs. Design B) + PII Guardrail",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [
                { text: "Removing task friction.", bold: true },
                {
                  text: " The legacy flow made people choose between buying an item and chipping in cash. I rebuilt Request Details around a familiar listing pattern (view the listing, select needs, review, confirm) and let responders ",
                },
                { text: "Fund and Provide in one response", bold: true },
                {
                  text: ", so no one had to check out twice. My co-founding designer and I co-ran an A/B usability study with 14 users and analyzed the results together. All 14 funded one mattress and provided another in a single response. ",
                },
                { text: "Design B won:", bold: true },
                {
                  text: " 6 of 7 praised its distinct icon buttons (“nice big buttons”), and quantity-vs-funding confusion fell from 3 of 7 to 1 of 7. After beta, 45 sessions stalled on a blank required comment; I made comments optional, and that drop-off fell to zero.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                { text: "Social, trust & safety.", bold: true },
                {
                  text: " Generosity grows in community, but these are vulnerable families. The redesign introduced a public, nested ",
                },
                { text: "Activity Feed", bold: true },
                { text: " where people can " },
                { text: "Ask a Question", italic: true },
                { text: " without exposing agency worker contact info, " },
                { text: "Write a Prayer", italic: true },
                { text: ", or " },
                { text: "Report a Post", italic: true },
                {
                  text: ", behind mandatory community guidelines and automated PII blocking. In early beta, the system caught 2 of 3 attempts to share a family’s private details, so I designed a sensitive-info reminder and a PII error-alert flow in February 2025.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                { text: "The platform-fee trade-off.", bold: true },
                {
                  text: " To sustain a nonprofit’s modernization, we introduced an opt-out platform donation. Nine of 14 participants bristled at new fees (“this feels more like a tip”), so I tested two fee structures and added an in-flow product tour explaining where fees go. After launch, ",
                },
                { text: "79.6%", bold: true },
                { text: " kept the default donation and " },
                { text: "17.7%", bold: true },
                {
                  text: " set it to zero, and fees surfaced in only ~2–4% of post-GA CSAT comments.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "People could see what was needed, what they were committing, and what it would cost before they said yes.",
                },
              ],
            },
          ],
        },
        {
          category: "Multi-Role Leadership Workflows (Church Leader Tools)",
          heading:
            "18 rounds of testing turned leaders’ most confusing jargon into a calm two-step flow",
          media: {
            alt: "Three Take the Lead iterations from checkout toggle to post-donation confirmation with 30-minute timer, plus Verify Participation impact counter",
            label: "Iteration Strip · Take the Lead (Rounds 1–18) & Verify Participation",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Leaders carried the heaviest load with the hardest tools." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Church leaders claim requests, rally their team and community, approve who delivers, and confirm what was met. My co-founding designer and I started these tools in a June 2023 sprint, then paused while Browse and Request Engagement went to engineering. When I returned in July 2024, platform requirements had shifted enough that I rebuilt the suite to carry it to launch—running 18 usability rounds (70 sessions) while coaching my Junior Designer.",
                },
              ],
            },
            {
              type: "bullets",
              items: [
                [
                  { text: "Take the Lead.", bold: true },
                  {
                    text: " Only 1 of 4 leaders connected “Take the Lead” to the old “Commit & Claim.” I cut three need categories to two and added a live reach count; two rounds later, 4 of 4 understood. When a checkout toggle kept failing, I moved the decision to the confirmation page with a ",
                  },
                  { text: "30-minute timer", bold: true },
                  { text: " before other churches are notified." },
                ],
                [
                  {
                    text: "Engage My Team and My Team & Community Responses.",
                    bold: true,
                  },
                  {
                    text: " Leaders could message their team in one step and approve or modify responses themselves, ending the manual delete-and-re-add workaround. The feared “Void” became ",
                  },
                  { text: "“Modify.”", bold: true },
                ],
                [
                  { text: "Verify Participation.", bold: true },
                  {
                    text: " Confirming who helped now ties church impact stats to real contributions, ending with an animated impact counter. One leader said it “helps keep me going.”",
                  },
                ],
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Fewer simultaneous decisions, clearer words, and visible impact turned stressful coordination into a calm, two-step flow.",
                },
              ],
            },
          ],
        },
      ],
      foundationNote: {
        label: "Building the foundation along the way",
        spans: [
          {
            text: "During MRE, I built CarePortal’s first WCAG 2.1 AA design system and user research practice (",
          },
          { text: "Case Study 03", href: "/work/design-culture" },
          {
            text: "). It extended our timeline, but it let onboarding and the Responder Dashboard later ship in months, not years (",
          },
          { text: "Case Study 02", href: "/work/onboarding-responder-dashboard" },
          { text: ")." },
        ],
      },
    },

    impact: {
      heading:
        "Response completion nearly doubled, and satisfaction climbed as people learned the new platform",
      stats: [
        {
          id: "completion",
          icon: "completion",
          value: "30% → 58%",
          labelSpans: [{ text: "response completion in beta" }],
          detailTitle: "30% → 58% response completion in beta",
          detailSummary:
            "Response completion nearly doubled during beta. Among responders who clicked “Yes, I Can Help!”, 67.1% completed checkout, and blank-comment checkout drop-offs fell from 45 to 0 after making comments optional.",
          detailHighlights: [
            "67.1% checkout completion after clicking “Yes, I Can Help!”",
            "45 → 0 blank-comment checkout drop-offs after iterating",
            "14/14 usability participants funded + provided in a single response",
          ],
        },
        {
          id: "funded",
          icon: "growth",
          value: "+162.5%",
          labelSpans: [{ text: "monthly funded responses across beta regions" }],
          detailTitle: "+162.5% monthly funded responses across beta regions",
          detailSummary:
            "Across the three beta regions, monthly funded responses rose 162.5%, Ohio’s funded responses rose 333% year over year, and requests funded nationally climbed 16.35%.",
          detailHighlights: [
            "+333% YoY funded responses in Ohio",
            "+16.35% national requests funded",
            "79.6% kept the default suggested platform donation (17.7% set it to $0)",
          ],
        },
        {
          id: "take-the-lead",
          icon: "growth",
          value: "+88.5%",
          labelSpans: [
            { text: "monthly " },
            { text: "Take the Lead", italic: true },
            { text: " actions across beta regions" },
          ],
          detailTitle: "+88.5% monthly Take the Lead actions across beta regions",
          detailSummary:
            "Shaped over 18 usability rounds (70 sessions), moving Take the Lead to the post-donation confirmation page with a 30-minute timer turned leaders’ most confusing jargon into a calm two-step flow.",
          detailHighlights: [
            "18 usability rounds (70 sessions) with church leaders",
            "Comprehension rose from 1/4 to 4/4 after simplifying categories & adding live reach",
            "Replaced manual delete-and-re-add workarounds with self-serve “Modify”",
          ],
        },
        {
          id: "csat",
          icon: "csat",
          value: "78.6% → 91.4%",
          labelSpans: [
            { text: "post-GA launch CSAT climb across 7,200+ ratings" },
          ],
          detailTitle: "78.6% → 91.4% post-GA CSAT climb across 7,200+ ratings",
          detailSummary:
            "After national launch, CSAT dipped to 78.6% in April as people adjusted, then climbed to 91.4% by October–November across 7,200+ ratings.",
          detailHighlights: [
            "97.1% CSAT among 6th+ repeat users",
            "Mobile CSAT climbed from 78.5% to 92.2%",
            "“Old way” complaints fell from 6.1% to 0%",
          ],
        },
      ],
      blocks: [
        {
          type: "paragraph",
          spans: [{ text: "The numbers moved fast." }],
        },
        {
          type: "paragraph",
          spans: [
            { text: "Response completion rose from " },
            { text: "30% to 58%", bold: true },
            {
              text: " in beta. Among responders who clicked “Yes, I Can Help!”, ",
            },
            { text: "67.1%", bold: true },
            {
              text: " completed checkout, and blank-comment drop-offs fell from ",
            },
            { text: "45 to 0", bold: true },
            { text: "." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "Across the three beta regions, monthly funded responses rose ",
            },
            { text: "162.5%", bold: true },
            { text: ", Ohio’s funded responses rose " },
            { text: "333% year over year", bold: true },
            { text: ", and requests funded nationally climbed " },
            { text: "16.35%", bold: true },
            { text: ". " },
            { text: "79.6%", bold: true },
            { text: " of funders kept the default platform donation. Monthly " },
            { text: "Take the Lead", italic: true },
            { text: " actions rose " },
            { text: "88.5%", bold: true },
            { text: "." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            { text: "After national launch, CSAT dipped to " },
            { text: "78.6%", bold: true },
            { text: " in April as people adjusted, then climbed to " },
            { text: "91.4%", bold: true },
            { text: " by October–November across " },
            { text: "7,200+ ratings", bold: true },
            { text: ". Mobile CSAT rose from " },
            { text: "78.5% to 92.2%", bold: true },
            { text: ", repeat users rated it " },
            { text: "97.1%", bold: true },
            { text: " by their sixth visit, and “old way” complaints fell from " },
            { text: "6.1% to 0%", bold: true },
            { text: "." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            { text: "In 2024, the " },
            { text: "Wall Street Journal", italic: true },
            {
              text: " called CarePortal “the Uber of Foster Care.” MRE gave that vision a modern, familiar product, while press and partners helped annual economic impact grow from ",
            },
            { text: "$16.6M", bold: true },
            { text: " (2022) to " },
            { text: "$47.5M", bold: true },
            { text: " (2025)." },
          ],
        },
      ],
    },

    retro: {
      heading:
        "Familiar beats clever, and every decision touches someone vulnerable",
      takeaways: [
        {
          title: "Familiar beats clever.",
          body: "Map browsing and cart-style giving worked because people arrived already knowing how to use them.",
        },
        {
          title: "Everything touches everything else.",
          body: "The platform donation sustained the nonprofit but risked trust at checkout. Testing it, explaining it in-flow, and watching post-launch comments let us keep both.",
        },
        {
          title: "Know what’s at stake.",
          body: "CarePortal trained staff company-wide in trauma-informed care, and that context sat behind every request page and PII guardrail I designed.",
        },
        {
          title: "Visible impact is a platform-wide journey.",
          body: "Verify Participation’s impact counter showed me people keep giving when they see what their help did, a thread I carried into onboarding and the Responder Dashboard.",
        },
      ],
      nextMetrics:
        "End-to-end response conversion rate, growth in funding volume, and the ratio of funding to churches taking leadership of requests.",
      quotes: [
        {
          text: "The tech looks beautiful, the new features are intuitive",
          attribution: "Founder & President",
        },
        {
          text: "[The platform updates] were just an answers to some prayers really.",
          attribution: "CarePortal User",
        },
        {
          text: "i cant believe the rest of the nation is using careportal without the mre.",
          attribution: "CarePortal Beta User",
        },
        {
          text: "Kudos, designers - this is some of the most complex logic in our whole platform!",
          attribution: "PM",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------------
     02 · Onboarding & Responder Dashboard
     ------------------------------------------------------------------------ */
  {
    slug: "onboarding-responder-dashboard",
    next: "design-culture",
    title:
      "Converting Sign-Ups into Active Responders: Lifting Onboarding Completion from ~60% to 74–78%",
    summary:
      "Modernized self-serve onboarding, launched CarePortal’s first Responder Dashboard, and designed point-of-care trust and safety workflows—lifting onboarding completion from ~60% to 74–78%.",

    context: {
      heroMedia: {
        alt: "Desktop Responder Dashboard with 6-step Onboarding Checklist, FAQs, Leader Contacts, and Requests For You paired with mobile Google and Apple sign-in",
        label: "Hero · Responder Dashboard & Mobile Sign-In",
        ratio: "16/9",
      },
      description:
        "Our assigned team outcome was decreasing dormant church responders, tied to CarePortal’s business goal of lowering Cost Per Request Met (CPRM). Discovery surfaced two opportunities: newcomers didn’t know how to respond after signup, and church leaders needed better communication with responders. I advocated for starting with onboarding and a responder dashboard, because legacy signup had never been modernized and newcomers faced high-stakes logistics with no answers.",
      duration: {
        range: "June 2025 – March 2026",
        detail: "(10 months)",
        milestones: "Dashboard beta September 2025 · Onboarding GA March 2026",
      },
      roles: ["Product Design Manager (player-coach)"],
      roleSummary:
        "Led design and research across three connected streams—onboarding, the user dashboard, and point-of-care (POC) trust and safety—while guiding two Product Designers.",
      team: [
        "Product Manager",
        "Product Engineer II",
        "Product Designer II",
        "Product Designer I",
        "Training, Marketing & Support partners",
      ],
      tools: "Figma • Useberry • FigJam • Notion",
    },

    problem: {
      eyebrow: "PROBLEM",
      heading:
        "88% of church responders went silent—and fast conversion drives 3× higher long-term engagement",
      media: {
        alt: "Q1 2025 activation funnel showing 14,532 church responders to 1,675 responded (~11.5%), and 2,208 new signups to 329 responding in Q1",
        label: "Problem funnel · Q1 2025 responder activation drop-off",
        ratio: "16/9",
      },
      blocks: [
        {
          type: "paragraph",
          spans: [
            {
              text: "People joined CarePortal because they wanted to help a family. Then nothing happened.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "In Q1 2025, only 1,675 of 14,532 church responders answered a request; about 88% stayed silent. Of ~2,208 new signups, 329 acted in their first quarter, and 56.5% of church responders had never responded at all.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            { text: "Speed mattered. Users who converted faster were " },
            { text: "3× more likely", bold: true },
            {
              text: " to become highly engaged than those who took over a year, and ~37% of the fastest converters became high-engagement users. Every silent signup also raised our cost per request met.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            { text: "In June 2025 interviews, newcomers told me what stopped them: " },
            {
              text: "What do I do next? Who do I contact? What do I say to the family? Do I have time to do this on my own?",
              italic: true,
            },
            { text: " Church buy-in and training gaps compounded it." },
          ],
        },
        {
          type: "paragraph",
          bold: true,
          spans: [
            {
              text: "The goal: help newcomers take their first step in the first days, when intention peaks.",
            },
          ],
        },
      ],
    },

    solution: {
      subsections: [
        {
          category: "Onboarding",
          heading:
            "Replacing CarePortal jargon with familiar mental models so newcomers could say yes faster",
          media: {
            alt: "Horizontal 9-screen mobile onboarding strip highlighting 6-digit verification, password checklist, and Don't see your church? three-path doorway",
            label: "Wide Flow Strip · 9-screen mobile onboarding & church search safety net",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Motivation fades with every extra step." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "I modeled signup on modern onboarding flows people already know, using cognitive-load reduction, recognition over recall, and progressive disclosure:",
                },
              ],
            },
            {
              type: "bullets",
              items: [
                [
                  { text: "Google and Apple sign-in.", bold: true },
                  { text: " We dropped Facebook based on usage data." },
                ],
                [
                  { text: "One 6-digit verification field", bold: true },
                  { text: " with keypad autofill." },
                ],
                [
                  { text: "No “Confirm Password.”", bold: true },
                  {
                    text: " Based on our research, we removed it to reduce effort; a live checklist guides password creation instead.",
                  },
                ],
                [
                  { text: "No insider language.", bold: true },
                  {
                    text: " I stripped internal jargon and the Champion path, which fewer than 20 people chose each month.",
                  },
                ],
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Then the safety net. A missing church used to mean a dead end, so I designed ",
                },
                { text: "“Don’t see your church?”", bold: true },
                {
                  text: " with three paths: get your church started, invite your leadership, or continue as an individual.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [{ text: "A dead end became a doorway." }],
            },
          ],
        },
        {
          category: "User Dashboard",
          heading:
            "Replacing instant Browse Requests overwhelm with a confidence-building bridge",
          media: {
            alt: "Process-to-product comparison from June 13 hand-drawn wireframe sketch to pre-dismissal and post-dismissal Responder Dashboard layouts",
            label: "Sketch → Shipped · June 13 wireframe to pre/post-dismissal Responder Dashboard",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [
                {
                  text: "Newcomers used to land straight in Browse Requests: vulnerable families’ stories and big-ticket needs, with zero guidance. I sketched a welcome dashboard on day one of discovery and turned it into the ",
                },
                { text: "Responder Dashboard", bold: true },
                { text: ", answering each question from interviews:" },
              ],
            },
            {
              type: "bullets",
              items: [
                [
                  { text: "A six-step checklist:", bold: true },
                  { text: " " },
                  { text: "Get Started", italic: true },
                  {
                    text: " (profile photo, notifications, and downloading CarePortal’s newly launched native iOS/Android app) and ",
                  },
                  { text: "Make a Difference", italic: true },
                  {
                    text: " (videos, browse, respond). Any order protects autonomy; early wins build momentum.",
                  },
                ],
                [
                  { text: "Role-aware FAQs", bold: true },
                  { text: " that adapt to each responder’s responsibilities." },
                ],
                [
                  { text: "Leader Contacts", bold: true },
                  { text: ", a real person to call." },
                ],
                [
                  { text: "Requests For You", bold: true },
                  { text: ", needs their team received." },
                ],
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "The checklist dismisses only after a first response, with confetti. In Useberry, 27 of 33 church leaders and responders responded positively, and 91% named FAQs most valuable.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "The goal was confidence, not completion: a first response that felt safe.",
                },
              ],
            },
          ],
        },
        {
          category: "Trust & Safety (Point-of-Care Protection)",
          heading:
            "Protecting vulnerable families while giving newcomers psychological safety",
          media: {
            alt: "Leader dashboard Pending Responses widget opening a 2-tab review modal with Resource vs Relational Responder options",
            label: "Interactive Flow · Pending Responses widget & 2-tab leader approval modal",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Eager help can still cause harm." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "The point of care is the moment a responder meets a family to deliver what they need. As a team, we decided new church responders would start as ",
                },
                { text: "Resource Responders", bold: true },
                {
                  text: ", giving and gathering items through their church, until a leader approves them as ",
                },
                { text: "Relational Responders", bold: true },
                { text: " who work with families directly. I led the design." },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Psychological safety ran both ways: families were protected from untrained visitors, and newcomers got a real choice instead of pressure into a relational role before they were ready.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "That added leader work, so I made it fast. A ",
                },
                { text: "Pending Responses", bold: true },
                {
                  text: " widget and two-tab modal let leaders review without leaving the dashboard; 7 of 7 testers completed the task, and 5 of 6 rated it easy. We piloted with 6 churches.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Newcomers could help on day one, and leaders stayed in control.",
                },
              ],
            },
          ],
        },
      ],
      foundationNote: {
        label: "Faster because of the foundation",
        spans: [
          {
            text: "The dashboard reached beta in 3 months, compared with 2 years 9 months for the core redesign (",
          },
          { text: "Case Study 01", href: "/work/carepotal-core-experience" },
          {
            text: "). The difference came from the WCAG 2.1 AA design system, design culture, and research practice we had already built (",
          },
          { text: "Case Study 03", href: "/work/design-culture" },
          { text: ")." },
        ],
      },
    },

    impact: {
      heading: "More newcomers finished onboarding, opened the app, and responded",
      stats: [
        {
          id: "onboarding-completion",
          icon: "completion",
          value: "~60% → 74–78%",
          labelSpans: [
            { text: "of self-serve signups finished onboarding within a week" },
          ],
          detailTitle: "~60% → 74–78% self-serve onboarding completion",
          detailSummary:
            "Every post-launch month beat the same month a year earlier (year-over-year comparison without a control group). Of people who reach the first question, 84% finish.",
          detailHighlights: [
            "84% completion among signups who reach the first question",
            "Every month outperformed the same month a year earlier",
            "Year-over-year comparison · no control group",
          ],
        },
        {
          id: "checklist-response",
          icon: "growth",
          value: "22% vs. 4.5%",
          labelSpans: [
            { text: "responded within 90 days (checklist completers vs. none)" },
          ],
          detailTitle: "22% vs. 4.5% 90-day response rate (8× repeat likelihood)",
          detailSummary:
            "Responders who finished 5–6 checklist steps responded within 90 days at 22%, versus 4.5% with none, and were 8× as likely to respond twice. Overall 90-day response rose from 20% to 23% (25% for Dec–Apr cohorts).",
          detailHighlights: [
            "8× as likely to respond twice after finishing 5–6 checklist steps",
            "Overall 90-day response rose 20% → 23% (25% for Dec–Apr cohorts)",
            "27/33 Useberry testers positive; 91% named FAQs most valuable",
          ],
        },
        {
          id: "mobile-app",
          icon: "growth",
          value: "18% → 34%",
          labelSpans: [
            { text: "used the mobile app in month one (47% after sign-in fix)" },
          ],
          detailTitle: "18% → 34% → 47% first-month mobile app adoption",
          detailSummary:
            "First-month app use among new church responders rose from 18% to 34% (835 to 1,751 people), then reached 47% in August 2026 after a Google sign-in fix.",
          detailHighlights: [
            "835 → 1,751 new church responders using the app in month one",
            "Reached 47% in August 2026 after a Google sign-in fix",
            "Church responders gained +16 points vs. +5 for other new users",
          ],
        },
        {
          id: "new-churches",
          icon: "csat",
          value: "125 churches",
          labelSpans: [
            { text: "created by people who couldn’t find theirs (17 responding)" },
          ],
          detailTitle: "125 new churches created from “Don’t see your church?”",
          detailSummary:
            "Of the 616 people who reached “Don’t see your church?”, enrollments created 125 new churches—turning a former dead end into an acquisition doorway.",
          detailHighlights: [
            "616 people reached the “Don’t see your church?” doorway",
            "35 new churches active; 17 already responding to family needs",
            "Piloted Point-of-Care approval with 6 churches (7/7 task completion)",
          ],
        },
      ],
      blocks: [
        {
          type: "paragraph",
          spans: [
            {
              text: "The dashboard reached beta in September 2025; onboarding reached GA in March 2026, after I left. Without a control group, these are year-over-year comparisons rather than a controlled experiment.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            { text: "Self-serve onboarding completion rose from " },
            { text: "~60% to 74–78%", bold: true },
            {
              text: " within a week, and every month beat the same month a year earlier. Of people who reach the first question, ",
            },
            { text: "84%", bold: true },
            {
              text: " finish. Of the 616 people who reached “Don’t see your church?”, enrollments created ",
            },
            { text: "125 churches", bold: true },
            { text: "; 35 are active, and " },
            { text: "17", bold: true },
            { text: " have already responded." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "First-month app use among new church responders rose from ",
            },
            { text: "18% to 34%", bold: true },
            { text: " (835 to 1,751 people), then reached " },
            { text: "47%", bold: true },
            {
              text: " in August 2026 after a Google sign-in fix. Church responders gained ",
            },
            { text: "16 points", bold: true },
            { text: " to other new users’ 5." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "Responders who finished 5–6 checklist steps responded within 90 days at ",
            },
            { text: "22%", bold: true },
            { text: ", versus " },
            { text: "4.5%", bold: true },
            { text: " with none, and were " },
            { text: "8×", bold: true },
            {
              text: " as likely to respond twice. Overall 90-day response rose from ",
            },
            { text: "20% to 23%", bold: true },
            { text: " (" },
            { text: "25%", bold: true },
            { text: " for December–April cohorts)." },
          ],
        },
      ],
    },

    retro: {
      heading: "People give more freely when they feel knowledgeable and safe",
      takeaways: [
        {
          title: "Make people feel knowledgeable before asking for a big commitment.",
          body: "FAQs beat the checklist because uncertainty, not a lack of nudges, was blocking action.",
        },
        {
          title: "Lowering the learning curve honors people’s desire to give.",
          body: "Newcomers arrived wanting to help; my job was to remove whatever made them feel unqualified.",
        },
        {
          title: "Lower the cost of starting, never at the cost of vulnerable families.",
          body: "CarePortal’s staff were trained in trauma-informed care, and Resource Responders let people act on day one without risking the families they serve.",
        },
      ],
      nextMetrics:
        "7-day new-responder conversion against our 6.16% target, time from signup to first response, and the Resource → Relational promotion rate.",
      quotes: [
        {
          text: "you do a great job at handing off projects to your team and trusting them to do the work",
          attribution: "Senior Developer",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------------
     03 · Design Foundations (Design System, Research Ops & Culture)
     ------------------------------------------------------------------------ */
  {
    slug: "design-culture",
    next: "impact-map",
    title:
      "Leading CarePortal’s Design Foundations: Building a WCAG 2.1 AA Design System, Research Ops, and Design Culture from Scratch",
    summary:
      "Built CarePortal’s first WCAG 2.1 AA design system, continuous discovery practice, and player-coach design culture from scratch—turning multi-year delivery into months.",

    context: {
      heroMedia: {
        alt: "Figma design system variables panel with accessible Iceberg and AA-adjusted CarePortal Orange, component sheet, and FigJam Opportunity Solution Tree",
        label: "Hero · WCAG 2.1 AA Design System & Discovery Foundations",
        ratio: "16/9",
      },
      description:
        "Nobody asked us to build design foundations, but we needed them. We couldn’t build well without real users to test with, handoff and marketing needed a shared language, and as a nonprofit serving vulnerable children and families, we owed people accessible digital and print experiences. Across my tenure, I also acted as hiring manager (job descriptions, 90-day success plans, onboarding), mentored designers, and kept shipping solutions as a player-coach.",
      duration: {
        range: "June 2022 – November 2025",
        detail: "(3 years 6 months)",
        milestones:
          "Design system & accessibility Mid-2023 – April 2024 · Player-coach from June 2024",
      },
      roles: [
        "Founding Product Designer →",
        "Product Design Manager (June 2024)",
      ],
      team: [
        "Co-Founding Designer",
        "VP of Platform Ops",
        "2 Senior Engineers",
        "Product Manager",
        "Product Engineer II",
        "2 Product Designers I mentored",
        "Marketing, Training & Support",
      ],
      tools:
        "Figma • FigJam • Notion • Useberry • Dovetail • ChatGPT • Figma Make • Lovable • Zoom AI",
    },

    problem: {
      eyebrow: "OPPORTUNITY",
      heading: "Two founding designers, zero design infrastructure",
      media: {
        alt: "Before-state collage of pre-2023 platform UI in legacy brand colors, inconsistent one-off buttons, and blank user stories doc",
        label: "Opportunity · Pre-2023 inconsistent UI & missing foundations",
        ratio: "16/9",
      },
      blocks: [
        {
          type: "paragraph",
          spans: [
            {
              text: "I joined as one of two founding designers, and design had nothing to stand on.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "There was no design system, no accessibility standard, no research pipeline, and no user stories or acceptance criteria. User research was an afterthought, squeezed in after decisions were made. Without shared foundations, our core redesign took 2 years 9 months to fully launch.",
            },
          ],
        },
        {
          type: "paragraph",
          bold: true,
          spans: [
            {
              text: "The goal: make good design repeatable, inclusive, and fast, and make it outlast me.",
            },
          ],
        },
      ],
    },

    solution: {
      subsections: [
        {
          category: "Accessibility & System",
          heading: "I turned one certification into an org-wide AA standard",
          media: {
            alt: "Before and after split comparing low-contrast +/- quantity toggles to accessible Tailwind dropdown, Iceberg palette, and AA-adjusted orange swatch",
            label: "Before → After · Accessible Tailwind components & AA-adjusted palette",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Accessibility is trust made visible." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "It also carried legal stakes for us. I found an affordable W3Cx course that fit our nonprofit budget and was certified in January 2024. Then I built a pitch deck and implementation plan for our VP, won the green light, and pushed for engineers to train alongside designers.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "My strongest partners were Engineering and Marketing. Our signature orange carried personal meaning for our Founder and tied CarePortal to its roots, so instead of replacing it, I partnered with Marketing to darken it enough to pass AA, then defined accessible platform, print, and marketing colors around it. I built a Notion accessibility database with training for every department and supported Training and Copy. Once we agreed what AA meant for CarePortal, Engineering ran its own checks and the platform was updated to match.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "For the system, I matched our Figma components to engineering’s stack, Filament and Tailwind, and led a 22-item refactor linking colors, strokes, and radii to variables. Small choices carried big empathy, like swapping tiny +/- toggles for dropdowns keyboard users can reach.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Because engineers trained alongside us and ran their own checks, AA became something they understood, not a rule they followed.",
                },
              ],
            },
          ],
        },
        {
          category: "Discovery",
          heading:
            "Moving user research from an afterthought to a team-wide product practice",
          media: {
            alt: "FigJam Opportunity Solution Tree for Q2 2025 outcome alongside Notion CP Product Central and Useberry test summary",
            label: "Process Artifact · FigJam Opportunity Solution Tree & Research Ops",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Good instincts aren’t evidence." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "I built research operations from scratch, from segments and templates to incentives, often recruiting participants myself. We ran moderated interviews over Zoom and unmoderated tests on platforms like Useberry, before kickoff and across mid- and high-fidelity prototypes. My psychology degree made spotting patterns and observing behavior during interviews second nature.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "In April 2025, CarePortal restructured its product team around Teresa Torres’ continuous discovery and Marty Cagan’s Product Trio. The product team agreed together on a cadence goal: aim for three user interviews a week, and hold at least one even when recruiting was tough. I sat on a trio as its designer and led training and enablement for everyone: interview scripts, coaching, research resources, and keeping every study anchored to our outcomes.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                { text: "It was slow at first. Then the team found its rhythm." },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Research stopped being a phase and became a shared practice, so decisions got faster.",
                },
              ],
            },
          ],
        },
        {
          category: "Leadership",
          heading:
            "Investing in people first and equipping a design team built to last",
          media: {
            alt: "Team growth timeline from June 2024 PDM promotion through hiring, mentorship, promotions, and handcrafted goodie boxes",
            label: "Team Growth Timeline · Mentorship, Hiring & AI Upskilling",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Systems are for people, too." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "As Product Design Manager, I still shipped core features while hiring and training. There was no playbook, so I built one: job descriptions, interview loops, 90-day success plans, onboarding SOPs, weekly meetings, Figma tutorials, and conferences. I handcrafted goodie boxes to celebrate milestones and welcome new hires.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "My Junior Designer pivoted into design from our Field Training & Support (FTS) team with no prior design background. I taught her design principles, Figma, research, synthesis, and prototyping, from shadowing sessions to running them; she became a Product Designer I eight months after joining.",
                },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "I lead people first. I also championed AI upskilling and workflow experimentation, from prompt engineering and vibe coding to using ChatGPT, Figma Make, Lovable, Dovetail, FigJam, Notion, and Zoom AI for research synthesis, documentation, and data analysis.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Visible investment and psychological safety gave my team the confidence to own their work.",
                },
              ],
            },
          ],
        },
      ],
    },

    impact: {
      heading: "Good design became repeatable, and it outlasted me",
      stats: [
        {
          id: "wcag-standard",
          icon: "completion",
          value: "WCAG 2.1 AA",
          labelSpans: [
            { text: "defined with Engineering and rolled out across the platform" },
          ],
          detailTitle: "WCAG 2.1 AA rolled out across the platform",
          detailSummary:
            "Partnered with Engineering and Marketing to define what AA meant for CarePortal, darken the signature orange to pass AA, align Figma to Filament/Tailwind variables, and update existing features including Browse Requests and the Impact Map.",
          detailHighlights: [
            "22-item Figma variable refactor linking colors, strokes, and radii",
            "Engineering trained alongside Design and ran their own AA checks",
            "Figma became the vetted source of truth for handoff",
          ],
        },
        {
          id: "four-teams",
          icon: "growth",
          value: "1 cert → 4 teams",
          labelSpans: [
            { text: "adopting accessibility: Design, Engineering, Marketing, Training" },
          ],
          detailTitle: "1 W3Cx certification → 4 departments adopting accessibility",
          detailSummary:
            "After earning W3Cx certification in January 2024, I pitched an org-wide implementation plan, built a Notion accessibility database, and enabled Design, Engineering, Marketing, and Training.",
          detailHighlights: [
            "Accessible platform, print, and marketing color palette",
            "Department-specific training in a shared Notion database",
            "Continuous discovery cadence adopted across Product Trios",
          ],
        },
        {
          id: "mentorship-speed",
          icon: "csat",
          value: "8 months",
          labelSpans: [
            { text: "Junior → Product Designer I under my mentorship" },
          ],
          detailTitle: "Junior → Product Designer I in 8 months + faster delivery",
          detailSummary:
            "Mentored a Junior Designer pivoting from Field Training & Support to Product Designer I in 8 months (later promoted again), while shared foundations helped the Responder Dashboard reach beta in 3 months.",
          detailHighlights: [
            "Core redesign: 2 yrs 9 mos → Responder Dashboard: 3 mos to beta",
            "Onboarding: ~9 mos to full launch on the new foundations",
            "Playbook built: JDs, interview loops, 90-day plans, onboarding SOPs",
          ],
        },
      ],
      blocks: [
        {
          type: "paragraph",
          spans: [
            {
              text: "The foundations turned years into months. The core redesign took 2 years 9 months to full launch (",
            },
            { text: "Case Study 01", href: "/work/carepotal-core-experience" },
            {
              text: "). On the new foundations, the Responder Dashboard reached beta in 3 months, and onboarding reached full launch in about 9 months, after I left (",
            },
            { text: "Case Study 02", href: "/work/onboarding-responder-dashboard" },
            { text: ")." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "The platform was updated to WCAG 2.1 AA, and I led updating existing features—including Browse Requests and the Impact Map—to match our new WCAG 2.1 AA standard. Engineering, Marketing, and Training adopted accessibility, and Figma became the vetted source of truth for handoff.",
            },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "By the time I left, ongoing user research was routine across the product team, and my former Junior Designer has since been promoted again.",
            },
          ],
        },
      ],
    },

    retro: {
      heading: "Systems are user experience for the people you work with",
      takeaways: [
        {
          title: "Design is UX for teammates, too.",
          body: "A design system, an accessibility database, and an interview script are products; engineers, marketers, and trainers are their users. When those tools fit how teammates work, adoption follows.",
        },
        {
          title: "Build systems that outlast you.",
          body: "My goal was never to be the bottleneck. I documented, trained, and handed off so the team could run research, accessibility, and the system without me.",
        },
      ],
      nextMetrics:
        "Migrating and enhancing the design system with AI, ongoing accessibility assessment, and time to market (kickoff → beta → full launch).",
      quotes: [
        {
          text: "I’ve never had a manager like you that truly mentored me and I can lean on in that way. So I’m really really grateful for you and for that. You do it so well.",
          attribution: "Product Designer",
        },
        {
          text: "It’s very evident that you care deeply about the work doing it with excellence, your team, and me. I’m so grateful for you.",
          attribution: "Product Designer",
        },
        {
          text: "Your work in process formulation and the innovative redesign of our platform have been pivotal to our improvement. Your ability to drive change and improve our operations has been remarkable.",
          attribution: "VP of Platform Ops",
        },
      ],
    },
  },

  /* ------------------------------------------------------------------------
     04 · Impact Map
     ------------------------------------------------------------------------ */
  {
    slug: "impact-map",
    next: "carepotal-core-experience",
    title:
      "Visualizing Live Impact for Partner Acquisition: An Interactive Storytelling Map Supporting Growth (2,835 → 7,844 Response Teams, 2022–2025)",
    summary:
      "Designed CarePortal’s flagship interactive storytelling map surfacing $215M+ in live economic impact and 566,000+ children served, still featured in CarePortal’s explainer video 3+ years later.",

    context: {
      heroMedia: {
        src: "/work/impact-map/desktop-impact-map.jpg",
        alt: "Desktop CarePortal Impact Map showing live national activity pins, recent-activity sidebar, and network totals",
        label: "Hero · Desktop Impact Map (Activity & Network views)",
        ratio: "16/9",
        fit: "contain",
      },
      description:
        "One of my first CarePortal projects, requested by the Founder as a public marketing and partner-acquisition asset. CarePortal leaders, church leaders, and Marketing needed a way to teach people about CarePortal, attract new partners, and visually share local impact with their teams.",
      duration: {
        range: "September 2022 – January 2023",
        detail: "(Design: Sep–Nov 2022)",
        milestones: "Launch: Jan 2023 · WCAG 2.1 AA Update: 2023–24",
      },
      roles: ["Founding Product Designer"],
      roleSummary:
        "Co-led research and design with my Co-Founding Designer, from discovery through developer specs.",
      links: [
        {
          label: "How CarePortal Works (3 min explainer video)",
          href: "https://www.youtube.com/watch?v=eH_Hrv-YZE8&t=3s",
        },
      ],
      team: [
        "Co-Founding Designer",
        "Founder & President",
        "Head of Product (now VP of Platform Ops)",
        "2 Senior Engineers",
        "Marketing",
      ],
      tools: "Figma • FigJam",
    },

    problem: {
      eyebrow: "PROBLEM",
      heading:
        "Leaders were pitching a life-changing mission with scattered stats and hand-built infographics",
      media: {
        src: "/work/impact-map/legacy-map-children-served.jpg",
        alt: "Legacy CarePortal map showing dense, slow-loading data view before the redesign",
        label: "Problem · Legacy map & partner pitch friction",
        ratio: "16/9",
      },
      blocks: [
        {
          type: "paragraph",
          spans: [{ text: "Every new partner starts with a story someone tells well." }],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "Regional managers (our persona “Sally”) win over churches and agencies through presentations. Outreach leaders (“Kyle”) rally their congregations. Both pulled numbers from across CarePortal and built infographics by hand. The old map’s slow tech made CarePortal look unreliable to new partners.",
            },
          ],
        },
        {
          type: "paragraph",
          bold: true,
          spans: [
            {
              text: "The goal: give leaders a living, credible way to show what care looks like in their community.",
            },
          ],
        },
      ],
    },

    solution: {
      subsections: [
        {
          category: "The Insight",
          heading:
            "Leaders didn’t need more data; they needed a story they could pitch",
          media: {
            src: "/work/impact-map/desktop-discovery-sketches.jpg",
            alt: "Early desktop discovery sketches and synthesis exploring how leaders pitch CarePortal",
            label: "Research & Discovery · I-Statements synthesis & early sketches",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "From day one, this was a storytelling tool." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Our Founder brought it to my Co-Founding Designer and me as a marketing asset for winning partnerships and showing impact at a glance. The biggest of our 11 “I” statement clusters, 17 of 39 notes, was ",
                },
                {
                  text: "“This is how I pitch CarePortal to new churches.”",
                  bold: true,
                },
                {
                  text: " Leaders also said the old map had “too much going on”; they wanted it crisp enough to spark curiosity. Across 5 rounds, we ran 18 usability studies on 7 prototypes.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "So we designed a calm, story-first map a presenter could narrate and a newcomer could follow.",
                },
              ],
            },
          ],
        },
        {
          category: "Two Views",
          heading:
            "Splitting “what’s happening now” from “what we’ve built”",
          media: {
            src: "/work/impact-map/legacy-map.jpg",
            alt: "Comparison between legacy map view and the redesigned Live Activity and Impact Network views",
            label: "Two Views · Live (Activity) vs. Impact (Network)",
            ratio: "16/9",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [{ text: "Momentum and pride are different emotions." }],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Discovery planned three views; we shipped two, each carrying one feeling (now labeled Activity & Network):",
                },
              ],
            },
            {
              type: "bullets",
              items: [
                [
                  { text: "Live view (now Activity):", bold: true },
                  {
                    text: " pins for requests, churches, agencies, and more appear beside a recent-activity sidebar. Care feels alive and urgent.",
                  },
                ],
                [
                  { text: "Impact view (now Network):", bold: true },
                  {
                    text: " cumulative children served, economic impact, and response teams, trending upward. Years of small acts become one proud number.",
                  },
                ],
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                {
                  text: "Two views lowered cognitive load and gave presenters a natural arc: here’s what’s happening, and here’s what it adds up to.",
                },
              ],
            },
          ],
        },
        {
          category: "Dead Ends → Invitations",
          heading: "An empty county became a reason to enroll",
          media: {
            src: "/work/impact-map/mobile-impact-map.png",
            alt: "Mobile Impact Map view showing clear progressive disclosure and county-level exploration",
            label: "Interactive Flow · Inactive county invitation & first-time orientation",
            ratio: "16/9",
            fit: "contain",
          },
          blocks: [
            {
              type: "paragraph",
              spans: [
                { text: "Empty space can read as failure or as opportunity." },
              ],
            },
            {
              type: "paragraph",
              spans: [
                {
                  text: "Clicking a county without CarePortal could have been a dead end. Instead, a friendly alert (“Uh-oh… not currently enrolled”) points to how a church can get started. First-time info screens orient untrained visitors through progressive disclosure.",
                },
              ],
            },
            {
              type: "paragraph",
              bold: true,
              spans: [
                { text: "Every gap on the map became an invitation to join." },
              ],
            },
          ],
        },
      ],
    },

    impact: {
      heading: "The map became CarePortal’s front-door proof point for partners",
      stats: [
        {
          id: "response-teams",
          icon: "growth",
          value: "2,835 → 7,844",
          labelSpans: [
            { text: "cumulative response teams (2022 baseline → 2025)" },
          ],
          detailTitle: "2,835 → 7,844 cumulative response teams (2022–2025)",
          detailSummary:
            "While the map served as CarePortal’s front-facing pitch tool alongside field expansion, press, and funding partnerships, annual response teams added rose from 852 (2022) to 1,408 (2023) to 1,932 (2025).",
          detailHighlights: [
            "Annual teams added: 852 (2022) → 1,408 (2023) → 1,932 (2025)",
            "Enablement context · no click-to-enroll tracking",
            "Replaced hand-built infographics for regional pitch meetings",
          ],
          media: {
            src: "/work/impact-map/desktop-impact-map.jpg",
            alt: "CarePortal Impact Map national view",
            label: "Impact Map national view",
          },
        },
        {
          id: "economic-impact",
          icon: "completion",
          value: "$215M+ impact",
          labelSpans: [
            { text: "and 566,000+ children served surfaced live all-time" },
          ],
          detailTitle: "$215M+ economic impact & 566,000+ children served",
          detailSummary:
            "Surfaced live across active states and counties in the Network view, turning years of local generosity into an always-current proof point without rebuilding a single slide.",
          detailHighlights: [
            "$215,166,922+ all-time economic impact surfaced live",
            "566,699+ children served across active states and counties",
            "Updated to meet CarePortal’s WCAG 2.1 AA standard in 2023–24",
          ],
        },
        {
          id: "flagship-visual",
          icon: "csat",
          value: "3+ years live",
          labelSpans: [
            { text: "flagship marketing visual, featured in “How CarePortal Works”" },
          ],
          detailTitle: "Still CarePortal’s flagship marketing visual 3+ years later",
          detailSummary:
            "Featured in the opening seconds of CarePortal’s March 2025 promotional explainer video (“How CarePortal Works (3 min)”), and its map components laid the groundwork for Browse Requests.",
          detailHighlights: [
            "Opened CarePortal’s March 2025 official explainer video",
            "5 usability rounds · 18 studies across 7 prototypes",
            "Map components directly informed Browse Requests in MRE",
          ],
        },
      ],
      blocks: [
        {
          type: "paragraph",
          spans: [
            {
              text: "Since January 2023, leaders and Marketing can show live local need and cumulative impact in one place. The map now surfaces ",
            },
            { text: "$215M+", bold: true },
            { text: " in all-time economic impact and " },
            { text: "566,000+", bold: true },
            { text: " children served." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "We had no click-to-enroll tracking, and the map ran alongside field expansion, press, and funding partnerships, so I credit it as support, not cause. During that time, annual response teams added rose from ",
            },
            { text: "852 to 1,932", bold: true },
            { text: ", reaching " },
            { text: "7,844", bold: true },
            { text: " cumulative by 2025." },
          ],
        },
        {
          type: "paragraph",
          spans: [
            {
              text: "More than three years later, it’s still CarePortal’s flagship marketing visual, featured in the opening seconds of its March 2025 explainer video, ",
            },
            {
              text: "“How CarePortal Works (3 min)”",
              href: "https://www.youtube.com/watch?v=eH_Hrv-YZE8&t=3s",
            },
            {
              text: ". Our map components laid groundwork for Browse Requests, and I later led updating the map to meet our WCAG 2.1 AA standard.",
            },
          ],
        },
      ],
    },

    retro: {
      heading: "Design for the room, and build assets that endure",
      takeaways: [
        {
          title: "Design for both the person presenting and the person listening.",
          body: "A story only lands if both can follow it.",
        },
        {
          title: "Clarity builds assets that last.",
          body: "Because the map tells one clear story, it’s still CarePortal’s front-door proof point 3+ years later, in pitches, marketing, and its official explainer video.",
        },
      ],
      nextMetrics:
        "Inactive-county enrollment click-through, map-to-signup conversion, and how often leaders use the map in presentations.",
      quotes: [
        {
          text: "You have a particular gifting that allows you to gather your thoughts and deliver the message in a way that comes off simple and easy to understand",
          attribution: "VP of Platform Ops",
        },
        {
          text: "having a designer makes our lives so much easier",
          attribution: "Senior Developer",
        },
      ],
    },
  },
];

const SLUG_ALIASES: Record<string, string> = {
  "careportal-core-experience": "carepotal-core-experience",
};

export function getCaseStudy(slug: string) {
  const canonical = SLUG_ALIASES[slug] ?? slug;
  return CASE_STUDY_CONTENT.find((c) => c.slug === canonical);
}
