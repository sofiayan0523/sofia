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
  "2027-01-06-jordan-outreach": {
    titleEn: "Why I read every partnership email Jordan drafted",
    summary: {
      zh: "下個月聊聊辦活動的事，跟下個月一起辦活動，我得先看誰的行事曆？",
      en: "Are we meeting next month to talk about an event, or are we hosting it next month? That changes whose calendar I need to check."
    }
  },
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
  },
  "2020-06-10-catkea-qa": {
    titleEn: "CatKea: A Q&A on motion detection",
    summary: {
      zh: "從觀察貓咪上廁所和喝水開始，聊聊家用 AI 相機的實際用途與隱私考量。",
      en: "What an AI camera can tell me about my cats’ litter box and drinking habits, and the privacy questions that come with it."
    }
  },
  "2020-04-01-hackathon": {
    titleEn: "Going undercover in tech communities and at a hackathon",
    summary: {
      zh: "從第一次參加黑客松，回看團隊如何與社群一起做 MyLog14，以及防疫與隱私之間的取捨。",
      en: "My first hackathon, building MyLog14 with the community, and the trade-offs between pandemic response and privacy."
    }
  },
  "2020-03-25-catkea-diy": {
    titleEn: "CatKea: A beginner’s DIY guide",
    summary: {
      zh: "記錄團隊怎麼把 AIKEA 的物件偵測用到貓咪身上，做成觀察貓咪如廁的小幫手。",
      en: "How our team adapted AIKEA’s object detection to keep an eye on the litter box."
    }
  },
  "2020-02-21-remote-work": {
    titleEn: "What remote work looked like at our startup",
    summary: {
      zh: "寫下團隊多年遠距工作的經驗，從彈性工時、溝通方式，到怎麼維持共同的工作文化。",
      en: "What we learned over several years of remote work about flexible hours, communication, and keeping a team culture alive."
    }
  }
};

export const authorBio = {
  zh: `${profile.nameZh}（${profile.name}），Omni AI ${roleInProse.omni.zh}、Numbers Protocol ${roleInProse.numbers.zh}。寫創業、企業 AI 導入與數位信任，也寫旅行。`,
  en: `${profile.name} is ${roleInProse.omni.en} at Omni AI and ${roleInProse.numbers.en} at Numbers Protocol. She writes about startups, AI adoption, digital trust, and travel.`
};
