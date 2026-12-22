import type { TranslationKey } from "@/i18n";

export type Localized = { zh: string; en: string };

export const sitePath = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/?$/, "/") + path.replace(/^\//, "");

export const profile = {
  name: "Sofia Yan",
  nameZh: "嚴世紀",
  email: "sofia@numbersprotocol.io",
  linkedin: "https://tw.linkedin.com/in/sofia-yan-b6318a31",
  positioning: { zh: "AI 商業策略師、科技新創共同創辦人", en: "AI Business Strategist & Startup Co-founder" },
  tagline: { zh: "對技術充滿好奇，也認真把它用好。", en: "Curious about technology. Serious about making it work." },
};

export const companies = {
  omni: {
    name: "Omni AI",
    url: "https://omniai.one/",
    role: { zh: "共同創辦人暨商務長", en: "Co-founder & Chief Business Officer" },
  },
  numbers: {
    name: "Numbers Protocol",
    url: "https://numbersprotocol.io/",
    role: { zh: "共同創辦人暨成長策略長", en: "Co-founder & Chief Growth Officer" },
  },
};

export const roleInProse = {
  omni: { zh: companies.omni.role.zh, en: companies.omni.role.en.replace("Co-founder &", "co-founder and") },
  numbers: { zh: companies.numbers.role.zh, en: companies.numbers.role.en.replace("Co-founder &", "co-founder and") },
};

export const attribution = [profile.name, ...Object.values(companies).map(
  ({ name, role }) => `${role.en}, ${name}`,
)].join(" · ");

export const numbersResults = {
  communityFrom: "1,000",
  communityTo: "130,000",
  automations: 100,
  note: {
    zh: "社群與流程數字引用自 Numbers 團隊過往紀錄，未標明統計期間。",
    en: "The community and automation figures come from past Numbers team records. The reporting period was not specified.",
  },
};

export const contactSubjects = {
  partnership: { zh: "商務合作", en: "Partnership inquiry" },
  enterprise: { zh: "企業 AI 導入", en: "Enterprise AI inquiry" },
  speaking: { zh: "演講與工作坊邀約", en: "Speaking and workshop inquiry" },
};

export const navItems: { path: string; key: TranslationKey }[] = [
  { path: "/", key: "nav.home" },
  { path: "/work/", key: "nav.work" },
  { path: "/career/", key: "nav.career" },
  { path: "/ai-coworker-methodology/", key: "nav.methodology" },
  { path: "/blog/", key: "nav.blog" },
  { path: "/speaker/", key: "nav.speaker" },
  { path: "/about/", key: "nav.about" },
  { path: "/#contact", key: "nav.contact" },
];
