// Static career data — used by /career page.
// zh-TW + English: `*_en` fields drive the bilingual (data-l) display.

import { sitePath, type Localized } from "./site";
import { speakerPhotos } from "./speaker-photos";

export const workItems = [
  {
    title: "Capture App",
    link: "https://captureapp.xyz/",
    logo: "capture-logo.png",
  },
  {
    title: "Numbers Protocol",
    link: "https://numbersprotocol.io/",
    logo: "numbers-logo.png",
  },
  {
    title: "Omni Care",
    link: "https://care.omniai.one/",
    logo: "omni-logo.png",
  },
  {
    title: "Creative Origin Alliance",
    link: "https://github.com/creative-origin",
    logo: "coa-logo.png",
  },
  {
    title: "DT42",
    link: "https://dt42.io/",
    logo: "dt42-logo.png",
  },
  {
    title: "AIKEA",
    link: "https://www.kickstarter.com/projects/aikea5/aikea-your-private-camera-at-home/description",
    logo: "aikea-logo.png",
  },
  {
    title: "科科 AI Shorts（Keke AI Shorts）",
    link: "https://www.youtube.com/@kekeAIShorts",
    logo: "keke-ai-shorts.png",
  },
];

export const speakingItems = [
  {
    title: "Startup@Taipei「CODE WITH VIBE：新創團隊的 AI 開發避險課」（臺北市政府產業發展局，2026）",
    title_en: "Startup@Taipei \"CODE WITH VIBE: AI development risk management for startup teams\" (Taipei City Government Department of Economic Development, 2026)",
    link: "https://www.startup.taipei/index.php?action=news_detail&id=1566&typeid=1",
  },
  {
    title: "台灣雲協「AI × 生態保育 × ESG」：分享 AI 石虎路殺預警系統（以灼灼科技 DT42 商務開發總監身分，2026）",
    title_en: "Taiwan Cloud & IoT Association \"AI × Conservation × ESG\": the AI leopard-cat roadkill warning system (as BD Director, DT42, 2026)",
    link: "http://www.twcloud.org.tw/xmdoc/cont?xsmsid=0I249594489957008833&sid=0Q148741233150745798",
  },
  {
    title: "「職場必備 Vibe Coding 實作課」（經理人 Manager Today 線上課程）",
    title_en: "\"Workplace Vibe Coding hands-on course\" (Manager Today online course)",
    link: "https://portaly.cc/managertoday/product/arm5k8AXa3H4hfp5OlcF",
  },
  {
    title: "MyVideo 企業內訓：AI 導入與 Vibe Coding 實作",
    title_en: "MyVideo corporate training: AI adoption and vibe-coding practice",
  },
  {
    title: "如何辨識有價值的資訊及重建新聞信任 / Identifying Valuable Information & Rebuilding Trust in News",
    title_en: "Identifying Valuable Information & Rebuilding Trust in News",
    link: "https://feja.org.tw/78920/",
  },
  {
    title: "Surviving the AI Flood: A Fireside Chat on Trust & Revenue",
    title_en: "Surviving the AI Flood: A Fireside Chat on Trust & Revenue",
  },
  {
    title: "RightsCon 2025 周邊活動（主持與講者）",
    title_en: "RightsCon 2025 (side event host + speaker)",
    link: "https://www.accupass.com/event/2502100606231974621450",
  },
  {
    title: "2024 Meet Taipei (panelist)",
    title_en: "2024 Meet Taipei (panelist)",
    link: "https://www.youtube.com/watch?v=h-CNy_IPJP4",
  },
  {
    title: "2024 Trust Valley Official Opening (panelist)",
    title_en: "2024 Trust Valley Official Opening (panelist)",
    link: "https://events.trustvalley.tech/e/trust-village-official-opening",
  },
  {
    title: "Protecting Creativity in the Age of AI (panelist & speaker)",
    title_en: "Protecting Creativity in the Age of AI (panelist & speaker)",
    link: "https://protectingcreativity.numbersprotocol.io/",
  },
  {
    title: "AI Meets Blockchain (moderator)",
    title_en: "AI Meets Blockchain (moderator)",
    link: "https://www.youtube.com/watch?v=yN3nfFk2UJk",
  },
  {
    title: "DIGITIMES D Forum 2020 雲端大數據論壇（DT42 時期）",
    title_en: "DIGITIMES D Forum 2020 — Cloud & Big Data Forum (DT42 era)",
    link: "https://www.digitimes.com.tw/seminar/DForum_20200709/",
  },
  {
    title: "「誰說 AI 與你無關」（2020 ACCUPASS 活動，DT42 時期）",
    title_en: "\"Who Says AI Has Nothing to Do with You\" (2020 ACCUPASS event, DT42 era)",
    link: "https://www.accupass.com/event/2006291300158388164110",
  },
];

export const consultingItems = [
  {
    title: "企業 AI 需求盤點",
    title_en: "Enterprise AI needs mapping",
    description:
      "和團隊一起看客服、營運、內容生產與知識管理流程，先找出痛點、資料條件和 owner，再決定哪個場景值得優先導入 AI。",
    description_en:
      "Review customer-service, operations, content-production, and knowledge-management workflows with the team, then identify pain points, data conditions, owners, and practical AI starting points.",
  },
  {
    title: "AI Agent 工作流程設計",
    title_en: "AI Agent workflow design",
    description:
      "把 agent 的角色、權限、交接、稽核紀錄與人類 review 點寫清楚，讓 AI 工作不是一次性 demo，而是能被日常接住的流程。",
    description_en:
      "Define agent roles, permissions, handoffs, audit trails, and human review points so AI work is not a one-off demo, but a workflow daily operations can absorb.",
  },
  {
    title: "AI 工具與廠商評估",
    title_en: "AI tool and vendor evaluation",
    description:
      "協助團隊把 AI 解決方案放回自己的資料、流程、權限與預算條件裡比較，避免只看 demo 效果就做採購決策。",
    description_en:
      "Help teams compare AI solutions against their own data, workflows, permission model, and budget conditions, instead of buying from the demo alone.",
  },
  {
    title: "AI 開發避險與技術檢核",
    title_en: "AI development risk review",
    description:
      "協助新創與產品團隊判斷哪些情境適合用 Vibe Coding 快速試錯，哪些只要牽涉金流、資安、資料品質或長期維護，就必須設下工程檢核點。",
    description_en:
      "Help startup and product teams decide where vibe coding is useful for rapid experiments, and where payments, security, data quality, or long-term maintenance require explicit engineering review points.",
  },
  {
    title: "AI 治理與 TAEA 導入",
    title_en: "AI governance and TAEA adoption",
    description:
      "把 Transparent、Auditable、Explainable、Agentic 四個原則，轉成角色分工、紀錄格式、升級規則與定期 review 節奏。",
    description_en:
      "Turn Transparent, Auditable, Explainable, and Agentic principles into role design, record formats, escalation rules, and regular review cadence.",
  },
  {
    title: "Vibe Coding 工作坊",
    title_en: "Vibe-coding workshops",
    description:
      "帶非工程團隊用 AI 做出小型可運作原型，同時練習怎麼描述需求、檢查輸出、判斷風險與交接給工程或營運 owner。",
    description_en:
      "Guide non-engineering teams to build small working prototypes with AI while practicing requirements, output review, risk judgment, and handoff to engineering or operations owners.",
  },
];

export const mediaItems = [
  {
    source: "POLITICO",
    title: "討論中國針對台灣選舉的假訊息攻勢",
    title_en: "On China's disinformation campaign targeting Taiwan's elections",
    link: "https://www.politico.eu/article/china-bombards-taiwan-with-fake-news-ahead-of-election/",
  },
  {
    source: "AmCham",
    title: "討論打擊選舉假訊息和數位驗證的重要性",
    title_en: "On fighting election disinformation and why digital verification matters",
    link: "https://topics.amcham.com.tw/2024/11/the-fight-against-election-disinformation/",
  },
  {
    source: "Meet Global",
    title: "分享區塊鏈技術和數位媒體驗證的見解",
    title_en: "Insights on blockchain and digital media verification",
    link: "https://meet-global.bnext.com.tw/articles/view/47895",
  },
  {
    source: "田間 Tian Jian",
    title: "為何要保存資料檔案？",
    title_en: "Why preserve data archives?",
    link: "https://tianjiancmp.substack.com/p/427",
  },
  {
    source: "Meet 創業小聚",
    title: "嚴世紀觀點：當海水退潮後，NFT 是泡沫還是創新？",
    title_en: "Sofia Yan's view: when the tide goes out, is NFT a bubble or an innovation?",
    link: "https://meet.bnext.com.tw/articles/view/47610",
  },
  {
    source: "MakerPRO",
    title: "【OpenVINO】Edge AI 應用落地與開發實務論壇報導（DT42 時期）",
    title_en: "[OpenVINO] Edge AI deployment & development forum report (DT42 era)",
    link: "https://makerpro.cc/2019/11/applications-and-development-for-edge-ai/",
  },
];

export const podcastItems = [
  {
    source: "TEC TALK 創業不歸路",
    title: "敏捷開發思維落實遠距制度設計：專訪數據溯源新創「Numbers」共同創辦人 Sofia Yan",
    title_en: "Agile thinking for remote-first design: an interview with Numbers co-founder Sofia Yan",
    link: "https://podcasts.apple.com/us/podcast/id1529231244?i=1000532239801",
  },
  {
    source: "區塊勢",
    title: "以代幣經濟為數位影像加上溯源履歷 ft. Numbers Protocol 共同創辦人 Sofia Yan",
    title_en: "Adding provenance to digital images with token economics, ft. Numbers co-founder Sofia Yan",
    link: "https://www.blocktrend.today/p/ep143",
  },
  {
    source: "數位關鍵字",
    title: "文組人也能上手的 Vibe Coding！AI 如何協助行銷人員解決重複性工作",
    title_en: "Vibe coding even humanities folks can do: how AI helps marketers with repetitive work",
    link: "https://youtu.be/5M5de1680Jk",
  },
  {
    source: "數位關鍵字",
    title: "圖、詐騙、假新聞越來越多！技術能重建你我對網路資訊的信任？",
    title_en: "Deepfakes, scams, and fake news: can technology rebuild our trust in online information?",
    link: "https://youtu.be/DOcN-4GUQz0",
  },
  {
    source: "職場來一課",
    title: "文組生也能創建自動化流程工具！AI 如何融入工作流，提高做事效率",
    title_en: "Even humanities grads can build automation tools: weaving AI into workflows for efficiency",
    link: "https://open.spotify.com/episode/6hqxuFpmGLKAecJUuzfeqW",
  },
  {
    source: "de lab cafe",
    title: "de lab 輕鬆聊：科技麻瓜在數據新創的生存指南",
    title_en: "de lab chat: a tech muggle's survival guide inside a data startup",
    link: "https://podcasts.apple.com/tw/podcast/s1-ep-5-de-lab-輕鬆聊-科技麻瓜在數據新創的生存指南/id1538395479?i=1000500334708",
  },
  {
    source: "Numbers Network",
    title: "新世代新聞驗證：科技如何重塑我們對真實的認知",
    title_en: "Next-gen news verification: how technology reshapes our sense of what's real",
    link: "https://open.spotify.com/episode/1RJPvMew8eqiwjKBurVnQW",
  },
  {
    source: "創業新聲帶",
    title: "Numbers (上) │ 如何擊破假新聞？Numbers 推出「真相快門」以區塊鏈技術確保數據完整性",
    title_en: "Numbers (Part 1) │ Breaking fake news: the blockchain \"truth shutter\" for data integrity",
    link: "https://meet.bnext.com.tw/podcast/view/372",
  },
  {
    source: "創業新聲帶",
    title: "Numbers (下) │ 如何擊破假新聞？Numbers 推出「真相快門」以區塊鏈技術確保數據完整性",
    title_en: "Numbers (Part 2) │ Breaking fake news: the blockchain \"truth shutter\" for data integrity",
    link: "https://meet.bnext.com.tw/podcast/view/373",
  },
];

export const tecTalk = {
  title: "NTU TEC Talk（台大創創中心 S2EP1，2021）",
  title_en: "NTU TEC Talk (NTU entrepreneurship center, S2EP1, 2021)",
  link: podcastItems[0].link,
};

type AppearancePhoto = {
  src: string;
  altZh: string;
  alt: string;
} & ({ nid: string } | { width: number; height: number; fit?: "contain" });

type FeaturedAppearance = {
  title: string;
  title_en: string;
  link?: string;
  role: Localized;
  photo: AppearancePhoto;
};

export const featuredAppearances: FeaturedAppearance[] = [
  {
    ...speakingItems[0],
    role: { zh: "講者", en: "Speaker" },
    photo: speakerPhotos[0],
  },
  {
    ...speakingItems[6],
    role: { zh: "主持與講者", en: "Host and speaker" },
    photo: {
      src: sitePath("/images/speaker/rightscon-2025.webp"),
      altZh: "嚴世紀手持麥克風，在 RightsCon 2025 周邊活動台上發言",
      alt: "Sofia Yan speaking onstage at a RightsCon 2025 side event",
      width: 1280,
      height: 854,
    },
  },
  {
    ...tecTalk,
    role: { zh: "受訪者", en: "Interview guest" },
    photo: {
      src: sitePath("/images/speaker/ntu-tec-talk.webp"),
      altZh: "台大創創中心 TEC TALK 的節目封面",
      alt: "Cover artwork for NTU TEC TALK",
      width: 456,
      height: 456,
      fit: "contain",
    },
  },
];
