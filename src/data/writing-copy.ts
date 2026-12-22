import { profile, roleInProse } from "./site";

export const blogIntro = {
  title: {
    zh: "創業、AI 與生活筆記",
    en: "Notes on startups, AI, and life"
  },
  copy: {
    zh: "我把在新創裡做決定、試用 AI、改變工作方法的經驗寫在這裡。偶爾也記下一個人旅行時，路上碰到的小事。",
    en: "I write about decisions we make at startups, experiments with AI, and changes in how we work. Every so often, I share notes from a solo trip."
  }
};

export const writing = {
  "zero-to-ai-native": {
    titleEn: "How our team became AI-native",
    summary: {
      zh: "從回覆草稿到重新安排團隊分工，我們花了兩年才看懂這個變化。",
      en: "Two years of changes, from drafting replies to rethinking who does what."
    }
  },
  "humanities-ai-expert": {
    titleEn: "What a humanities background brings to AI adoption",
    summary: {
      zh: "念教育和語言，怎麼會成為帶團隊導入 AI 的起點？",
      en: "How my training in education and language shaped the way I introduce AI to teams."
    }
  },
  "why-95-percent-ai-adoption-fails": {
    titleEn: "Why AI pilots stall",
    summary: {
      zh: "工具買了、課上了，為什麼大家最後還是用回原來的做法？",
      en: "What I’ve noticed when teams return to familiar routines after an AI pilot."
    }
  },
  "ai-anxiety-survival-guide": {
    titleEn: "What AI anxiety can tell us",
    summary: {
      zh: "當 AI 開始接手熟悉的工作，我想重新想想，哪些判斷值得自己留下。",
      en: "A reflection on the judgments we want to keep as AI takes on familiar tasks."
    }
  }
};

export const authorBio = {
  zh: `${profile.nameZh}（${profile.name}），Omni AI ${roleInProse.omni.zh}、Numbers Protocol ${roleInProse.numbers.zh}。寫創業、企業 AI 導入與數位信任，也寫旅行。`,
  en: `${profile.name} is ${roleInProse.omni.en} at Omni AI and ${roleInProse.numbers.en} at Numbers Protocol. She writes about startups, AI adoption, digital trust, and travel.`
};
