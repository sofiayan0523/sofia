import { profile, roleInProse, numbersResults } from "./site";

export const speakerIntro = {
  title: {
    zh: "讓團隊帶著一個真實的工作問題來。",
    en: "Bring a real work problem to the room."
  },
  copy: {
    zh: "我用創業團隊的實際經驗，和聽眾一起拆解三件事。哪個流程值得先改？AI 可以做哪些決定？成果要怎麼檢查？",
    en: "Drawing on my experience in startups, I help teams answer three questions. Which workflow should we change first? What can AI decide? How will we check the results?"
  }
};

export const speakerBio = [
  {
    zh: `${profile.nameZh}（${profile.name}）是 Omni AI ${roleInProse.omni.zh}、Numbers Protocol ${roleInProse.numbers.zh}。她擁有超過十年科技新創經驗，工作橫跨邊緣 AI、產品上市、國際市場開拓與數位內容溯源。`,
    en: `${profile.name} is ${roleInProse.omni.en} at Omni AI and ${roleInProse.numbers.en} at Numbers Protocol. She has spent over a decade in tech startups, working across edge AI, product launches, international growth, and digital content provenance.`
  },
  {
    zh: "從教育與華語文教學出發，Sofia 長期關注人們如何理解、信任並採用新技術。近年她將團隊實際導入 AI 的經驗整理為「AI 同事方法論」，協助企業釐清工作分工、決策權限與人工審核流程。",
    en: "With a background in education and language teaching, Sofia explores how people learn to trust and use new technologies. She developed the AI Coworker Methodology from her team’s experience to help organizations define responsibilities, decision rights, and human review in AI workflows."
  }
];

export const topics = [
  {
    title: {
      zh: "文組人也能領導的 AI 導入",
      en: "Leading AI adoption without an engineering background"
    },
    copy: {
      zh: "給主管和非工程團隊。從熟悉的工作出發，找出一項值得試做的任務，寫下成功標準。",
      en: "Managers and non-technical teams identify a first task and define what success looks like."
    }
  },
  {
    title: {
      zh: "AI 同事方法論",
      en: "The AI Coworker Methodology"
    },
    copy: {
      zh: "用 Numbers 的例子，練習寫一份 AI 職務說明，圈出需要人核准的步驟。",
      en: "Use a Numbers example to draft a job description and mark the steps that need human approval."
    }
  },
  {
    title: {
      zh: "Code with Vibe",
      en: "Code with Vibe"
    },
    copy: {
      zh: "給創業者和產品團隊。從快速原型走到正式上線，辨識哪些工作需要工程師檢查。",
      en: "Founders and product teams learn when a prototype needs engineering review before release."
    }
  },
  {
    title: {
      zh: "AI 時代的內容信任",
      en: "Trust in digital content"
    },
    copy: {
      zh: "給媒體、平台和創作者。從一張影像出發，了解 C2PA 來源紀錄能提供哪些資訊，哪些問題仍需查證。",
      en: "Journalists, platforms, and creators examine what C2PA records can tell them about an image and what still needs checking."
    }
  }
];

export const evidence = {
  zh: `以下是 Numbers Protocol 團隊過去的整體成果，原始紀錄未載明統計期間。社群人數曾從 ${numbersResults.communityFrom} 成長至 ${numbersResults.communityTo}。團隊也曾導入超過 ${numbersResults.automations} 個微自動化流程。每次分享時，我會說明當時的工作條件，以及哪些做法適合其他團隊參考。`,
  en: `These historical figures cover the Numbers Protocol team as a whole. The original records do not specify the reporting period. The community grew from ${numbersResults.communityFrom} to ${numbersResults.communityTo} members, and the team implemented over ${numbersResults.automations} small workflow automations. In a talk, I explain the conditions behind each example and what other teams can apply.`
};

export const booking = {
  zh: "請告訴我活動日期、地點或線上形式、預計人數，以及你希望聽眾回去後能做的一件事。如果已經有預算範圍，也歡迎一起附上。",
  en: "Please share the date, location or online format, expected audience size, and one thing you’d like people to do after the session. If you have a budget range, feel free to include it."
};
