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
        eyebrow: "Product strategy Â· workflow systems Â· chatbot experiences",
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
          value: "0â1",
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
            "Connect business goals, user journeys, and tech feasibility into something executable.",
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
              "Reduce dependency on scattered notes and memory in long-term client service.",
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
              "Customer-facing AI works when it feels guided, credible, and aligned with the brandânot merely fast at responding.",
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
              "A strong way to demonstrate product thinking and solution framingânot only generation quality.",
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
            title: "Vamidate for real use",
            desc:
              "Evaluate usefulness, tolerable risk, workflow fit, and maintenance burden so the result is more than a polished concept.",
          },
        ],
      },
      principles: {
        eyebrow: "Design principles",
        title:
          "Not just impressive â deliverable, maintainable, and credible in real operations.",
        items: [
          "Start from real workflow friction, not AI hype.",
          "Prototype quickly, but structure for practical adoption.",
          title: "æå¤æç AI è½åï¼æ´çæå¢éçæ­£ç¨å¾ä¸çäº§åãæµç¨ä¸æå¡ç³»ç»ã",
          desc: "automn.ai å¨æçä¸æ¯ãAI å¯ä»¥ååºä»ä¹å±ç¤ºãï¼èæ¯ãåå®ä¹åï¼å¢éæ¯å¦ççä¼ç¨ãå®¢æ·æ¯å¦ççæåå°ä»·å¼ããä»äº§åæ¦å¿µå°åé¨å·¥å·ä¸æµç¨è®¾è®¡ï¼é½ä»¥å¯è½å°ãå¯ç»´æ¤ä¸å¯äº¤ä»ä¸ºåæã",
          primary: "æ¥çæ¡ä¾",
          secondary: "æ¥ç Demo æ¦å¿µ",
        },
        about: {
          eyebrow: "å³äº automn.ai",
          title: "ä¸ä¸ªå´ç»äº§åãç³»ç»ä¸å®éæ§è¡å»ºç«ç Applied AI Studioã",
          paragraphs: [
            "automn.ai æ³åçï¼ä¸åªæ¯æ AI å¥è¿æä¸ªåè½ï¼èæ¯æç ç©¶ãå®éªä¸çå®å·¥ä½ç°åºçæ­£è¿æ¥èµ·æ¥ãææå¯ä»¥æ¯äº§åæ¦å¿µãå·¥ä½æµç¨ç³»ç»ãåé¨å·¥å·ãèå¤©ä½éªï¼ææ¯ä¸å¥è½å¤è¢«å±ç¤ºãè¯ä¼°ãéæ­¥è½å°ç solution narrativeã",
            ºaãyà®y.#ycê¹g*9ª(yg¢ú/¤ùaî¹¦+ùd)¹i'ùo.»ï#: #9g*9.£º/æy.*¹.':)où¥/º/æùfèºf'ù.bùd#»ï#: ïy.#z ïyaãùl$y¤jy¤é¸à z+ªyå*9¢-ù¦í9k®y¦$ùä!º)èûï#9.gú+ªyîá9îáù¡/ù¡#ù£ yîëyîí9¢©8à .YºjÚBWFöÖâæi»NX8þiþKzxÞ[z^KÙÎikk9^ûÉ®XXyÈ¾k^kXz¾xÎyÉþjÚ>XÚKØþy¨NYËikûÈÎXhÞXk>Zé¢[©Nú^hîkÉNK¸Ky..8Kº^K¸K[Ú.[ÈþX{®xëûÈÎiÈYîXhÞh¨®Zè>i[NynhXúþKªNK¹y¨NKª~Y8hn{;¾{¹þ8""À¢ÒÀ¢ÒÀ¢7FG3¢°¢²fÇVS¢$"ÂÆ&VÃ¢.KÞiþh¨¢[Ù>hYZKNX©þ;ÞûÈÎÎiþiKîù¾Kª~Y88iÈÞXªKîiz^[ù
^kXz¾xÎ8""ÒÀ¢²fÇVS¢#(i#"ÂÆ&VÃ¢.K¸îÈk.j+>yn8Kª~Y8g&Öæ~8XéþYè¾X6öÇWFöâXùK¨¾ûÈÎ;Þ;Þ[ú¾	þ[Ú.hXúþêë®y¨NhiéÎ8""ÒÀ¢²fÇVS¢.zÎ;Ò"ÂÆ&VÃ¢.YÎi{n>Kª~Y88[z^z¾8ëîê8ù
^KîZûZInk)þ	®ûÈÎêikji»NZëi>*¾yÉþjÚ>x~yJ8""ÒÀ¢ÒÀ¢æGW7G'¢°¢WV'&÷s¢.ÎK®ÞYËYË®iò"À¢FFÆS¢$yÉþjÚ>XùhÊ^K»~XÎy¨NYËikûÈÎ[è[èYÊù
^xëYË®8""À¢FW63¢&WFöÖâæiÈ.YyJYÊ*>zxÞKúhþXniZ>8J>K»¾zK«®kXXª8iÈÞXªJxþXø¹[ªnKéÞYnXØþKÙÎy¨NxêþZ(>8.xÞx+KÞiþZI®iKîKK¢[z^X[~ûÈÎÎiþêXéþiÊÎZHÞiØ.y¨N[z^KÙÎi»NZëi>ûÞ®8KªNhê^Kîz>Zé®h~Î8""À¢FV×3¢°¢²FFÆS¢$BiÈÞXªhùKé¾XZÎXû"Â7VÖÖ'¢.ZûZI®Zê.h~8ZI®yºî[nÎy¨NKªNK¹Yº.þiÚ^ûNûÈÎyÉþjÚ>Y»«îy¨N	®[KÞiþh¨iÊþiÊÎª¾ûÈÎÎiþZh.KÙ^êÈk.8zî)KîH{¹ÎZx¾{¸KùÞhÈk^jY®8""ÂöçG3¢².h¨®Èk.Xùi»N8'VrXøÞh8KÉ®êîë[Ù^8KªNK¹ih~K»nKîZê.h~[èiÚ^i[NYYÊYÎKiÚ[z^KÙÎH{¹ÎKÞ8""Â.[îYº.þi»N[ú¾Y8Þ[©N8xÞikhé.[¨þKúîjÚ>KÉXX{ª~ûÈÎXxþ[	föÆÆ÷r×WhèYÊKÞYÎK«®KîKÞYÎ[z^X[~K¾{Ny¨Nh8^Xk^8""Â.[Ù>zî)XùyIþi{nûÈÎKþ;Þi»N[ú¾h¸X{®y»X[>8Îiþ8KéÞYnX[>{;¾KîK¾KjÚ^ZHNynikY	8"%ÒÒÀ¢²FFÆS¢.zxK«®ix^kKî¹zºþix^kiÈÞXª"Â7VÖÖ'¢.YÊ¹zºþix^kiÈÞXªxÎûÈÎyÉþjÚ>Y»«îy¨N[è[èKÞiþKúhþiÊÎª¾ûÈÎÎiþYÊÈk.hÈ{ºÞXùXªi{nûÈÎZh.KÙ^êjøþK®xêþ¨.K¸ÞxKnKùÞhÈK{N8""ÂöçG3¢².¸nKÞix^Zê.i»Nik8XþZ[Þ>i[N8Kè¾ZInÈk.KîKNi{nx«nXk^ûÈÎþXXÞKúhþiZ>ÞYÊZI®K®z©~Xú>8""Â.h¨®XùXªÚÎhXûiË®8Y.[©~8YËhê^KîXh^:XØþ>K«®Y;Þ;Þz¸¾XÛ>ynz>y¨N[z^KÙÎKúXû~8""Â.ÞKØîYº¹[ªnZé®XniÈÞXªø~[ªnKéÞYnë[ønKîK«®[z^ÚÎûÎ[niÚ^y¨NÞ[zî8"%ÒÒÀ¢²FFÆS¢.h©^XNynJ.iÈÞXªYº.ò"Â7VÖÖ'¢.îzî[ÈþynJ.iÈÞXªKéÞYnKúK»¾8ë[ønKî[þiÉþùî{ºÞh
~8$iÈ.YX®y¨NûÈÎiþ[îùzxÞX[>{;¾KùÞyYJxþûÈÎÎKÞiþXùnKº>K«®iÊÎª¾8""ÂöçG3¢².i[NynZê.h~8Îiþ8Èk.88îXþZ[ÞKîK©.XªH{¹ÎûÈÎêiÈÞXª[»n{ºÞh
~i»Nz>Zé®8""Â.êynJ.îzîy¨NXNijÞ[»®z¸¾YÊi»NZèÎi[Ny¨N[z^KÙÎK®K¾ih~K®ûÈÎÎKÞiþ»niZ>zÉNëKîK®K«®XÛ8""Â.h¨®XéþiÊÎHn[Ëy¨Në[ønYè¾iÈÞXªûÈÎÚÎhi»NZèXZ8XúþhÈ{ºÞy¨NùKÙÎik[Èþ8"%ÒÒÀ¢²FFÆS¢.{+îY8Kº>ynKîKi>YXb"Â7VÖÖ'¢.Y8xÎ8[©>ZÙ8kK¾Xª8x~JÞKî
^H[z^KÙÎZëi>ZKhê~ûÈÎ	®[KÞiþYºK®K¨¾h8^ZJ®ZI®ûÈÎÎiþYºK®H{¹ÎXniZ>YÊZJ®ZI®{«þK®8""ÂöçG3¢².h¨®Y8xÎk)þ	®8x~JÞ¨.ZXþ8iÊÎYË
^H8[©>ZÙkXXª8kK¾XªZèhé.KîX{®J~XØþ>i[Nhè>k^jY®y¨N[z^KÙÎkX8""Â.XØþXªYº.þ[ú¾	þh©>X{®xÞx+8k:hHþi{n{NiXþhIþy¨Nzî)ûÈÎ[nh¨®XNijÞ[»®z¸¾YÊ[Ù>XÞH{¹ÎK®8""Â.YÊKùÞyY{+îY8ÎK®{¸n¨.hIþy¨NXÞhùK¾ûÈÎêù
^i»NZëi>zêyn8"%ÒÒÀ¢²FFÆS¢.z®Z©.KÙ>KâæfÇVVæ6W"Xªh²"Â7VÖÖ'¢.ZûX¾KÙÎ^iÚ^ûNûÈÎY»«îy¨N;èiÚ^KÞXú®iþKª~Xh^ZëûÈÎÎiþZh.KÙ^YÊKÞZKXë¾K¾ZûÎiØ>y¨Nh8^Xk^K¾zêyn{JiÙ8Îz¾8YKÙÎKîYXnK®Xk>zÙn8""ÂöçG3¢².h¨®[Ûû>{JiÙ8ih~jØzþ8YKÙÎÈk.KîKNi{nx«nXk^ûÈÎþXXÞKúhþiZ>ÞYÊZI®K®z©~Xú>8""Â.XØþXªZHNynY8xÎYKÙÎXnkX8Y¹îZHÞ8KªNK¹ûÞ®KîYî{ºÞXØþKÙÎ8""Â.ê[þYè¾Yº.þKþ;ÞiÈjùNè>z>Zé®y¨N[z^KÙÎ{;¾{¹þûÈÎYÎi{nKùÞyYX¾KÙÎ^iÊÎK«®y¨NhèÎhê~hIþ8"%ÒÒÀ¢²FFÆS¢.hþYËKª~Kî¹XÙ^K»~{¸þ{ª®Yº.ò"Â7VÖÖ'¢.¹XÙ^K»~{¸þ{ª®K®XªÙî[KéÞYni{n{N8{¸n¨.KîYî{ºÞyþù¾8$iÈiÈyJy¨NYËikûÈÎiþYÊ[þYiÉþkXz¾KÞ[îKÚyYKØþH{¹Î8""ÂöçG3¢².h¨®xK»nKúhþ8Zê.h~Èk.8[nyÈ¾ë[Ù^8hþKÎY¹îZHÞKîY{ªn¨.x+i[Nynhi»Nk^jY®y¨N[z^KÙÎxnY»î8""Â.XØþXªîzîhèÎhú(Nzé~8XþZ[Þ8Xk>zÙn	þ[ªnKîK¾KjÚRföÆÆ÷r×WûÈÎKÞêX[>{;¾K®K¾ih~ijÞhè8""Â.iJþi)KzxÞi»Nz>Zé®8i»Nîzî[Èþy¨NiÈÞXªik[ÈþûÈÎxX¾.YKúK»¾Y(Îi{niË®y»Nhê^[ÛY8Þ{¹>iéÎy¨NHYJîxêþZ(>8"%ÒÒÀ¢ÒÀ¢ÒÀ¢6öÇWFöç3¢°¢WV'&÷s¢.Xúþz>Xk>y¨Nzî)"À¢FFÆS¢.h¨êÞX«Y®yÉþy¨N;ÞX©¾i[Y	8""À¢FW63¢.yî¾ZÛÞhhIþiÈNKª~Y8XÚ^ZIîXÉ~[ÈhIþY®iþXÙ^xºÎZÙYÊy¨NKK®X©þ;Þ8.Zè>[ø^¾;ÞèÞù¾iz.iÈ[z^KÙÎik[Èþ8ÞKØîXØþKÙÎhiÊÎûÈÎ[nhùXØ~iz^[h~ÎJxþ8""À¢FV×3¢°¢²FFÆS¢.Xh^:Xªyb"Â7VÖÖ'¢.[Ù>Yº.þÈhi»N[ú¾ë~XùnK®K¾ih~8YÊiz^[[z^KÙÎKÞë~[é~i»Nz>Zé®iJþhÈi{nûÈÄXªynhÞyÉþjÚ>iÈK»~XÎ8""ÂöçG3¢²..Yyú^øniú^ú.84ô[É^ZûÎ8KÉ®êîYî{ºÞ8Xh^:iJþhÈKîZHÞiØ.jK»ni[Nyn8""Â.ëîêi{nKº^xZé®Yº.þy¨NZéî^[z^KÙÎik[ÈþK®K¾ûÈÎÎKÞiþ	®yJzîzÙNiË®YK«®¾é8""Â.Xúþi
ÞXÞiØ>8iÚ^k©KîY¹îzÙN{¹>ièNûÈÎêi[NKÙ>i»NZëi>*¾KúK»¾Kîx~yJ8"%ÒÒÀ            { title: "å·¥ä½æµç¨èªå¨å", summary: "æéåèªå¨åçï¼ä¸æ¯ææäºæï¼èæ¯é£äºåå¤åºç°ãæ¶èåä½ææ¬ãåå¾å®¹æå äººå·¥è½¬è¿°èå¤±ççå·¥ä½ã", points: ["å¸¸è§è¾å¥åæ¬æä»¶ãéå­ç¨¿ãè¡¨åãæ¶æ¯ä¸åé¨è®°å½ã","å¸¸è§è¾åºåæ¯æè¦ãå¾åãè´£ä»»åå·¥ãæ¥è¡¨ä¸åç»­æéã","éç¹ä¸æ¯ä¸ºäºèªå¨åèèªå¨åï¼èæ¯è®©æ§è¡åå¾æ´å¹²åãæ´é¡ºã"] },
            { title: "é¢åç¨æ·çèå¤©ä½éª", summary: "å¯¹å¤ç AI ä½éªè¦æç«ï¼ä¸åªæ¯è½ååºï¼èæ¯è¦è®©äººè§å¾è¢«å¼å¯¼ãè¢«çè§£ï¼èä¸ç¬¦ååçæ¬èº«ã", points: ["éå onboardingãäº§åè¯´æãæµç¨è§èä¸åå²å³ç­èç»ã","é¤äºåç­é®é¢ï¼ä¹è½åå©ç¨æ·æ´å¿«èµ°åæ¸æ¥çä¸ä¸æ­¥ã","å½ä¿¡ä»»æ¯ä½éªçä¸é¨åæ¶ï¼äºå¨èå¥ä¸è¯­æ°åæ ·éè¦ã"] },
            { title: "AI äº§åæ¢ç´¢", summary: "ä¸ä¸ªå¥½ç AI æ³æ³ï¼ä¸è¯¥åªåçå¨ç­æææ³è±¡ï¼èæ¯è¦æå½¢ç¶ãæè¾¹çï¼ä¹æå¯ä»¥å¼å§åçèµ·ç¹ã", points: ["å¨å¤ªæ©æå¥å¼åä¹åï¼ååæ¸ ]index å³å¨äºº } 1:"00", title: "åé¨ AI å©ç", problem: "å½å¢ééè¦æ´å¿«è·åä¸ä¸æãå¨æ¥å¸¸å·¥ä½ä¸­è·å¾æ´ç¨³å®æ¯ææ¶ï¼AI å©çæçæ­£æä»·å¼ã", points: ["éåç¥è¯æ¥è¯¢ãSOA å¼å¯¼ãä¼è®®åç»­ãåé¨æ¯æä¸å¤ææ¡ä»¶æ´çã","è®¾è®¡æ¶ä»¥ç¹å®å¢éçå®éå·¥ä½æ¹å¼ä¸ºä¸»ï¼èä¸æ¯éç¨é®ç­æºå¨äººé»è¾ã","å¯æ­éæéãæ¥æºä¸åç­ç»æï¼è®©æ´ä½æ´å®¹æè¢«ä¿¡ä»»ä¸éç¨ã"] },
            { step: "03", title: "åååä½éª", desc: "æè§£æ³åæ chatbotãåé¨å·¥å·ãassistant workflow ææ´åäº§åæ¦å¿µã" },
            { step: "04", title: "éªè¯çå®å¯ç¨æ§", desc: "ç¡®è®¤å®ç¨æ§ãé£é©ãæµç¨å¥ååº¦ä¸ç»´æ¤ææ¬ï¼èä¸åªæ¯ååºå¥½çç demoã" },
          ],
        },
        principles: { eyebrow: "è®¾è®¡åå", title: "ä¸åªæ¯æè¶£ï¼æ´è¦è½äº¤ä»ãè½ç»´æ¤ï¼ä¹è½è¢«ç°åºæ¥åã", items: ["ä»çå®æµç¨æ©æ¦åºåï¼èä¸æ¯è¿½é AI ç­æ½®ã","å¿«éååï¼ä½ä»ä¸å¼å§å°±æèå¦ä½è¢«éç¨ã","éè§ç¨æ·çè§£ï¼èä¸åªçæ¨¡åè½åã","è®©äº§åä»·å¼ä¸ææ¯ç°å®ç»´æå¹³è¡¡ã","æå¯è§£éæ§ä¸å¯ç»´æ¤æ§è§ä¸ºäº§åçä¸é¨åã"] },
        founder: { eyebrow: "Founder è§ç¹", title: "ä¸ºéè¦äº§åå¤æ­åä¸ææ¯æ¹åæçå¢éèè®¾è®¡ã", desc: "automn.ai ä»£è¡¨ä¸ç§ç«å¨è½¯ä»¶ãäº§åç­ç¥ãåä¸æ§è¡íâ8 Applied AI è¤æä¸ææ¯æ¹åæçå¢éèè®¾è®¡ã", desc: "automn.ai ä»£è¡¨ä¸ç§ç«å¨è½¯ä»¶ãäº§åç­ç¥ãåä¸æ§è¡è¥æ°ç¤°æåçê²½çåé¨å®å®¹ä¸çä¸ç«æ¸¬åè¢«ææçä¸ç«åã", label: "éåå¯¹è±¡", items: ["AI åçåä¸å¬å¸","äº§åå¢é","åé¨åæ°å°ç»","éè§è§£æ³çè¿è¥è"] },
        contact: { eyebrow: "èç³»", title: "æ³ä¸èµ·æé çæ­£å®ç¨ç AI äº§åæå·¥ä½æµç¨åï¼", desc: "automn.ai éåç¨æ¥è®¨è®ºæ´æç¨çç³»ç»ãæ´é¡ºçè¿è¥æµç¨ï¼ä»¥åæ´æ¥è¿äº§ååçæ§è¡æ¹åã", email: "Email", linkedin: "LinkedIn", focus: "Focus", focusText: "AI demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã",
          items: ["AI demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã", "demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã", "demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã", "demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã"], button: "æ³ä¸èµ·æé ç" },
      },
      ja: {
        ...base,
        localeLabel: "è¡èª", },
      ko: {
        ...base,
        localeLabel: "ë±Ìëª½í", },
      zh-TW: {
        ...base,
        localeLabel: "æå½¿ã­", },
      zh-CN: {
        ...base,
        localeLabel: "èº¹ï¼¯", },
      teta: { eyebrow: "Eyebrow", title: "Title", desc: "Description", primary: "Primary", secondary: "Secondary" },
    };
    });

type Locale = keyof typeof localized;
type RiccListItem = { sql]: string; summary: string; points: string[]; }; return (               <div className="text-[10px] text-white/40" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>Flow health</div>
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
                <div>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {cs.details.map((detail) => (
                  <div key={detail} className="max-w-full">
                    <InfoPill>{detail}</InfoPill>
                  </div>
                ))}
              </div>
              </div>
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
                color: "#D7E0FF",
                ...retroSurfaceStyle,
              }}
            >
              {t.demos.note}
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
              {title: "å·¥ä½æµç¨èªå¨å", summary: "æ å£å·¥ä½è®°ç¨ä¸æåä½å·¥è§å¹´ï¼ä¼å¡å¨éæ±è¿ä¸å¤æ¸æ¥ãèæ¯æ´çå¼çº§ä¸»ì§è¡´ä½æµç¨ã", points: ["éå onboardingãäº§åè¯´æãæµç¨è§èä¸åå²å³ç­èç»ã","é¤äºåç­é®é¢ï¼ä¹è½åå©ç¨æ·æ´å¿«èµ°åæ¸æ¥çä¸ä¸æ­¥ã","å½ä¿¡ä»»æ¯ä½éªçä¸é¨åæ¶ï¼äºå¨èå¥ä¸è¯­æ°åæ ·éè¦ã"] },
            { number: "02", title: "äº§åæ¢ç´¢ Copilot", problem: "å¾å¤ä¸éçæ³æ³ï¼ä¼å¡å¨éæ±è¿ä¸å¤æ¸æ¥ãMVP èå´ä¸æç¡®ï¼æé¾ä»¥è½¬æå¢éççè½è®¨è®ºçè§åææã", solution: "éè¿å¼å¯¼å¼æ´çï¼ææ©æææ³è½¬ææ¸æ¥ç product briefãèå´å»ºè®®ãé£é©æéä¸å®ä½èµ·ç¹ã", impact: "è®©äº§åæèæ´èç¦ï¼ä¹è®©å¢éæ´å¿«å½¢æå±è¯ã", details: ["å¯ç¨å¨åæ°ææ¡ãåé¨å·¥å·ãæå¡æ¢ç´¢ä¸ early-stage planningã","å¸®å¢éæ´æ©åæ¸ç¨æ·ãä»·å¼ä¸ä¸»è¦éå¶ã","éç¹ä¸åªæ¯æä»¶æ¯è¾æ¼äº®ï¼èæ¯ framing è´¨éæ´é«ã"] },
           { number: "03", title: "æ²½çè´¢æå¡å¢é", problem: "ä¼è®®ç»è®ºå¸¸æ¶å¤±å¨å¯¹è¯è®°å½ä¸é¶æ£ç¬è®°éï¼å¯¼è´åç»­è·è¿ä¸æ¸æ¥ï¼è´£ä»»ä¹å®¹ææ¨¡ç³ã", solution: "æç¬è®°æéå­ç¨¿è½¬ææè¦ãå³ç­ãå¾åãè´è´£äººä¸ä¸ä¸æ­¥ï¼è®©ä¼è®®åå®¹çæ­£è¿å¥æ§è¡ã", impact: "æå follow-up æ¸æ°åº¦ï¼åå°åç»­åä½ææ¬ã", details: ["å¯å»¶ä¼¸å°å¨ä¼ãå®¢æ·ä¼è®®ãéæ±è®¿è°ä¸è·¨é¨é¨åæ­¥ã","è½å task systemãæä»¶ç³»ç»ä¸åé¨ç¥è¯åºç»åã","ç¹å«éåä¿¡æ¯å¾å¤ä½æ§è¡èå¥å¿é¡»æ¸æ¥çå¢éã"] },
         ],
        },
        process: {
          eyebrow: "å¦ä½è¿ä½", title: "ä¸å¥ææ¨¡ç³æ³æ³æ¨è¿æå·ä½ææçæ¹æ³ã",
          desc: "å¥½ç AI demo å¢éè¿å®è¿å¢éæé«ã«ãªããå¤å¸¬ä¸ï¼éï¼ååæ¸ hue canvas ãMVP èå´ä¸åè®©åä¸å¶ä¸ä¾æ¸æ¥ã",*         items: [
            { step: "01", title: "ë¬¸ì  ëªíí", desc: "ì¬ì©ì, ìí¬íë¡ì°, ë§ì°° ì§ì , ê·¸ë¦¬ê³  ì í´ê²°í´ì¼ íëì§ë¥¼ ì ìí©ëë¤." },
            { step: "02", title: "AI demo å¨æå ãå·¥ä½æµç¨ç»ç»´ï¼èæ¯ framing è´¨éæ´é«ã", desc: "æåçè½å¨å¤ä¸ªç«å£ãæ¬å°è¥éãåºå­æµå¨ãæ´»å¨å®æä¸åºè´§åè°æ´æè¾æ¸æ¥çå·¥ä½æµã" },
            { step: "03", title: "æè§£æ³åæ chatbotãåé¨å·¥å·ãassistant workflow ææ´åäº§åæ¦å¿µã" },
            { step: "04", title: "éªè¯çå®å¯ç¨æ§", desc: "ç¡®è®¤å®ç¨æ§ãé£é©ãæµç¨å¥ååº¦ä¸ç»´æ¤ææ¬ï¼èä¸åªæ¯ååºå¥½çç demoã" },
          ],
        },
        principles: { eyebrow: "ì¤ê³ ìì¹", title: "ì¸ìì ì¸ ê²ë§ì´ ìë, ë©í ê°ë¥íê³  ì ì§ ê°ë¥íë©° ì ë¢°í  ì ìë.", items: ["AI ê³¼ë ê´ê³ ê° ìë ì¤ì  ìí¬íë¡ì° ë§ì°°ìì ììí©ëë¤.","ë¹ ë¥´ê² íë¡í íìì ë§ë¤ë ì¤ì  ì±íì ìí´ êµ¬ì¡°íí©ëë¤.","ëª¨ë¸ ë¥ë ¥ë§ì´ ìë ì¬ì©ì ëªíì±ì ì¤ì¬ì¼ë¡ ì¤ê³í©ëë¤.","ì í ê°ì¹ì ê¸°ì ì  íì¤ì ì°ê²°í©ëë¤.","ì¤ëª ê°ë¥ì±ê³¼ ì ì§ ê°ë¥ì±ì ì í ê¸°ë¥ì¼ë¡ ì·¨ê¸í©ëë¤."] },
        founder: { eyebrow: "Founder ê´ì ", title: "ì í íë¨ë ¥ê³¼ ê¸°ì ì  ë°©í¥ì± ëª¨ë íìí íì ìí´ êµ¬ì¶.", desc: "automn.aië ìíí¸ì¨ì´Â·ì í ì ëµÂ·ì¤íí¸ì ì¤íÂ·Applied AIì êµì°¨ì ììì ìì ë°©ìì ë°ìí©ëë¤.", label: "ì í© ëì", items: ["AI ë¤ì´í°ë¸ ì¤íí¸ì","ì í í,"ë´ë¶ ì´ë¸ë² ì´ì ê·¸ë£¹","ìë£¨ì ì¤ì¬ ì´ìì"] },
        contact: { eyebrow: "ë¬¸ì", title: "ì¤ì©ì ì¸ AI ì íì´ë ìí¬íë¡ì° êµ¬ì¶ì ê´ì¬ì´ ìì¼ì ê°ì?", desc: "automn.aië ë ì ì©í ìì¤í, ë ìíí ì´ì íë¦, ê·¸ë¦¬ê³  ë ì íì ê°ê¹ì´ ì¤íì ëí ëíë¥¼ ìí´ ë§ë¤ì´ì¡ìµëë¤.", email: "ì´ë©ì¼", linkedin: "LinkedIn", focus: "í¬ì»¤ì¤", focusText: "Applied AI ì í Â· ìí¬íë¡ì° ìì¤í Â· ë´ë¶ í´ Â· ì± ê²½í Â· íë¡í íì´í", button: "ë¬¸ìíê¸°" },
      },
      es: {
        ...base,
        localeLabel: "Idioma",
        nav: { about: "Scbre", industry: "Industrins", solutions: "Soluciones", work: "Casos", demos: "Demos", process: "Proceso", contact: "Contacto", cta: "Iniciar conversaciÃ³n" },
        hero: { ...base.hero, eyebrow: "E c7irategia de produto Â· Sistemas de flujo de trabajo Â· Experiencias conversacionales", builtFor: "DiseÃ±ado para la ejecuciÃ³n prÃ¡ctica de IA", title: "Convierte capacidades complejas de IA en productos, flujos de trabajo y sistemas de servicio confiables.", desc: " automn.ai se enfoca menos en mostrar lo que la IA puede hacer en teorÃ­a y mÃ¡s en darle forma a algo que los equipos puedan operar y las organizaciones mantener.", primary: "E ñÐðñÉ½ÙÈÍ½Ì°Í½¹ÉäèYÈµ½Ìô°(½ÕÐèìåÉ½ÜèObre automn.ai", title: "Un estudio de IA aplicada construido en torno a productos, sistemas y ejecuciÃ³n prÃ¡ctica.", paragraphs: ["automn.ai convierte la investigacaÃ±n en IA en conceptos de producto, sistemas de flujo de trabajo, herramientas internas y experiencias de chat que pueden demostrarse e implementarse.","El enfoque no es solo en quÃ© puede generar la IA, sino en cÃ³mo encaja en el comportamiento real del equipo y las limitaciones del negocio.","En lugar de tratar la IA como una caracterÃ­stica de moda, automn.ai la trata como un problema de diseÃ±o y ejecuciÃ³n."] },
        contact: { eyebrow: "COntacto", title: "ï°Interesado en construir produtos o flujos de trabajo de IA prÃ¡cticos?", desc: "automn.ai estÃ¡ construido para conversaciones sobre sistemas Ãºtiles, mejor flujo operativo y ejecuciÃ³n lista para productos.", email: "Correo", linkedin: "LinkedIn", focus: "Enfoque", focusText: "Produtos de IA aplicada Â· Sistemas de flujo de trabajo Â· Herramientas internas Â· Chatbot Â· Prototipado", button: "Contactar" },
      },
      de: {
        ...base,
        localeLabel: "Sprache",
        nav: { about: "ï°ber", industry: "Branchen", solutions: "LÃ¶sungan", work: "CasKdesGcouts", demos: "Demos", process: "Prozess", contact: "Kontakt", cta: "GesprÃ¤ch starten" },
        hero: { ...base.hero, eyebrow: "Produktstrategie Â· Workflow-System Â· Konversationserfachrungen", builtFor: "FÃ¼r die praktische KI-AusfÃ¼hrung entwickelt", title: "Komplexe KI-FÃ¤higkeiten in Produkte, Workflows und Servicesysteme verwandeln.", desc: "automn.ai konzentriert sich weniger darauf was KI in der Theorie kann, sondern mehr darauf ihr eine Form zu geben die Teams betreiben und Organisationen pflegen kÃ¶nnen.", primary: "Fallstudien erkunden", secondary: "Demo-Konzepte ansehen" },
        about: { eyebrow: "Ãber automn.ai", title: "Ein angewandtes KI-Studio rund um Produkte, Systeme und praktische AusfÃ¼hrung.", paragraphs: ["automn.ai verwandelt KI-Forschhung und -Experimente in Produktkonzepte, Workflow-Systeme, interne Tools und Chat-Erfahrungan die tatsÃ¤chlich demonstriert und implementiert werden kÃ¶nnen.","Der Fokus liegt nicht nur darauf was KI generieren kann, sondern wie sie in reales Teamverhalten und echte GeschÃ¤ftsbeschrÃ¤nkungen passt.","Anstatt KI als modisches Feature zu behandel betrachtet automn.ai sie als Design- und AusfÃ¼hrungsproblem."] },
        contact: { eyebrow: "Kontakt", title: "Interessiert daran praktische KI-Produkte oder Workflows zu bauen?", desc: "automn.ai ist fÃ¼r GesprÃ¤che Ã¼ber nÃ¼tzlich nutzliche Systeme, besseren Betriebsfluss und produktionsreife AusfÃ¼hrung gebaut.", email: "E-Mail", linkedin: "LinkedIn", focus: "Fokus", focusText: "Angewandte KI-Produkte Â· Workflow-Systeme Â· Interne Tools Â· Chatbot Â· Prototyping", button: "Kontakt aufnehmen" },
      },
      fr: {
        ...base,
        localeLabel: "Langue",
        nav: { about: "Ã propos", industry: "Industries", solutions: "SÙ»][ÛÈÛÜÎØ\È[[ÜÎ¶"os", process: "Processus", contact: "COntact", cta: "ÛæÖ¾Uïncer une discussion" },
        hero: { ...base.hero, eyebrow: "StraÃ©gie produit Äît·Ges de flux de travail Â· ExpÃ©riences conversationnelles", builtFor: "COnÃ§u pour l'exÃ©cution pratique de l'IA", title: "ÜPransformer des capacitÃ©s d'IA complexes en produits, flux de travail et systÃ¨mes de service fiables.", desc: "Ø]]Û[ZHÙHÛÛÙ[H[Ú[ÈÝ\ÙH]YH	ÒPH]]Z\H[0ê[ÜYH]\ÈÝ\ZHÛ\[HÜYH]YH\È0ê\]Z\\È]][^Ú]\]\ÈÜØ[\Ø][ÛÈXZ[[\[X\N^Ü\\ÈØ\ÈÙXÛÛ\NÚ\\È0ê[pïp¬ôi" },
        about: { eyebrow: "Ïpropos d'automn.ai", title: "â{n Ã®FÆ[e construit autour des produits, des systÃ¨mes et de l'exÃ£ution pratique.", paragraphs: ["automn.ai transforme la recherche en IA en concepts de produits, systÃ¨mes de flux de travail, outils internes et expÃ©riences de chat qui peuvent Ã§tre dÃ©montrÃ¨s et implÃ©mementÃ©s.","L'accent n'est pas seulement sur ce que l'IA peut gÃ©ng mais sur comment elle s'intÃ¨gre dans le comportement rÃ¥el des Ã©Åuipes et les contraintes de l.      <h3 className="text-[13px] leading-6 text-white sm:text-[14px]" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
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
  (          className="absolute left-[-8rem] top-[-8rem] h-[30rem] w-[30rem] rounded-full blur-3xl"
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
                className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white-62"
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
                <PrimaryButton onClick={() => scrollToSection("demos")}>{t.hero.primary}</PrimaryButton>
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
                    <div className="mt-2 text-sm leading-6 text-white-58">{item.label}</div>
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
                style={{ borderRadius: "1rem", boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 12px 14px 38px rgba(0,0,0,0.3)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 18% 12%, rgba(141,160,230,0.22), transparent 28%), radial-gradient(circle at 78% 16%, rgba(100,121,201,0.14), transparent 26%), linear-gradient(135deg, rgba(100,121,201,0.10), transparent 48%, rgba(141,160,230,0.06))",
                  }}
                />

                <div className="relative rounded-[0.88rem] border border-white/10 bg-white/[0.03] p-4 
sm:p-5" style={retroSurfaceStyle}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[10px] text-white/42" style={{ ...pixelHeadingStyle, letterSpacing: '0.08em' }}>
                        automn.ai workspace
                      </div>
                      <div className="mt-2 text-lg font-semibold text-white sm:text-[1.2rem]">
                        One operating view for execution.
                      </div>
                    </div>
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
   ); }
                 <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.contactEmail}</div>
                  <div className="mt-2 text-lg font-medium text-white">{t.contactEmail}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">{t.contact.linkedin}</div>
                  <div className="mt-2 text-lg font-medium text-white">{t.linkedinName}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
