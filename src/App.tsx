import React, { useEffect, useMemo, useRef, useState } from "react";

type Locale = "zh-TW" | "zh-CN" | "en" | "ja" | "ko" | "es" | "de" | "fr";

type RichListItem = {
  title: string;
  summary: string;
  points: string[];
};


const pixelHeadingStyle: React.CSSProperties = {
  fontFamily: '"Courier New", "Lucida Console", monospace',
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};

const pixelWordmarkStyle: React.CSSProperties = {
  fontFamily: '"Courier New", "Lucida Console", monospace',
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

const retroSurfaceStyle: React.CSSProperties = {
  borderRadius: "0.68rem",
  boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 3px 3px 0 rgba(100,121,201,0.10)",
};

const retroButtonStyle: React.CSSProperties = {
  borderRadius: "0.6rem",
  boxShadow: "0 0 0 1px rgba(255,255,255,0.06) inset, 3px 3px 0 rgba(100,121,201,0.12)",
};

export default function AutomnAiLandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeSection, setActiveSection] = useState<string>("about");
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const localeMenuRef = useRef<HTMLDivElement | null>(null);

  const t = useMemo(() => {
    const base = {
      logoWordmark: "AUTOMN.AI",
      contactEmail: "hello@automn.ai",
      linkedinName: "August Lai",
      brandTag: "Applied AI Studio",
      localeLabel: "Language",
      nav: {
        about: "About",
        industry: "Industries",
        solutions: "Solutions",
        work: "Work",
        demos: "Demos",
        process: "Process",
        contact: "Contact",
        cta: "Start a conversation",
      },
      hero: {
        eyebrow: "Product strategy · workflow systems · chatbot experiences",
        builtFor: "Built for practical AI execution",
        title:
          "Turn complex AI capability into products, workflows, and service systems teams can actually rely on.",
        desc:
          "automn.ai is less about showing what AI can do in theory, and more about shaping it into something teams can operate, clients can feel, and organizations can maintain over time.",
        primary: "Explore case studies",
        secondary: "View demo concepts",
        studioSignal: "Studio signal",
        liveSnapshot: "Live capability snapshot",
        active: "Active",
        aiLayers: "Applied AI layers",
      },
      stats: [
        {
          value: "AI",
          label:
            "Applied across products, workflows, and operational use cases instead of isolated gimmicks.",
        },
        {
          value: "0→1",
          label:
            "From early idea framing and requirements shaping to prototype direction and solution narrative.",
        },
        {
          value: "Cross-functional",
          label:
            "Built for alignment across product, engineering, design, operations, and client-facing roles.",
        },
      ],
      about: {
        eyebrow: "About automn.ai",
        title:
          "An applied AI studio built around products, systems, and practical execution.",
        paragraphs: [
          "automn.ai turns AI research and experimentation into product concepts, workflow systems, internal tools, chat experiences, and solution narratives that can actually be demonstrated and implemented.",
          "The focus is not only on what AI can generate, but on how it fits into real team behavior, real business constraints, and product experiences that people will trust enough to use.",
          "Instead of treating AI as a fashionable feature, automn.ai treats it as a design and execution problem: where the friction is, what type of intelligence is genuinely useful, and what makes a solution viable beyond a demo.",
        ],
      },
      pillars: [
        {
          title: "AI Product Prototypes",
          summary:
            "Turn early ideas into product directions that can be understood, demonstrated, and validated.",
          points: [
            "Shape vague concepts into clearer user value, MVP boundaries, and interaction patterns.",
            "Produce demos and product narratives that make cross-functional alignment easier.",
            "Focus not only on model capability, but on whether the result feels useful, credible, and extendable.",
          ],
        },
        {
          title: "Workflow Systems",
          summary:
            "Design practical AI workflows for internal operations and cross-team execution.",
          points: [
            "Convert repetitive organizing, summarizing, relaying, and tracking work into more structured systems.",
            "Common scenarios include meeting follow-up, knowledge access, service support, task coordination, and reporting.",
            "Designed with accountability, permissions, traceability, and human-in-the-loop logic in mind.",
          ],
        },
        {
          title: "Solution Design",
          summary:
            "Connect business goals, user journeys, and technical feasibility into something executable.",
          points: [
            "Clarify process pain points and organizational constraints before assigning AI a role.",
            "Present solutions in a scoped, defensible, and implementation-aware way.",
            "Outputs can include workflow maps, prototype scope, implementation direction, and risk notes.",
          ],
        },
      ],
      industry: {
        eyebrow: "Industry scenarios",
        title: "Where applied AI creates measurable operating value.",
        desc:
          "automn.ai is most valuable in businesses where work is distributed across people, context lives in too many places, and service quality depends on keeping decisions, timing, and communication aligned. The purpose is not to introduce one more AI layer for its own sake, but to make important work easier to track, coordinate, and deliver well.",
        items: [
          {
            title: "IT services providers",
            summary:
              "In multi-client delivery environments, the real challenge is often not technical capability alone, but keeping issues, requests, and project context coherent across teams.",
            points: [
              "Consolidate change requests, bug reports, meeting notes, delivery materials, and client history into a clearer working thread.",
              "Reduce the time lost between receiving feedback, setting priorities, and deciding what needs to happen next.",
              "Give delivery teams faster access to relevant context when incidents, revisions, or delays appear.",
            ],
          },
          {
            title: "Private and high-touch travel services",
            summary:
              "Premium travel operations depend on coordination under constant change. What matters is not just information, but whether everyone sees the right version at the right moment.",
            points: [
              "Capture request changes, itinerary updates, traveler preferences, and urgent exceptions without losing context across channels.",
              "Turn those changes into usable operating signals for drivers, hotels, local partners, and internal coordinators.",
              "Protect service quality in environments where personalization can easily break down through manual relaying.",
            ],
          },
          {
            title: "Investment and wealth advisory teams",
            summary:
              "Advisory work is built on trust, continuity, and judgment. AI is most helpful when it supports those qualities instead of flattening them.",
            points: [
              "Organize client goals, preferences, risk profile, and interaction history in a way that supports continuity and discretion.",
              "Help advisors work from stronger context without replacing the human side of the relationship.",
              "Reduce dependence on scattered notes and memory in long-term client service.",
            ],
          },
          {
            title: "Luxury brand agencies and trading operators",
            summary:
              "Brand, inventory, campaign, and procurement work becomes difficult when decision context is fragmented across many conversations and systems.",
            points: [
              "Bring together brand communication, purchasing cycles, local marketing, inventory movement, events, and shipping coordination in one clearer operational view.",
              "Help teams identify timing-sensitive issues, summarize what matters, and keep decisions tied to live context.",
              "Make high-touch commercial work more manageable without stripping away the nuance premium brands rely on.",
            ],
          },
          {
            title: "Creator and influencer assistants",
            summary:
              "For creators, operational complexity grows quickly once content, schedules, campaigns, approvals, and brand relationships all need active management.",
            points: [
              "Keep assets, drafts, campaign requirements, publishing plans, and private schedules in a structure that is easier to work from.",
              "Support sponsorship triage, partner replies, delivery tracking, and collaboration follow-through with less manual juggling.",
              "Give small teams a steadier operating layer while preserving creator control and judgment.",
            ],
          },
          {
            title: "Real estate and premium brokerage teams",
            summary:
              "High-value brokerage work depends on timing, detail, and disciplined follow-up. AI helps most when it keeps that context intact throughout a long sales cycle.",
            points: [
              "Pull listing details, client needs, viewing notes, owner responses, and contract milestones into a cleaner working view.",
              "Help advisors track budget, preference, decision pace, and next follow-up without losing relationship context.",
              "Support a more reliable service model in businesses where trust and timing directly affect outcomes.",
            ],
          },
        ],
      },
      solutions: {
        eyebrow: "What this can solve",
        title:
          "AI tools designed to fit the way teams actually work.",
        desc:
          "A useful AI system does not live in isolation. It needs to reduce friction inside an existing workflow, improve execution quality, and help people move faster without losing judgment or context. That can take the form of an internal assistant, a better customer-facing interaction, or a workflow layer that turns unclear inputs into clearer action.",
        items: [
          {
            title: "Internal AI Assistants",
            summary:
              "Best suited for teams that need faster access to context, more consistent internal support, and less repeated explanation in daily work.",
            points: [
              "Useful for knowledge lookup, SOP guidance, meeting follow-up, internal support, and complex case handling.",
              "Designed around how a specific team operates rather than generic Q&A behavior.",
              "Can be structured with permissions, source grounding, and response patterns that make the system easier to trust.",
            ],
          },
          {
            title: "Workflow Automation",
            summary:
              "Most effective when used to remove coordination drag from repetitive work rather than automate everything indiscriminately.",
            points: [
              "Typical inputs include documents, transcripts, forms, customer messages, and internal records.",
              "Typical outputs include summaries, action items, ownership mapping, reports, and follow-up prompts.",
              "The value comes from making execution cleaner and more reliable, not from forcing full automation where it does not belong.",
            ],
          },
          {
            title: "Customer-facing Chat Experiences",
            summary:
              "Customer-facing AI works when it feels guided, credible, and aligned with the brand—not merely fast at responding.",
            points: [
              "Useful for onboarding, product guidance, support, membership interaction, and service intake.",
              "Helps narrow what the user needs and move them toward a clearer next step.",
              "Interaction design, tone, and pacing matter as much as raw output quality when trust is part of the experience.",
            ],
          },
          {
            title: "AI Product Discovery",
            summary:
              "Early-stage AI ideas need shape and boundaries before they need scale. The goal is to turn promising directions into something teams can evaluate realistically.",
            points: [
              "Clarify use cases, target users, MVP scope, integration needs, and major risks before teams overbuild too early.",
              "Translate rough concepts into product directions people can discuss, align around, and begin with confidence.",
              "Especially useful for early product work, internal incubation, and new service exploration.",
            ],
          },
        ],
      },
      work: {
        eyebrow: "Selected work",
        title:
          "Examples of how AI becomes clearer, more useful, and easier to execute around.",
        desc:
          "These are not generic AI showcase pieces. They represent the kind of product and workflow problems automn.ai is built to work on: situations where teams need stronger structure, faster clarity, and a more realistic path from idea to implementation.",
        problem: "Problem",
        solution: "Solution",
        impact: "Potential value",
        detailsLabel: "What this demonstrates",
        items: [
          {
            number: "01",
            title: "AI Knowledge Assistant for Internal Teams",
            problem:
              "Teams lose time searching across scattered documents, repeating the same explanations, and reconstructing context from memory.",
            solution:
              "A structured knowledge assistant built around curated documentation, retrieval logic, and response patterns that favor clarity and traceability.",
            impact:
              "Faster onboarding, fewer repeated questions, and a more consistent internal knowledge experience across teams.",
            details: [
              "Well suited for cross-functional FAQs, product explanation, process standards, and decision history.",
              "Can include source references, suggested follow-up questions, and structured answer formatting.",
              "Especially useful in growing organizations where knowledge is spread across people and tools.",
            ],
          },
          {
            number: "02",
            title: "Product Discovery Copilot",
            problem:
              "Promising ideas often stall before they become clear requirements, realistic MVP scope, and material a team can actually plan around.",
            solution:
              "A guided copilot that turns early ideas into structured briefs, scope suggestions, implementation considerations, and risk notes.",
            impact:
              "Sharper product thinking, faster team alignment, and stronger momentum from concept to execution.",
            details: [
              "Useful for innovation proposals, internal tool incubation, and new service exploration.",
              "Helps teams clarify users, value, and constraints much earlier in the process.",
              "Improves framing quality rather than just producing cleaner documents.",
            ],
          },
          {
            number: "03",
            title: "Workflow Copilot for Meetings & Action Tracking",
            problem:
              "Meeting outcomes often disappear into chat threads and fragmented notes, leaving ownership and next steps unclear.",
            solution:
              "A workflow assistant that turns notes or transcripts into summaries, decisions, action items, owners, and suggested next actions.",
            impact:
              "Better follow-through, clearer execution, and less coordination overhead after important conversations.",
            details: [
              "Can extend to weekly syncs, client calls, requirements interviews, and planning sessions.",
              "Fits naturally with task systems, documentation layers, and shared knowledge environments.",
              "Particularly helpful for teams dealing with information overload and cross-functional coordination.",
            ],
          },
        ],
      },
      demos: {
        eyebrow: "Interactive directions",
        title: "Focused demos that explain the value quickly.",
        desc:
          "A strong demo should do more than prove a model works. It should reveal the workflow, make the user benefit obvious, and show where the system fits in a real operating context. The concepts below are chosen with that standard in mind.",
        note:
          "Recommended first demos: an internal knowledge bot, a product discovery copilot, and a workflow assistant that turns raw notes into structured actions.",
        items: [
          {
            title: "Knowledge Bot",
            summary:
              "A chatbot experience for answering questions from structured documents, service notes, FAQs, or internal references.",
            points: [
              "Useful for showing knowledge retrieval, source reference behavior, and follow-up guidance.",
              "Can be demonstrated with simulated data from different teams or operating contexts.",
              "Makes enterprise-oriented value legible very quickly.",
            ],
          },
          {
            title: "Product Discovery Bot",
            summary:
              "A guided assistant that helps turn business ideas into clearer problem statements, MVP scope, and planning artifacts.",
            points: [
              "Good for requirement clarification, scope shaping, and early risk prompting.",
              "Lets visitors input an idea and immediately see how the system structures it.",
              "A strong way to demonstrate product thinking and solution framing—not only generation quality.",
            ],
          },
          {
            title: "Workflow Copilot",
            summary:
              "A task-oriented demo that turns raw inputs such as meeting notes into structured outputs and next-step suggestions.",
            points: [
              "Shows the transition from unstructured information to execution-ready structure.",
              "Can simulate realistic workflows for PMs, operators, consultants, or service teams.",
              "Makes the value of workflow automation feel immediate and concrete.",
            ],
          },
        ],
      },
      process: {
        eyebrow: "How it works",
        title: "A process built to move from ambiguity to something real.",
        desc:
          "Good AI work is rarely just about model output. It requires a structured view of the user, the workflow, the business value, and the conditions needed for a solution to be trusted beyond the prototype stage.",
        items: [
          {
            step: "01",
            title: "Clarify the problem",
            desc:
              "Define the user, workflow, friction points, and the business reason this should exist.",
          },
          {
            step: "02",
            title: "Map the AI opportunity",
            desc:
              "Identify where summarization, retrieval, generation, classification, or guided reasoning creates real leverage.",
          },
          {
            step: "03",
            title: "Prototype the experience",
            desc:
              "Shape the solution into a chatbot, internal tool, assistant workflow, or integrated concept stakeholders can actually react to.",
          },
          {
            step: "04",
            title: "Validate for real use",
            desc:
              "Evaluate usefulness, tolerable risk, workflow fit, and maintenance burden so the result is more than a polished concept.",
          },
        ],
      },
      principles: {
        eyebrow: "Design principles",
        title:
          "Not just impressive — deliverable, maintainable, and credible in real operations.",
        items: [
          "Start from real workflow friction, not AI hype.",
          "Prototype quickly, but structure for practical adoption.",
          "Design around user clarity, not just model capability.",
          "Bridge product value with technical realism.",
          "Treat explainability and maintainability as product features.",
        ],
      },
      founder: {
        eyebrow: "Founder perspective",
        title:
          "Built for teams that need both product judgment and technical direction.",
        desc:
          "automn.ai reflects a way of working at the intersection of software, product strategy, startup execution, and applied AI. The role is not only to surface ideas, but to make them clearer, more usable, and more realistic to build.",
        label: "Built for",
        items: [
          "AI-native startups",
          "Product teams",
          "Internal innovation groups",
          "Solution-focused operators",
        ],
      },
      contact: {
        eyebrow: "Contact",
        title: "Interested in building practical AI products or workflows?",
        desc:
          "automn.ai is built for conversations about useful systems, better operating flow, and product-ready execution. Whether the need is early product framing, internal workflow design, or a stronger applied AI showcase, the goal is the same: make the work more usable, more credible, and more real.",
        email: "Email",
        linkedin: "LinkedIn",
        focus: "Focus",
        focusText:
          "Applied AI products · workflow systems · internal tools · chatbot experiences · solution prototyping",
        button: "Reach out",
      },
    };

    const localized: Record<Locale, typeof base> = {
      en: base,
      "zh-TW": {
        ...base,
        localeLabel: "語系",
        nav: {
          about: "關於",
          industry: "產業案例",
          solutions: "解決方案",
          work: "案例",
          demos: "展示",
          process: "流程",
          contact: "聯絡",
          cta: "開始對話",
        },
        hero: {
          ...base.hero,
          eyebrow: "產品策略 · 工作流程系統 · 對話式體驗",
          builtFor: "為可落地的 AI 應用而設計",
          title: "把複雜的 AI 能力，整理成團隊真正用得上的產品、流程與服務系統。",
          desc: "automn.ai 在意的不是『AI 可以做出什麼展示』，而是『做完之後，團隊是否真的會用、客戶是否真的感受到價值』。從產品概念到內部工具與流程設計，都以可落地、可維運與可交付為前提。",
          primary: "查看案例",
          secondary: "查看 Demo 概念",
          studioSignal: "能力概覽",
          liveSnapshot: "目前重點",
          active: "運作中",
          aiLayers: "Applied AI Layers",
        },
        stats: [
          { value: "AI", label: "不是把 AI 當成噱頭功能，而是放進產品、服務與日常營運流程裡。" },
          { value: "0→1", label: "從需求整理、產品 framing、原型到 solution 敘事，都能快速形成可討論的成果。" },
          { value: "跨職能", label: "同時考慮產品、工程、設計、營運與對外溝通，讓方案更容易被真正採用。" },
        ],
        about: {
          eyebrow: "關於 automn.ai",
          title: "一個圍繞產品、系統與實際執行而建立的 Applied AI Studio。",
          paragraphs: [
            "automn.ai 想做的，不只是把 AI 套進某個功能，而是把研究、實驗與工作現場真正接起來。成果可以是產品概念、工作流程系統、內部工具、聊天體驗，或是一套能被展示、評估、逐步落地的 solution narrative。",
            "重點不只在模型輸出夠不夠厲害，而在於這個東西放進團隊之後，是否能減少摩擦、讓使用者更容易理解，也讓組織願意持續維運。",
            "因此 automn.ai 更像是一種工作方法：先看清楚流程裡真正卡住的地方，再決定 AI 應該扮演什麼角色、以什麼形式出現，最後再把它整理成可交付的產品或系統。",
          ],
        },
        industry: {
          eyebrow: "產業落地情境",
          title: "AI 真正發揮價值的地方，往往在營運現場。",
          desc: "automn.ai 最適合用在那種資訊分散、責任跨人流動、服務品質又高度依賴協作的環境。重點不是多放一個 AI 工具，而是讓原本複雜的工作更容易追蹤、交接與穩定執行。",
          items: [
            {
              title: "IT 服務提供公司",
              summary: "對多客戶、多專案並行的交付團隊來說，真正困難的通常不是技術本身，而是如何讓需求、問題與脈絡始終保持清楚。",
              points: [
                "把需求變更、bug 回報、會議紀錄、交付文件與客戶往來整合在同一條工作脈絡中。",
                "幫團隊更快回應、重新排序修正優先序，減少 follow-up 掉在不同人與不同工具之間的情況。",
                "當問題發生時，也能更快拉出相關背景、依賴關係與下一步處理方向。",
              ],
            },
            {
              title: "私人旅遊與高端旅遊服務",
              summary: "在高端旅遊服務裡，真正困難的往往不是資訊本身，而是在需求持續變動時，如何讓每個環節仍然保持一致。",
              points: [
                "集中旅客更新、偏好調整、例外需求與臨時狀況，避免資訊散落在多個窗口。",
                "把變動轉成司機、飯店、地接與內部協調人員都能立即理解的工作訊號。",
                "降低因高度客製服務過度依賴記憶與人工轉述而帶來的落差。",
              ],
            },
            {
              title: "投資理財服務團隊",
              summary: "顧問式理財服務依賴信任、記憶與長期連續性。AI 最適合做的，是幫這種關係保留品質，而不是取代人本身。",
              points: [
                "整理客戶背景、需求、風險偏好與互動脈絡，讓服務延續性更穩定。",
                "讓理專的判斷建立在更完整的工作上下文上，而不是零散筆記與個人印象。",
                "把原本脆弱的記憶型服務，轉成更安全、可持續的運作方式。",
              ],
            },
            {
              title: "精品代理與貿易商",
              summary: "品牌、庫存、活動、採購與行銷工作容易失控，通常不是因為事情太多，而是因為脈絡分散在太多線上。",
              points: [
                "把品牌溝通、採購節奏、本地行銷、庫存流動、活動安排與出貨協調整成較清楚的工作流。",
                "協助團隊快速抓出重點、注意時間敏感的問題，並把判斷建立在當前脈絡上。",
                "在保留精品產業細節感的前提下，讓營運更容易管理。",
              ],
            },
            {
              title: "自媒體與 Influencer 助手",
              summary: "對創作者來說，困難的從來不只是產內容，而是如何在不失去主導權的情況下管理素材、行程、合作與商業決策。",
              points: [
                "把影音素材、文案草稿、合作需求、發佈節奏與私人行程整理成更能使用的結構。",
                "協助處理品牌合作分流、回覆、交付追蹤與後續協作。",
                "讓小型團隊也能有比較穩定的工作系統，同時保留創作者本人的掌控感。",
              ],
            },
            {
              title: "房地產與高單價仲介團隊",
              summary: "高單價仲介業務非常吃時間、細節與後續跟進。AI 最有用的地方，是在長週期流程中幫你留住脈絡。",
              points: [
                "把物件資訊、客戶需求、帶看紀錄、屋主回覆與合約節點整理成更清楚的工作視圖。",
                "協助顧問掌握預算、偏好、決策速度與下一步 follow-up，不讓關係上下文斷掉。",
                "支撐一種更穩定、更顧問式的服務方式，特別適合信任和 timing 直接影響結果的銷售環境。",
              ],
            },
          ],
        },
        solutions: {
          eyebrow: "可解決的問題",
          title: "把 AI 能力整理成團隊真的能運作的工具。",
          desc: "真正好的 AI 解法，很少是單獨存在的一個功能。它必須能融進既有工作方式、降低協作成本，並提升日常執行品質。形式可能是一個更好用的內部助理、一段更可信的對外互動，或是一層把混亂輸入整理成清楚下一步的 workflow。",
          items: [
            {
              title: "內部 AI 助理",
              summary: "當團隊需要更快取得上下文、在日常工作中獲得更穩定支援時，AI 助理才真正有價值，而不是再多一個聊天視窗。",
              points: [
                "適合知識查詢、SOP 引導、會議後續、內部支援與複雜案件整理。",
                "設計時以特定團隊的實際工作方式為主，而不是通用問答機器人邏輯。",
                "可搭配權限、來源與回答結構，讓整體更容易被信任與採用。",
              ],
            },
            {
              title: "工作流程自動化",
              summary: "最適合自動化的，不是所有事情，而是那些反覆出現、消耗協作成本、又很容易因人工轉述而失真的工作。",
              points: [
                "常見輸入包括文件、逐字稿、表單、訊息與內部紀錄。",
                "常見輸出則是摘要、待辦、責任分工、報表與後續提醒。",
                "重點不是為了自動化而自動化，而是讓執行變得更乾淨、更順。",
              ],
            },
            {
              title: "面向使用者的聊天體驗",
              summary: "對外的 AI 體驗要成立，不只是能回應，而是要讓人覺得被引導、被理解，而且符合品牌本身。",
              points: [
                "適合 onboarding、產品導覽、客服支援、會員互動與服務收斂。",
                "除了回答問題，也能協助使用者更快走向清楚的下一步。",
                "當信任是體驗的一部分時，互動節奏與語氣同樣重要。",
              ],
            },
            {
              title: "AI 產品探索",
              summary: "一個好的 AI 想法，不該只停留在熱情或想像，而是要有形狀、有邊界，也有可以開始做的起點。",
              points: [
                "在太早投入開發之前，先釐清 use case、目標使用者、MVP 範圍與整合風險。",
                "把粗略構想整理成可以被團隊評估、對齊與決策的產品方向。",
                "特別適合早期產品探索、內部孵化與新服務發想。",
              ],
            },
          ],
        },
        work: {
          eyebrow: "精選案例",
          title: "幾種 AI 被做得更清楚、更有用，也更容易進入執行的方式。",
          desc: "這些不是一般展示型 AI demo，而是 automn.ai 真正想解決的問題類型：團隊需要更好的結構、更快的判斷，以及一條更現實的路，能把想法推進到實作。",
          problem: "問題",
          solution: "解法",
          impact: "潛在價值",
          detailsLabel: "展示重點",
          items: [
            {
              number: "01",
              title: "內部團隊知識助理",
              problem: "團隊常花很多時間在找文件、重複說明相同背景，或從零散資料裡重新拼湊脈絡。",
              solution: "透過整理過的知識來源、檢索邏輯與清楚的回答方式，建立更符合內部工作場景的知識助理。",
              impact: "加快 onboarding、減少重複提問，並讓內部知識使用更一致。",
              details: [
                "適合部門 FAQ、產品說明、流程規範與歷史決策脈絡。",
                "可搭配來源引用、建議追問與標準回答結構。",
                "對知識分散的成長型團隊尤其實用。",
              ],
            },
            {
              number: "02",
              title: "產品探索 Copilot",
              problem: "很多不錯的想法，會卡在需求還不夠清楚、MVP 範圍不明確，或難以轉成團隊真的能討論的規劃材料。",
              solution: "透過引導式整理，把早期構想轉成清楚的 product brief、範圍建議、風險提醒與實作起點。",
              impact: "讓產品思考更聚焦，也讓團隊更快形成共識。",
              details: [
                "可用在創新提案、內部工具、服務探索與 early-stage planning。",
                "幫團隊更早釐清使用者、價值與主要限制。",
                "重點不只是文件比較漂亮，而是 framing 品質更高。",
              ],
            },
            {
              number: "03",
              title: "會議與待辦追蹤 Workflow Copilot",
              problem: "會議結論常消失在對話紀錄與零散筆記裡，導致後續跟進不清楚，責任也容易模糊。",
              solution: "把筆記或逐字稿轉成摘要、決策、待辦、負責人與下一步，讓會議內容真正進入執行。",
              impact: "提升 follow-up 清晰度，減少後續協作成本。",
              details: [
                "可延伸到週會、客戶會議、需求訪談與跨部門同步。",
                "能和 task system、文件系統與內部知識庫結合。",
                "特別適合資訊很多但執行節奏必須清楚的團隊。",
              ],
            },
          ],
        },
        demos: {
          eyebrow: "互動展示方向",
          title: "幾個能讓價值快速被看懂的 Demo 方向。",
          desc: "一個好的 demo 不只是證明模型能動，而是要讓人一眼看懂 workflow、使用者得到什麼、以及這個系統在真實環境裡會放在哪裡。以下幾個方向，就是照這個標準挑出來的。",
          note: "建議第一波 demo：內部知識 bot、產品探索 copilot，以及把原始筆記整理成結構化輸出的 workflow assistant。",
          items: [
            {
              title: "Knowledge Bot",
              summary: "一個可以回應結構化文件、服務筆記、FAQ 或內部知識內容的聊天體驗。",
              points: [
                "適合展示知識查詢、來源引用與後續引導。",
                "可用模擬資料快速呈現不同部門或不同使用場景。",
                "能很快讓企業導向的應用價值被看懂。",
              ],
            },
            {
              title: "Product Discovery Bot",
              summary: "一個協助把商業想法整理成清楚問題定義、MVP 範圍與初步規劃材料的引導式助理。",
              points: [
                "適合展示需求澄清、範圍整理與早期風險提示。",
                "訪客可以直接輸入想法，立刻看到系統如何幫它整理成結構。",
                "很適合呈現產品思考與 solution framing 的能力，而不只是生成能力。",
              ],
            },
            {
              title: "Workflow Copilot",
              summary: "把會議筆記等原始輸入轉成結構化輸出與下一步建議的任務型 demo。",
              points: [
                "可清楚展示從原始資訊到執行資訊的轉換。",
                "適合模擬 PM、營運、顧問與服務團隊場景。",
                "讓 workflow automation 的價值變得很直觀。",
              ],
            },
          ],
        },
        process: {
          eyebrow: "如何運作",
          title: "一套把模糊想法推進成具體成果的方法。",
          desc: "好的 AI 工作不只是模型輸出，而是要同時看見使用者、流程、商業價值與實際採用的條件。",
          items: [
            { step: "01", title: "釐清問題", desc: "先定義使用者、工作流程、摩擦點，以及這件事為什麼值得被解決。" },
            { step: "02", title: "盤點 AI 機會", desc: "找出摘要、檢索、生成或分類在哪些地方真的能帶來槓桿。" },
            { step: "03", title: "原型化體驗", desc: "把解法做成 chatbot、內部工具、assistant workflow 或整合產品概念。" },
            { step: "04", title: "驗證真實可用性", desc: "確認實用性、風險、流程契合度與維運成本，而不只是做出好看的 demo。" },
          ],
        },
        principles: {
          eyebrow: "設計原則",
          title: "不只是有趣，更要能交付、能維護，也能被現場接受。",
          items: [
            "從真實流程摩擦出發，而不是追逐 AI 熱潮。",
            "快速原型，但從一開始就思考如何被採用。",
            "重視使用者理解，而不只看模型能力。",
            "讓產品價值與技術現實維持平衡。",
            "把可解釋性與可維護性視為產品的一部分。",
          ],
        },
        founder: {
          eyebrow: "Founder 觀點",
          title: "為需要產品判斷力與技術方向感的團隊而設計。",
          desc: "automn.ai 代表一種站在軟體、產品策略、新創執行與 Applied AI 交會點上的工作方式。重點不只是提出想法，而是把它整理得更清楚、更好用，也更接近真正能被做出來的狀態。",
          label: "適合對象",
          items: ["AI 原生新創", "產品團隊", "內部創新小組", "重視解法的營運者"],
        },
        contact: {
          eyebrow: "聯絡",
          title: "想一起打造真正實用的 AI 產品或工作流程嗎？",
          desc: "automn.ai 適合用來討論更有用的系統、更順的營運流程，以及更接近產品化的執行方向。不論是早期產品 framing、內部 workflow 設計，或建立更完整的 applied AI showcase，目標都一樣：讓事情更可用、更可信，也更接近真實落地。",
          email: "Email",
          linkedin: "LinkedIn",
          focus: "Focus",
          focusText: "AI 產品 · 工作流程系統 · 內部工具 · 對話式體驗 · Solution Prototype",
          button: "聯絡我",
        },
      },
      "zh-CN": {
        ...base,
        localeLabel: "语言",
        nav: {
          about: "关于",
          industry: "行业案例",
          solutions: "解决方案",
          work: "案例",
          demos: "展示",
          process: "流程",
          contact: "联系",
          cta: "开始交流",
        },
        hero: {
          ...base.hero,
          eyebrow: "产品策略 · 工作流程系统 · 对话式体验",
          builtFor: "为可落地的 AI 应用而设计",
          title: "把复杂的 AI 能力，整理成团队真正用得上的产品、流程与服务系统。",
          desc: "automn.ai 在意的不是『AI 可以做出什么展示』，而是『做完之后，团队是否真的会用、客户是否真的感受到价值』。从产品概念到内部工具与流程设计，都以可落地、可维护与可交付为前提。",
          primary: "查看案例",
          secondary: "查看 Demo 概念",
        },
        about: {
          eyebrow: "关于 automn.ai",
          title: "一个围绕产品、系统与实际执行建立的 Applied AI Studio。",
          paragraphs: [
            "automn.ai 想做的，不只是把 AI 套进某个功能，而是把研究、实验与真实工作现场真正连接起来。成果可以是产品概念、工作流程系统、内部工具、聊天体验，或是一套能够被展示、评估、逐步落地的 solution narrative。",
            "重点不只在模型输出是否够强，而在于这个东西放进团队之后，能不能减少摩擦、让用户更容易理解，也让组织愿意持续维护。",
            "因此 automn.ai 更像是一种工作方法：先看清流程里真正卡住的地方，再决定 AI 应该扮演什么角色、以什么形式出现，最后再把它整理成可交付的产品或系统。",
          ],
        },
        stats: [
          { value: "AI", label: "不是把 AI 当成噱头功能，而是放进产品、服务与日常运营流程里。" },
          { value: "0→1", label: "从需求梳理、产品 framing、原型到 solution 叙事，都能快速形成可讨论的成果。" },
          { value: "跨职能", label: "同时考虑产品、工程、设计、运营与对外沟通，让方案更容易被真正采用。" },
        ],
        industry: {
          eyebrow: "行业落地场景",
          title: "AI 真正发挥价值的地方，往往在运营现场。",
          desc: "automn.ai 最适合用在那种信息分散、责任跨人流动、服务质量又高度依赖协作的环境。重点不是多放一个 AI 工具，而是让原本复杂的工作更容易追踪、交接与稳定执行。",
          items: [
            { title: "IT 服务提供公司", summary: "对多客户、多项目并行的交付团队来说，真正困难的通常不是技术本身，而是如何让需求、问题与脉络始终保持清楚。", points: ["把需求变更、bug 反馈、会议记录、交付文件与客户往来整合在同一条工作脉络中。","帮团队更快响应、重新排序修正优先级，减少 follow-up 掉在不同人与不同工具之间的情况。","当问题发生时，也能更快拉出相关背景、依赖关系与下一步处理方向。"] },
            { title: "私人旅游与高端旅游服务", summary: "在高端旅游服务里，真正困难的往往不是信息本身，而是在需求持续变动时，如何让每个环节仍然保持一致。", points: ["集中旅客更新、偏好调整、例外需求与临时状况，避免信息散落在多个窗口。","把变动转成司机、酒店、地接与内部协调人员都能立即理解的工作信号。","降低因高度定制服务过度依赖记忆与人工转述而带来的落差。"] },
            { title: "投资理财服务团队", summary: "顾问式理财服务依赖信任、记忆与长期连续性。AI 最适合做的，是帮这种关系保留质量，而不是取代人本身。", points: ["整理客户背景、需求、风险偏好与互动脉络，让服务延续性更稳定。","让理财顾问的判断建立在更完整的工作上下文上，而不是零散笔记与个人印象。","把原本脆弱的记忆型服务，转成更安全、可持续的运作方式。"] },
            { title: "精品代理与贸易商", summary: "品牌、库存、活动、采购与营销工作容易失控，通常不是因为事情太多，而是因为脉络分散在太多线上。", points: ["把品牌沟通、采购节奏、本地营销、库存流动、活动安排与出货协调整成较清楚的工作流。","协助团队快速抓出重点、注意时间敏感的问题，并把判断建立在当前脉络上。","在保留精品行业细节感的前提下，让运营更容易管理。"] },
            { title: "自媒体与 Influencer 助手", summary: "对创作者来说，困难的从来不只是产内容，而是如何在不失去主导权的情况下管理素材、行程、合作与商业决策。", points: ["把影音素材、文案草稿、合作需求、发布节奏与私人行程整理成更能使用的结构。","协助处理品牌合作分流、回复、交付追踪与后续协作。","让小型团队也能有比较稳定的工作系统，同时保留创作者本人的掌控感。"] },
            { title: "房地产与高单价经纪团队", summary: "高单价经纪业务非常依赖时间、细节与后续跟进。AI 最有用的地方，是在长周期流程中帮你留住脉络。", points: ["把物件信息、客户需求、带看记录、房东回复与合约节点整理成更清楚的工作视图。","协助顾问掌握预算、偏好、决策速度与下一步 follow-up，不让关系上下文断掉。","支撑一种更稳定、更顾问式的服务方式，特别适合信任和时机直接影响结果的销售环境。"] },
          ],
        },
        solutions: {
          eyebrow: "可解决的问题",
          title: "把 AI 能力整理成团队真的能运作的工具。",
          desc: "真正好的 AI 解法，很少是单独存在的一个功能。它必须能融进既有工作方式、降低协作成本，并提升日常执行质量。",
          items: [
            { title: "内部 AI 助理", summary: "当团队需要更快获取上下文、在日常工作中获得更稳定支持时，AI 助理才真正有价值。", points: ["适合知识查询、SOP 引导、会议后续、内部支持与复杂案件整理。","设计时以特定团队的实际工作方式为主，而不是通用问答机器人逻辑。","可搭配权限、来源与回答结构，让整体更容易被信任与采用。"] },
            { title: "工作流程自动化", summary: "最适合自动化的，不是所有事情，而是那些反复出现、消耗协作成本、又很容易因人工转述而失真的工作。", points: ["常见输入包括文件、逐字稿、表单、消息与内部记录。","常见输出则是摘要、待办、责任分工、报表与后续提醒。","重点不是为了自动化而自动化，而是让执行变得更干净、更顺。"] },
            { title: "面向用户的聊天体验", summary: "对外的 AI 体验要成立，不只是能响应，而是要让人觉得被引导、被理解，而且符合品牌本身。", points: ["适合 onboarding、产品导览、客服支持、会员互动与服务收敛。","除了回答问题，也能协助用户更快走向清楚的下一步。","当信任是体验的一部分时，互动节奏与语气同样重要。"] },
            { title: "AI 产品探索", summary: "一个好的 AI 想法，不该只停留在热情或想象，而是要有形状、有边界，也有可以开始做的起点。", points: ["在太早投入开发之前，先厘清 use case、目标用户、MVP 范围与整合风险。","把粗略构想整理成可以被团队评估、对齐与决策的产品方向。","特别适合早期产品探索、内部孵化与新服务发想。"] },
          ],
        },
        work: {
          eyebrow: "精选案例", title: "几种 AI 被做得更清楚、更有用，也更容易进入执行的方式。",
          desc: "这些不是一般展示型 AI demo，而是 automn.ai 真正想解决的问题类型。",
          problem: "问题", solution: "解法", impact: "潜在价值", detailsLabel: "展示重点",
          items: [
            { number: "01", title: "内部团队知识助理", problem: "团队常花很多时间在找文件、重复说明相同背景，或从零散资料里重新拼凑脉络。", solution: "通过整理过的知识来源、检索逻辑与清楚的回答方式，建立更符合内部工作场景的知识助理。", impact: "加快 onboarding、减少重复提问，并让内部知识使用更一致。", details: ["适合部门 FAQ、产品说明、流程规范与历史决策脉络。","可搭配来源引用、建议追问与标准回答结构。","对知识分散的成长型团队尤其实用。"] },
            { number: "02", title: "产品探索 Copilot", problem: "很多不错的想法，会卡在需求还不够清楚、MVP 范围不明确，或难以转成团队真的能讨论的规划材料。", solution: "通过引导式整理，把早期构想转成清楚的 product brief、范围建议、风险提醒与实作起点。", impact: "让产品思考更聚焦，也让团队更快形成共识。", details: ["可用在创新提案、内部工具、服务探索与 early-stage planning。","帮团队更早厘清用户、价值与主要限制。","重点不只是文件比较漂亮，而是 framing 质量更高。"] },
            { number: "03", title: "会议与待办追踪 Workflow Copilot", problem: "会议结论常消失在对话记录与零散笔记里，导致后续跟进不清楚，责任也容易模糊。", solution: "把笔记或逐字稿转成摘要、决策、待办、负责人与下一步，让会议内容真正进入执行。", impact: "提升 follow-up 清晰度，减少后续协作成本。", details: ["可延伸到周会、客户会议、需求访谈与跨部门同步。","能和 task system、文件系统与内部知识库结合。","特别适合信息很多但执行节奏必须清楚的团队。"] },
          ],
        },
        demos: {
          eyebrow: "互动展示方向", title: "几个能让价值快速被看懂的 Demo 方向。",
          desc: "一个好的 demo 不只是证明模型能动，而是要让人一眼看懂 workflow、用户得到什么、以及这个系统在真实环境里会放在哪里。",
          note: "建议第一波 demo：内部知识 bot、产品探索 copilot，以及把原始笔记整理成结构化输出的 workflow assistant。",
          items: [
            { title: "Knowledge Bot", summary: "一个可以回应结构化文件、服务笔记、FAQ 或内部知识内容的聊天体验。", points: ["适合展示知识查询、来源引用与后续引导。","可用模拟数据快速呈现不同部门或不同使用场景。","能很快让企业导向的应用价值被看懂。"] },
            { title: "Product Discovery Bot", summary: "一个协助把商业想法整理成清楚问题定义、MVP 范围与初步规划材料的引导式助理。", points: ["适合展示需求澄清、范围整理与早期风险提示。","访客可以直接输入想法，立刻看到系统如何帮它整理成结构。","很适合呈现产品思考与 solution framing 的能力。"] },
            { title: "Workflow Copilot", summary: "把会议笔记等原始输入转成结构化输出与下一步建议的任务型 demo。", points: ["可清楚展示从原始信息到执行信息的转换。","适合模拟 PM、运营、顾问与服务团队场景。","让 workflow automation 的价值变得很直观。"] },
          ],
        },
        process: {
          eyebrow: "如何运作", title: "一套把模糊想法推进成具体成果的方法。",
          desc: "好的 AI 工作不只是模型输出，而是要同时看见用户、流程、商业价值与实际采用的条件。",
          items: [
            { step: "01", title: "厘清问题", desc: "先定义用户、工作流程、摩擦点，以及这件事为什么值得被解决。" },
            { step: "02", title: "盘点 AI 机会", desc: "找出摘要、检索、生成或分类在哪些地方真的能带来杠杆。" },
            { step: "03", title: "原型化体验", desc: "把解法做成 chatbot、内部工具、assistant workflow 或整合产品概念。" },
            { step: "04", title: "验证真实可用性", desc: "确认实用性、风险、流程契合度与维护成本，而不只是做出好看的 demo。" },
          ],
        },
        principles: { eyebrow: "设计原则", title: "不只是有趣，更要能交付、能维护，也能被现场接受。", items: ["从真实流程摩擦出发，而不是追逐 AI 热潮。","快速原型，但从一开始就思考如何被采用。","重视用户理解，而不只看模型能力。","让产品价值与技术现实维持平衡。","把可解释性与可维护性视为产品的一部分。"] },
        founder: { eyebrow: "Founder 观点", title: "为需要产品判断力与技术方向感的团队而设计。", desc: "automn.ai 代表一种站在软件、产品策略、创业执行与 Applied AI 交汇点上的工作方式。重点不只是提出想法，而是把它整理得更清楚、更好用，也更接近真正能被做出来的状态。", label: "适合对象", items: ["AI 原生创业公司","产品团队","内部创新小组","重视解法的运营者"] },
        contact: { eyebrow: "联系", title: "想一起打造真正实用的 AI 产品或工作流程吗？", desc: "automn.ai 适合用来讨论更有用的系统、更顺的运营流程，以及更接近产品化的执行方向。", email: "Email", linkedin: "LinkedIn", focus: "Focus", focusText: "AI 产品 · 工作流程系统 · 内部工具 · 对话式体验 · Solution Prototype", button: "联系我" },
      },
      ja: {
        ...base,
        localeLabel: "言語",
        nav: {
          about: "概要",
          industry: "業界事例",
          solutions: "ソリューション",
          work: "事例",
          demos: "デモ",
          process: "プロセス",
          contact: "連絡",
          cta: "相談する",
        },
        hero: {
          ...base.hero,
          eyebrow: "プロダクト戦略 · ワークフローシステム · 対話体験",
          builtFor: "実運用に乗る AI のために設計",
          title: "複雑な AI の力を、現場で本当に使われるプロダクト・業務フロー・サービスへ。",
          desc: "automn.ai が重視しているのは、AI の派手さではなく、導入したあとにチームが本当に使い続けるか、利用者に価値として届くかという点です。",
          primary: "事例を見る",
          secondary: "デモを見る",
        },
        stats: [
          { value: "AI", label: "AIを見せ物機能として扱うのではなく、プロダクト・サービス・日常業務フローに組み込む。" },
          { value: "0→1", label: "要件整理からプロダクトフレーミング、プロトタイプ、ソリューション・ナラティブまで素早く形にする。" },
          { value: "横断的", label: "プロダクト・エンジニアリング・デザイン・オペレーション・対外コミュニケーションを同時に考える。" },
        ],
        about: {
          eyebrow: "automn.ai について",
          title: "プロダクト、システム、実際の実行を中心に構築された Applied AI Studio。",
          paragraphs: [
            "automn.ai が目指しているのは、AIをある機能に当てはめるだけでなく、研究・実験と実際の現場をつなぐことです。成果はプロダクト概念、ワークフローシステム、内部ツール、チャット体験、またはソリューション・ナラティブとして提供されます。",
            "重要なのは、モデルの出力の質だけではありません。チームに導入した後に摩擦を減らし、ユーザーが理解しやすくなり、組織が継続的に維持する意欲を持てるかどうかです。",
            "automn.ai は一種の作業手法です。プロセスの中で本当に詰まっている部分を明確にし、AIがどのような役割を果たすべきかを決め、納品可能なプロダクトやシステムとして整理します。",
          ],
        },
        process: {
          eyebrow: "進め方", title: "曖昧さから実際のものへと進むプロセス。",
          desc: "優れた AI 作業はモデル出力だけではありません。ユーザー・ワークフロー・ビジネス価値・信頼条件を構造的に把握する必要があります。",
          items: [
            { step: "01", title: "問題を明確化する", desc: "ユーザー・ワークフロー・摩擦点・ビジネス上の理由を定義する。" },
            { step: "02", title: "AI の機会をマッピング", desc: "要約・検索・生成・分類がどこでレバレッジを生むかを特定する。" },
            { step: "03", title: "体験をプロトタイプ化", desc: "ソリューションをチャットボット・社内ツール・統合コンセプトとして形にする。" },
            { step: "04", title: "実際の使用に向けて検証", desc: "有用性・リスク・ワークフロー適合性・メンテナンス負担を評価する。" },
          ],
        },
        principles: { eyebrow: "設計原則", title: "印象的なだけでなく、納品可能で維持可能で信頼できる。", items: ["AI のハイプではなく実際のワークフロー摩擦から始める。","素早くプロトタイプを作るが採用に向けて構造化する。","モデル能力だけでなくユーザーの明確さを中心に設計する。","プロダクト価値と技術的現実をつなぐ。","説明可能性と維持可能性をプロダクト機能として扱う。"] },
        founder: { eyebrow: "Founder の視点", title: "プロダクト判断力と技術的方向性の両方を必要とするチームのために。", desc: "automn.ai は、ソフトウェア・プロダクト戦略・スタートアップ実行・Applied AI の交差点での働き方を反映しています。", label: "対象", items: ["AI ネイティブスタートアップ","プロダクトチーム","社内イノベーショングループ","ソリューション重視のオペレーター"] },
        contact: { eyebrow: "お問い合わせ", title: "実用的な AI プロダクトやワークフローの構築に興味がありますか？", desc: "automn.ai は、より有用なシステム・より良い運用フロー・プロダクトに近い実行についての会話のために構築されています。", email: "メール", linkedin: "LinkedIn", focus: "フォーカス", focusText: "Applied AI プロダクト · ワークフローシステム · 社内ツール · チャット体験 · プロトタイピング", button: "お問い合わせ" },
      },
      ko: {
        ...base,
        localeLabel: "언어",
        nav: {
          about: "소개",
          industry: "산업 사례",
          solutions: "솔루션",
          work: "사례",
          demos: "데모",
          process: "프로세스",
          contact: "문의",
          cta: "대화 시작",
        },
        hero: {
          ...base.hero,
          eyebrow: "프로덕트 전략 · 워크플로 시스템 · 대화형 경험",
          builtFor: "실제 운영에 들어가는 AI를 위한 설계",
          title: "복잡한 AI 역량을, 팀이 실제로 쓰는 제품·워크플로·서비스 시스템으로 전환합니다.",
          desc: "automn.ai는 AI가 얼마나 인상적인가보다, 도입 후 팀이 계속 사용할 수 있는지, 사용자에게 실제 가치로 전달되는지를 더 중요하게 봅니다.",
          primary: "사례 보기",
          secondary: "데모 보기",
        },
        stats: [
          { value: "AI", label: "AI를 단순한 기믹 기능이 아닌, 제품·서비스·일상 운영 프로세스에 적용합니다." },
          { value: "0→1", label: "요구사항 정리부터 제품 프레이밍, 프로토타입, 솔루션 내러티브까지 빠르게 만듭니다." },
          { value: "크로스펑셔널", label: "제품·엔지니어링·디자인·운영·대외 커뮤니케이션을 동시에 고려합니다." },
        ],
        about: {
          eyebrow: "automn.ai 소개",
          title: "제품, 시스템, 실제 실행을 중심으로 구축된 Applied AI 스튜디오.",
          paragraphs: [
            "automn.ai가 하려는 것은 AI를 단순히 어떤 기능에 끼워넣는 것이 아니라, 연구·실험과 실제 현장을 진정으로 연결하는 것입니다.",
            "중요한 것은 모델 출력의 품질만이 아닙니다. 팀에 도입한 후 마찰을 줄이고, 사용자가 이해하기 쉬워지며, 조직이 지속적으로 유지하려는 의지를 갖게 되는지가 핵심입니다.",
            "따라서 automn.ai는 일종의 작업 방법론입니다. 프로세스에서 막히는 곳을 파악하고, AI 역할을 결정한 다음, 납품 가능한 제품이나 시스템으로 정리합니다.",
          ],
        },
        process: {
          eyebrow: "진행 방식", title: "모호함에서 실제 결과물로 나아가는 프로세스.",
          desc: "좋은 AI 작업은 모델 출력만이 아닙니다. 사용자·워크플로우·비즈니스 가치와 신뢰 조건을 구조적으로 파악해야 합니다.",
          items: [
            { step: "01", title: "문제 명확화", desc: "사용자, 워크플로우, 마찰 지점, 그리고 왜 해결해야 하는지를 정의합니다." },
            { step: "02", title: "AI 기회 파악", desc: "요약·검색·생성·분류가 어디서 레버리지를 창출하는지 찾습니다." },
            { step: "03", title: "경험 프로토타이핑", desc: "솔루션을 챗봇·내부 툴·통합 개념으로 형상화합니다." },
            { step: "04", title: "실제 사용 검증", desc: "유용성·리스크·워크플로우 적합성·유지보수 부담을 평가합니다." },
          ],
        },
        principles: { eyebrow: "설계 원칙", title: "인상적인 것만이 아닌, 납품 가능하고 유지 가능하며 신뢰할 수 있는.", items: ["AI 과대 광고가 아닌 실제 워크플로우 마찰에서 시작합니다.","빠르게 프로토타입을 만들되 실제 채택을 위해 구조화합니다.","모델 능력만이 아닌 사용자 명확성을 중심으로 설계합니다.","제품 가치와 기술적 현실을 연결합니다.","설명 가능성과 유지 가능성을 제품 기능으로 취급합니다."] },
        founder: { eyebrow: "Founder 관점", title: "제품 판단력과 기술적 방향성 모두 필요한 팀을 위해 구축.", desc: "automn.ai는 소프트웨어·제품 전략·스타트업 실행·Applied AI의 교차점에서의 작업 방식을 반영합니다.", label: "적합 대상", items: ["AI 네이티브 스타트업","제품 팀","내부 이노베이션 그룹","솔루션 중심 운영자"] },
        contact: { eyebrow: "문의", title: "실용적인 AI 제품이나 워크플로우 구축에 관심이 있으신가요?", desc: "automn.ai는 더 유용한 시스템, 더 원활한 운영 흐름, 그리고 더 제품에 가까운 실행에 대한 대화를 위해 만들어졌습니다.", email: "이메일", linkedin: "LinkedIn", focus: "포커스", focusText: "Applied AI 제품 · 워크플로우 시스템 · 내부 툴 · 챗 경험 · 프로토타이핑", button: "문의하기" },
      },
      es: {
        ...base,
        localeLabel: "Idioma",
        nav: { about: "Sobre", industry: "Industrias", solutions: "Soluciones", work: "Casos", demos: "Demos", process: "Proceso", contact: "Contacto", cta: "Iniciar conversación" },
        hero: { ...base.hero, eyebrow: "Estrategia de producto · Sistemas de flujo de trabajo · Experiencias conversacionales", builtFor: "Diseñado para la ejecución práctica de IA", title: "Convierte capacidades complejas de IA en productos, flujos de trabajo y sistemas de servicio confiables.", desc: "automn.ai se enfoca menos en mostrar lo que la IA puede hacer en teoría y más en darle forma a algo que los equipos puedan operar y las organizaciones mantener.", primary: "Explorar casos", secondary: "Ver demos" },
        about: { eyebrow: "Sobre automn.ai", title: "Un estudio de IA aplicada construido en torno a productos, sistemas y ejecución práctica.", paragraphs: ["automn.ai convierte la investigación en IA en conceptos de producto, sistemas de flujo de trabajo, herramientas internas y experiencias de chat que pueden demostrarse e implementarse.","El enfoque no es solo en qué puede generar la IA, sino en cómo encaja en el comportamiento real del equipo y las limitaciones del negocio.","En lugar de tratar la IA como una característica de moda, automn.ai la trata como un problema de diseño y ejecución."] },
        contact: { eyebrow: "Contacto", title: "¿Interesado en construir productos o flujos de trabajo de IA prácticos?", desc: "automn.ai está construido para conversaciones sobre sistemas útiles, mejor flujo operativo y ejecución lista para productos.", email: "Correo", linkedin: "LinkedIn", focus: "Enfoque", focusText: "Productos de IA aplicada · Sistemas de flujo de trabajo · Herramientas internas · Chatbot · Prototipado", button: "Contactar" },
      },
      de: {
        ...base,
        localeLabel: "Sprache",
        nav: { about: "Über", industry: "Branchen", solutions: "Lösungen", work: "Cases", demos: "Demos", process: "Prozess", contact: "Kontakt", cta: "Gespräch starten" },
        hero: { ...base.hero, eyebrow: "Produktstrategie · Workflow-Systeme · Konversationserfahrungen", builtFor: "Für die praktische KI-Ausführung entwickelt", title: "Komplexe KI-Fähigkeiten in Produkte, Workflows und Servicesysteme verwandeln.", desc: "automn.ai konzentriert sich weniger darauf was KI in der Theorie kann, sondern mehr darauf ihr eine Form zu geben die Teams betreiben und Organisationen pflegen können.", primary: "Fallstudien erkunden", secondary: "Demo-Konzepte ansehen" },
        about: { eyebrow: "Über automn.ai", title: "Ein angewandtes KI-Studio rund um Produkte, Systeme und praktische Ausführung.", paragraphs: ["automn.ai verwandelt KI-Forschung und -Experimente in Produktkonzepte, Workflow-Systeme, interne Tools und Chat-Erfahrungen die tatsächlich demonstriert und implementiert werden können.","Der Fokus liegt nicht nur darauf was KI generieren kann, sondern wie sie in reales Teamverhalten und echte Geschäftsbeschränkungen passt.","Anstatt KI als modisches Feature zu behandeln betrachtet automn.ai sie als Design- und Ausführungsproblem."] },
        contact: { eyebrow: "Kontakt", title: "Interessiert daran praktische KI-Produkte oder Workflows zu bauen?", desc: "automn.ai ist für Gespräche über nützliche Systeme, besseren Betriebsfluss und produktionsreife Ausführung gebaut.", email: "E-Mail", linkedin: "LinkedIn", focus: "Fokus", focusText: "Angewandte KI-Produkte · Workflow-Systeme · Interne Tools · Chatbot · Prototyping", button: "Kontakt aufnehmen" },
      },
      fr: {
        ...base,
        localeLabel: "Langue",
        nav: { about: "À propos", industry: "Industries", solutions: "Solutions", work: "Cas", demos: "Démos", process: "Processus", contact: "Contact", cta: "Commencer une discussion" },
        hero: { ...base.hero, eyebrow: "Stratégie produit · Systèmes de flux de travail · Expériences conversationnelles", builtFor: "Conçu pour l'exécution pratique de l'IA", title: "Transformer des capacités d'IA complexes en produits, flux de travail et systèmes de service fiables.", desc: "automn.ai se concentre moins sur ce que l'IA peut faire en théorie et plus sur lui donner une forme que les équipes peuvent exploiter et les organisations maintenir.", primary: "Explorer les cas", secondary: "Voir les démos" },
        about: { eyebrow: "À propos d'automn.ai", title: "Un studio d'IA appliquée construit autour des produits, des systèmes et de l'exécution pratique.", paragraphs: ["automn.ai transforme la recherche en IA en concepts de produits, systèmes de flux de travail, outils internes et expériences de chat qui peuvent être démontrés et implémentés.","L'accent n'est pas seulement sur ce que l'IA peut générer, mais sur comment elle s'intègre dans le comportement réel des équipes et les contraintes de l'entreprise.","Au lieu de traiter l'IA comme une fonctionnalité à la mode, automn.ai la traite comme un problème de conception et d'exécution."] },
        contact: { eyebrow: "Contact", title: "Intéressé par la création de produits ou de flux de travail d'IA pratiques?", desc: "automn.ai est conçu pour des conversations sur des systèmes utiles, un meilleur flux opérationnel et une exécution prête pour la production.", email: "E-mail", linkedin: "LinkedIn", focus: "Focus", focusText: "Produits IA appliquée · Flux de travail · Outils internes · Chatbot · Prototypage", button: "Nous contacter" },
      },
    };

    return localized[locale] ?? localized.en;
  }, [locale]);

  const logoColor = "#6479C9";
  const localeOptions: { value: Locale; label: string }[] = [
    { value: "zh-TW", label: "繁中" },
    { value: "zh-CN", label: "简中" },
    { value: "en", label: "EN" },
    { value: "ja", label: "日本語" },
    { value: "ko", label: "한국어" },
    { value: "es", label: "ES" },
    { value: "de", label: "DE" },
    { value: "fr", label: "FR" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setLocaleMenuOpen(false);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const sectionIds = ["about", "industry", "solutions", "work", "demos", "process", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        {
          rootMargin: "-20% 0px -55% 0px",
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const handlePointerDown = (event: MouseEvent) => {
      if (!localeMenuRef.current) return;
      if (!localeMenuRef.current.contains(event.target as Node)) {
        setLocaleMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const LogoMark = ({ large = false }: { large?: boolean }) => (
  <div className={`${large ? "h-14 w-14" : "h-9 w-9"} relative shrink-0`}>
    <div
      className="absolute inset-0"
      style={{
        borderRadius: "0.28rem",
        background: "linear-gradient(180deg, rgba(141,160,230,0.16) 0%, rgba(100,121,201,0.02) 100%)",
        border: "1px solid rgba(141,160,230,0.22)",
      }}
    />
    <div className="absolute left-[18%] top-[18%] h-[64%] w-[8%] rounded-[0.08rem] bg-[#DCE6FF] shadow-[0_0_10px_rgba(220,230,255,0.45)]" />
    <div className="absolute left-[34%] top-[18%] h-[64%] w-[8%] rounded-[0.08rem] bg-[#B8C6FF] shadow-[0_0_10px_rgba(184,198,255,0.38)]" />
    <div className="absolute left-[50%] top-[18%] h-[64%] w-[8%] rounded-[0.08rem] bg-[#8DA0E6] shadow-[0_0_10px_rgba(141,160,230,0.34)]" />
    <div className="absolute left-[66%] top-[18%] h-[64%] w-[8%] rounded-[0.08rem] bg-[#6479C9] shadow-[0_0_10px_rgba(100,121,201,0.34)]" />
  </div>
);

  const NavButton = ({
    target,
    children,
  }: {
    target: string;
    children: React.ReactNode;
  }) => {
    const isActive = activeSection === target;

    return (
      <button
        type="button"
        onClick={() => scrollToSection(target)}
        className="group relative px-1 py-2 text-[12px] text-white/82 transition duration-200 hover:text-white"
        style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}
      >
        <span className="relative z-10 font-medium">{children}</span>
        <span
          className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full transition-all duration-300 ${
            isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
          }`}
          style={{ background: "linear-gradient(90deg, #8DA0E6 0%, #D7E0FF 100%)" }}
        />
      </button>
    );
  };

  const InfoPill = ({ children }: { children: React.ReactNode }) => (
    <div
      className="inline-flex max-w-full items-start px-3.5 py-2.5 text-[11px] font-medium leading-6 sm:px-4 sm:py-3"
      style={{
        color: "#DDE5FF",
        backgroundColor: "rgba(100,121,201,0.10)",
        border: "1px solid rgba(141,160,230,0.14)",
        borderRadius: "0.62rem",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 2px 2px 0 rgba(100,121,201,0.08)",
      }}
    >
      <span className="break-words normal-case tracking-[0.01em]">{children}</span>
    </div>
  );

  const PixelSelect = () => {
    const currentLocale = localeOptions.find((option) => option.value === locale);

    return (
      <div className="relative hidden md:block" ref={localeMenuRef}>
        <button
          type="button"
          onClick={() => setLocaleMenuOpen((prev) => !prev)}
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/78 transition duration-200 hover:border-[#8DA0E6]/40 hover:bg-white/[0.05] hover:text-white"
        >
          <span className="inline-flex h-2 w-2 rounded-full bg-[#8DA0E6] shadow-[0_0_12px_rgba(141,160,230,0.7)]" />
          <span style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>{currentLocale?.label ?? locale}</span>
          <span className={`text-[10px] transition duration-200 ${localeMenuOpen ? "rotate-180" : "rotate-0"}`}>▾</span>
        </button>

        <div
          className={`absolute right-0 top-[calc(100%+0.6rem)] z-50 min-w-[168px] overflow-hidden rounded-[0.8rem] border border-white/10 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl transition duration-200 ${
            localeMenuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
          }`}
          style={{ ...retroSurfaceStyle, backgroundColor: 'rgba(13, 18, 35, 0.97)' }}
        >
          <div className="mb-1 px-2 pb-2 pt-1 text-[10px] text-white/38" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
            {t.localeLabel}
          </div>
          <div className="grid gap-1">
            {localeOptions.map((option) => {
              const selected = option.value === locale;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setLocale(option.value);
                    setLocaleMenuOpen(false);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-[0.6rem] px-3 py-2 text-sm transition duration-200 ${
                    selected ? "text-white" : "text-white/72 hover:bg-white/[0.05] hover:text-white"
                  }`}
                  style={selected ? { backgroundColor: 'rgba(100, 121, 201, 0.18)' } : undefined}
                >
                  <span>{option.label}</span>
                  <span className={`h-2 w-2 rounded-full ${selected ? "bg-[#9EB0EC] shadow-[0_0_10px_rgba(158,176,236,0.85)]" : "bg-white/12"}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const PrimaryButton = ({
    onClick,
    children,
  }: {
    onClick?: () => void;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="px-5 py-3 text-[11px] text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(100,121,201,0.22)]"
      style={{
        ...pixelHeadingStyle,
        ...retroButtonStyle,
        backgroundColor: logoColor,
        border: "1px solid rgba(255,255,255,0.16)",
      }}
    >
      {children}
    </button>
  );

  const SecondaryButton = ({
    onClick,
    children,
  }: {
    onClick?: () => void;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="px-5 py-3 text-[11px] text-white/88 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.06] hover:text-white"
      style={{
        ...pixelHeadingStyle,
        ...retroButtonStyle,
        backgroundColor: "rgba(255,255,255,0.035)",
        border: "1px solid rgba(255,255,255,0.10)",
      }}
    >
      {children}
    </button>
  );

  const RichCard = ({ item }: { item: RichListItem }) => (
    <div
      className="group rounded-[0.9rem] border border-white/10 bg-neutral-900/78 p-5 sm:p-6 lg:p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#12182E]/92"
      style={retroSurfaceStyle}
    >
      <h3 className="text-[13px] leading-6 text-white sm:text-[14px]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
        {item.title}
      </h3>
      <p className="mt-3.5 text-sm leading-6 text-white/70 sm:mt-4 sm:leading-7">{item.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {item.points.map((point) => (
          <div key={point} className="max-w-full">
            <InfoPill>{point}</InfoPill>
          </div>
        ))}
      </div>
    </div>
  );

  const ExpandableCard = ({
  item,
  accent,
}: {
  item: RichListItem;
  accent?: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="group rounded-[0.9rem] border border-white/10 bg-neutral-900/78 p-5 sm:p-6 lg:p-7 transition duration-300 hover:-translate-y-1 hover:bg-[#12182E]/92"
      style={retroSurfaceStyle}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[13px] leading-6 text-white sm:text-[14px]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
            {item.title}
          </h3>
          <p className="mt-3.5 text-sm leading-6 text-white/70 sm:mt-4 sm:leading-7">{item.summary}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 rounded-[0.65rem] border border-white/10 px-3 py-2 text-[10px] text-white/72 transition duration-200 hover:border-white/20 hover:text-white"
          style={{
            ...pixelHeadingStyle,
            letterSpacing: '0.08em',
            backgroundColor: accent ?? 'rgba(255,255,255,0.03)',
          }}
        >
          {open ? "Less" : "Details"}
        </button>
      </div>
      {open && (
        <div className="mt-6 flex flex-wrap gap-3">
          {item.points.map((point) => (
            <div key={point} className="max-w-full">
              <InfoPill>{point}</InfoPill>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ProcessCard = ({ item }: { item: { step: string; title: string; desc: string } }) => (
    <div
      className="rounded-[0.9rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05]"
      style={retroSurfaceStyle}
    >
      <div className="text-[11px] text-[#C8D4FF]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
        {item.step}
      </div>
      <h3 className="mt-4 text-[13px] leading-6 text-white sm:text-[14px]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
        {item.title}
      </h3>
      <p className="mt-3.5 text-sm leading-6 text-white/65 sm:mt-4 sm:leading-7">{item.desc}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white scroll-smooth">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute left-[-8rem] top-[-8rem] h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(100,121,201,0.14)" }}
        />
        <div
          className="absolute right-[-10rem] top-[5rem] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(127,147,218,0.14)" }}
        />
        <div
          className="absolute bottom-[-12rem] left-[15%] h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(81,102,183,0.12)" }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/78 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
            <LogoMark />
            <div className="min-w-0">
              <div className="truncate text-[12px] leading-5 text-white sm:text-[14px]" style={pixelWordmarkStyle}>
                {t.logoWordmark}
              </div>
              <div className="mt-1 truncate text-[10px] uppercase tracking-[0.2em] text-white/56 sm:tracking-[0.24em]">
                {t.brandTag}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-5">
            <nav className="hidden items-center gap-6 md:flex">
              <NavButton target="about">{t.nav.about}</NavButton>
              <NavButton target="industry">{t.nav.industry}</NavButton>
              <NavButton target="solutions">{t.nav.solutions}</NavButton>
              <NavButton target="work">{t.nav.work}</NavButton>
              <NavButton target="demos">{t.nav.demos}</NavButton>
              <NavButton target="process">{t.nav.process}</NavButton>
              <NavButton target="contact">{t.nav.contact}</NavButton>
            </nav>
            <PixelSelect />
            <div className="hidden md:block">
              <PrimaryButton onClick={() => scrollToSection("contact")}>{t.nav.cta}</PrimaryButton>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-[0.6rem] border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-white/82 transition duration-200 hover:bg-white/[0.06] md:hidden"
              style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-white/10 bg-neutral-950/94 px-5 transition-all duration-300 md:hidden ${
            mobileMenuOpen ? "max-h-[32rem] py-4 opacity-100" : "max-h-0 py-0 opacity-0"
          }`}
        >
          <div className="grid gap-2">
            {[
              ["about", t.nav.about],
              ["industry", t.nav.industry],
              ["solutions", t.nav.solutions],
              ["work", t.nav.work],
              ["demos", t.nav.demos],
              ["process", t.nav.process],
              ["contact", t.nav.contact],
            ].map(([id, label]) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`flex items-center justify-between rounded-[0.72rem] border px-4 py-3 text-left text-sm transition duration-200 ${
                    isActive
                      ? "border-[#8DA0E6]/24 bg-[#6479C9]/14 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/72 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span>{label}</span>
                  <span className={`h-2 w-2 rounded-full ${isActive ? "bg-[#9EB0EC] shadow-[0_0_10px_rgba(158,176,236,0.8)]" : "bg-white/14"}`} />
                </button>
              );
            })}
            <div className="pt-2">
              <PrimaryButton onClick={() => scrollToSection("contact")}>{t.nav.cta}</PrimaryButton>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="relative mx-auto max-w-7xl px-6 pb-18 pt-14 lg:px-8 lg:pb-28 lg:pt-22">
          <div className="grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-center xl:gap-16">
            <div className="relative z-10 max-w-[34rem]">
              <div className="mb-5 flex items-center gap-3">
                <LogoMark large />
                <div className="min-w-0">
                  <div style={{ ...pixelWordmarkStyle, color: "#EEF3FF" }} className="text-[12px] leading-5 sm:text-[14px]">
                    {t.logoWordmark}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/54 sm:tracking-[0.24em]">
                    {t.brandTag}
                  </div>
                </div>
              </div>

              <div
                className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white/62"
                style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}
              >
                {t.hero.builtFor}
              </div>

              <h1 className="max-w-[12ch] text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:max-w-[13ch] sm:text-[3.15rem] lg:max-w-[11ch] lg:text-[4.35rem] xl:text-[5rem]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-[31rem] text-[1rem] leading-7 text-white/68 sm:text-[1.05rem] sm:leading-8 lg:text-[1.08rem]">
                {t.hero.desc}
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <PrimaryButton onClick={() => scrollToSection("work")}>{t.hero.primary}</PrimaryButton>
                <SecondaryButton onClick={() => scrollToSection("demos")}>{t.hero.secondary}</SecondaryButton>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {t.stats.map((item) => (
                  <div
                    key={item.value}
                    className="min-w-0 rounded-[0.82rem] border border-white/10 bg-white/[0.03] px-4 py-3.5"
                    style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset" }}
                  >
                    <div className="text-[10px] text-[#C6D3FF]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
                      {item.value}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-white/58">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[44rem] lg:max-w-none">
              <div
                className="absolute -left-4 top-8 h-28 w-28 rounded-full blur-3xl sm:-left-8 sm:h-36 sm:w-36"
                style={{ backgroundColor: "rgba(100,121,201,0.18)" }}
              />
              <div
                className="absolute -right-3 bottom-8 h-24 w-24 rounded-full blur-3xl sm:-right-5 sm:h-28 sm:w-28"
                style={{ backgroundColor: "rgba(158,176,236,0.14)" }}
              />

              <div
                className="relative overflow-hidden border border-white/10 bg-[#0A0F1F]/92 p-3 sm:p-4"
                style={{ borderRadius: "1rem", boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 12px 14px 38px rgba(0,0,0,0.30)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 18% 12%, rgba(141,160,230,0.22), transparent 28%), radial-gradient(circle at 78% 16%, rgba(100,121,201,0.14), transparent 26%), linear-gradient(135deg, rgba(100,121,201,0.10), transparent 48%, rgba(141,160,230,0.06))",
                  }}
                />

                <div className="relative rounded-[0.88rem] border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[10px] text-white/42" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
                        automn.ai workspace
                      </div>
                      <div className="mt-2 text-lg font-semibold text-white sm:text-[1.2rem]">
                        One operating view for execution.
                      </div>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#8DA0E6]/20 bg-[#8DA0E6]/10 px-3 py-1.5 text-[10px] text-[#D7E0FF]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
                      <span className="inline-flex h-2 w-2 rounded-full bg-[#BFD0FF] shadow-[0_0_10px_rgba(191,208,255,0.85)]" />
                      Live
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      ["Deliverables", "12", "+3 this week"],
                      ["Approvals", "05", "2 awaiting review"],
                      ["Campaigns", "08", "next launch in 2d"],
                    ].map(([label, value, note]) => (
                      <div
                        key={label}
                        className="rounded-[0.78rem] border border-white/10 bg-[#0D1326]/78 p-4"
                      >
                        <div className="text-[10px] text-white/40" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>{label}</div>
                        <div className="mt-2 text-xl font-semibold text-white sm:text-2xl">{value}</div>
                        <div className="mt-2 text-xs text-white/48">{note}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[0.82rem] border border-white/10 bg-[#0D1326]/78 p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] text-white/40" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>Today</div>
                        <div className="text-[11px] text-white/42">09:30–20:00</div>
                      </div>
                      <div className="mt-4 space-y-3">
                        {[
                          ["Brand review call", "Campaign brief aligned · reply draft ready"],
                          ["Asset handoff", "Motion cut pending final caption approval"],
                          ["Partner follow-up", "Need pricing confirmation before 18:00"],
                        ].map(([title, desc]) => (
                          <div key={title} className="rounded-[0.68rem] border border-white/10 bg-white/[0.03] p-3">
                            <div className="text-sm font-medium text-white">{title}</div>
                            <div className="mt-1 text-xs leading-6 text-white/52">{desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[0.82rem] border border-white/10 bg-[#0D1326]/78 p-4">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] text-white/40" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>Flow health</div>
                        <div className="text-[11px] text-[#BFD0FF]">74%</div>
                      </div>
                      <div className="mt-4 h-2 rounded-full bg-white/10">
                        <div className="h-2 w-[74%] rounded-full bg-gradient-to-r from-[#6479C9] via-[#8DA0E6] to-[#D4DEFF] shadow-[0_0_12px_rgba(141,160,230,0.45)]" />
                      </div>
                      <div className="mt-4 space-y-3">
                        {[
                          ["Inbox", "12 requests"],
                          ["Review", "4 briefs"],
                          ["Scheduled", "6 posts"],
                        ].map(([label, value]) => (
                          <div key={label} className="flex items-center justify-between rounded-[0.68rem] border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white">
                            <span>{label}</span>
                            <span className="text-xs text-white/48">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
                {t.about.eyebrow}
              </div>
              <h2 className="mt-4 max-w-[14ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
                {t.about.title}
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-white/70 sm:text-lg">
              {t.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
          <div className="grid gap-6 md:grid-cols-3">
            {t.pillars.map((pillar) => (
              <ExpandableCard key={pillar.title} item={pillar} />
            ))}
          </div>
        </section>

        <section id="industry" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-4xl">
            <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
              {t.industry.eyebrow}
            </div>
            <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
              {t.industry.title}
            </h2>
            <p className="mt-5 text-[1rem] leading-7 text-white/70 sm:mt-6 sm:text-lg sm:leading-8">{t.industry.desc}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {t.industry.items.map((item) => (
              <ExpandableCard key={item.title} item={item} accent="rgba(100,121,201,0.12)" />
            ))}
          </div>
        </section>

        <section id="solutions" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
              {t.solutions.eyebrow}
            </div>
            <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
              {t.solutions.title}
            </h2>
            <p className="mt-5 text-[1rem] leading-7 text-white/70 sm:mt-6 sm:text-lg sm:leading-8">{t.solutions.desc}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.solutions.items.map((item) => (
              <ExpandableCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="work" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
                {t.work.eyebrow}
              </div>
              <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
                {t.work.title}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:leading-7">{t.work.desc}</p>
          </div>
          <div className="mt-12 space-y-6">
            {t.work.items.map((cs) => (
              <div
                key={cs.title}
                className="group grid gap-5 rounded-[1rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05] lg:grid-cols-[0.16fr_0.84fr]"
                style={retroSurfaceStyle}
              >
                <div style={{ color: "#B8C6FF", ...pixelHeadingStyle }} className="text-xl leading-7">
                  {cs.number}
                </div>
                <div>
                  <h3 className="text-[13px] leading-6 text-white sm:text-[14px]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
                    {cs.title}
                  </h3>
                  <div className="mt-5 grid gap-5 md:grid-cols-3">
                    <div className="rounded-[0.8rem] border border-white/10 bg-neutral-950/50 p-4 sm:p-5" style={retroSurfaceStyle}>
                      <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.work.problem}</div>
                      <p className="mt-3 text-sm leading-6 text-white/68 sm:leading-7">{cs.problem}</p>
                    </div>
                    <div className="rounded-[0.8rem] border border-white/10 bg-neutral-950/50 p-4 sm:p-5" style={retroSurfaceStyle}>
                      <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.work.solution}</div>
                      <p className="mt-3 text-sm leading-6 text-white/68 sm:leading-7">{cs.solution}</p>
                    </div>
                    <div className="rounded-[0.8rem] border border-white/10 bg-neutral-950/50 p-4 sm:p-5" style={retroSurfaceStyle}>
                      <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.work.impact}</div>
                      <p className="mt-3 text-sm leading-6 text-white/68 sm:leading-7">{cs.impact}</p>
                    </div>
                  </div>
                  <div className="mt-5 rounded-[0.8rem] border border-white/10 bg-neutral-950/35 p-4 sm:p-5" style={retroSurfaceStyle}>
                    <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.work.detailsLabel}</div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {cs.details.map((detail) => (
                        <div key={detail} className="max-w-full">
                          <InfoPill>{detail}</InfoPill>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="demos" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
              {t.demos.eyebrow}
            </div>
            <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
              {t.demos.title}
            </h2>
            <p className="mt-5 text-[1rem] leading-7 text-white/70 sm:mt-6 sm:text-lg sm:leading-8">{t.demos.desc}</p>
            <div
              className="mt-8 rounded-[0.95rem] p-5 sm:p-6 text-sm leading-6 sm:leading-7"
              style={{
                border: "1px solid rgba(100,121,201,0.25)",
                backgroundColor: "rgba(100,121,201,0.10)",
                color: "#D5DEFF",
                ...retroSurfaceStyle,
              }}
            >
              {t.demos.note}
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.demos.items.map((item) => (
              <ExpandableCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
              {t.process.eyebrow}
            </div>
            <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
              {t.process.title}
            </h2>
            <p className="mt-5 text-[1rem] leading-7 text-white/70 sm:mt-6 sm:text-lg sm:leading-8">{t.process.desc}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {t.process.items.map((item) => (
              <ProcessCard key={item.step} item={item} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
                {t.principles.eyebrow}
              </div>
              <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
                {t.principles.title}
              </h2>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-neutral-900/70 p-6 sm:p-8" style={retroSurfaceStyle}>
              <div className="flex flex-wrap gap-3">
                {t.principles.items.map((p) => (
                  <div key={p} className="max-w-full">
                    <InfoPill>{p}</InfoPill>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div
            className="rounded-[1rem] border border-white/10 p-6 sm:p-8 lg:p-12"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(100,121,201,0.12))",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 10px 10px 0 rgba(100,121,201,0.10)",
            }}
          >
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
                  {t.founder.eyebrow}
                </div>
                <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
                  {t.founder.title}
                </h2>
                <p className="mt-5 max-w-2xl text-[1rem] leading-7 text-white/72 sm:mt-6 sm:text-lg sm:leading-8">{t.founder.desc}</p>
              </div>
              <div className="rounded-[0.95rem] border border-white/10 bg-neutral-950/60 p-5 sm:p-6" style={retroSurfaceStyle}>
                <div className="text-sm uppercase tracking-[0.24em] text-white/45">{t.founder.label}</div>
                <div className="mt-4 grid gap-3 text-sm text-white/70 sm:grid-cols-2">
                  {t.founder.items.map((item) => (
                    <div key={item} className="rounded-[0.8rem] border border-white/10 p-3.5 sm:p-4" style={retroSurfaceStyle}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 pt-10 lg:px-8 lg:pb-28 lg:pt-12">
          <div className="grid gap-8 rounded-[1rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[1fr_0.85fr] lg:p-12" style={retroSurfaceStyle}>
            <div>
              <div style={{ color: "rgba(184,198,255,0.9)", ...pixelHeadingStyle, letterSpacing: '0.08em' }} className="text-[11px] font-medium uppercase">
                {t.contact.eyebrow}
              </div>
              <h2 className="mt-4 max-w-[16ch] text-[1.85rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[2.45rem]">
                {t.contact.title}
              </h2>
              <p className="mt-5 max-w-2xl text-[1rem] leading-7 text-white/70 sm:mt-6 sm:text-lg sm:leading-8">{t.contact.desc}</p>
            </div>
            <div className="rounded-[0.95rem] border border-white/10 bg-neutral-900/78 p-5 sm:p-6 lg:p-7" style={retroSurfaceStyle}>
              <div className="space-y-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.contact.email}</div>
                  <div className="mt-2 text-lg font-medium text-white">{t.contactEmail}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.contact.linkedin}</div>
                  <div className="mt-2 text-lg font-medium text-white">{t.linkedinName}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.contact.focus}</div>
                  <div className="mt-2 text-sm leading-6 text-white/65 sm:leading-7">{t.contact.focusText}</div>
                </div>
              </div>
              <div className="mt-8">
                <PrimaryButton>{t.contact.button}</PrimaryButton>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
