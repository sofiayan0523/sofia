import { companies, numbersResults, roleInProse } from "./site";

export const workIntro = {
  heading: {
    zh: "我做過的事",
    en: "Selected work"
  },
  copy: {
    zh: "從一場產品群募，到一家公司如何和 AI 一起工作。這裡收錄我參與的專案、做過的選擇，以及團隊最後做出了什麼。",
    en: "From launching a crowdfunding campaign to changing how a company works with AI, these projects show the choices I helped make and what our teams built."
  }
};

export const caseCopies = {
  omni: {
    company: {
      zh: "Omni AI",
      en: "Omni AI"
    },
    title: {
      zh: "把內部經驗做成企業能採購的服務",
      en: "Designing a service companies can buy"
    },
    summary: {
      zh: "客戶還說不清楚要做什麼時，怎麼讓他先買到有用的判斷？",
      en: "What can we offer a client who needs help deciding what to build?"
    },
    body: [
      {
        heading: {
          zh: "角色",
          en: "Role"
        },
        copy: {
          zh: `Omni AI ${companies.omni.role.zh}。我的工作包括理解企業需求、設計合作方案和開拓市場。`,
          en: `${companies.omni.role.en} at Omni AI. I work on customer discovery, service design, and market development.`
        }
      },
      {
        heading: {
          zh: "起點",
          en: "The challenge"
        },
        copy: {
          zh: "一家公司每天都要在試算表和通訊軟體之間核對資料。它知道這件事很花時間，卻還不知道要改流程、串接系統，還是導入 AI。這時候，一張完整系統的報價單很難幫它做決定。",
          en: "Imagine a team checking spreadsheets against messages every day. They know it takes too long. Should they change the process, connect their systems, or bring in AI? A quote for a complete system leaves that question unanswered."
        }
      },
      {
        heading: {
          zh: "我的判斷",
          en: "My decision"
        },
        copy: {
          zh: "我和團隊把第一步設計成可以單獨進行的需求診斷。先釐清資料從哪裡來、誰負責判斷、出錯怎麼處理。客戶可以在投入開發費用前，先決定這件事值不值得做。",
          en: "We made an initial assessment available on its own. I worked with the team to clarify where the data comes from, who makes decisions, and how errors are handled. That gives the client a way to decide whether the work is worth funding."
        }
      },
      {
        heading: {
          zh: "怎麼做",
          en: "How it works"
        },
        copy: {
          zh: "我把客戶最在意的三個問題放進合作流程。先確認問題，再把需求寫成工程團隊能評估的範圍，最後說清楚上線後的維護分工。",
          en: "I organized the engagement around three client questions. What needs fixing? What would the engineering work involve? Who will look after it once it goes live?"
        }
      },
      {
        heading: {
          zh: "團隊產出",
          en: "What we built"
        },
        copy: {
          zh: "Omni Care 公開列出軟體問題診斷、開發藍圖與代管開發維護。企業可以依需求，選擇下一步要投入的工作。",
          en: "Omni Care offers a software assessment, a development blueprint, and managed development and maintenance. Clients can choose how far to take the work."
        }
      },
      {
        heading: {
          zh: "我學到的事",
          en: "What I learned"
        },
        copy: {
          zh: "把「還需要知道什麼」寫清楚，有時候就是客戶此刻最需要的交付成果。",
          en: "Sometimes the most useful thing I can give a client is a clear account of what we still need to find out."
        }
      }
    ]
  },
  workflow: {
    company: {
      zh: "Numbers",
      en: "Numbers"
    },
    title: {
      zh: "一封合作信，AI 可以做到哪一步？",
      en: "Who gets to send the email?"
    },
    summary: {
      zh: "從問題分類、草擬回覆到商務開發，拆解人和 AI 如何分工。",
      en: "How we divided the work of classifying requests, drafting replies, and contacting potential partners."
    },
    body: [
      {
        heading: {
          zh: "角色",
          en: "Role"
        },
        copy: {
          zh: `Numbers Protocol ${companies.numbers.role.zh}。我參與團隊的 AI 導入，從行銷和商務開發流程整理出一套人機分工方法。`,
          en: `As ${roleInProse.numbers.en} at Numbers Protocol, I helped introduce AI into our work and documented how we divided marketing and business development tasks.`
        }
      },
      {
        heading: {
          zh: "起點",
          en: "The challenge"
        },
        copy: {
          zh: "團隊最早從問題分類和標準回覆草稿開始。把同樣的做法帶進商務開發後，我們遇到一個更細的問題。AI 寫好一封信，誰有權代表公司按下寄送？",
          en: "We started by classifying questions and drafting routine replies. When we brought the same approach into business development, a new question came up. Who had the authority to send a message on the company’s behalf?"
        }
      },
      {
        heading: {
          zh: "我的判斷",
          en: "My decision"
        },
        copy: {
          zh: "我把合作信拆成起草、審核和寄送。Jordan 可以起草第一封信和後續追蹤信。我逐封檢查收件人、內容和承諾，再決定是否寄出。",
          en: "I split outreach into drafting, review, and sending. Jordan could prepare the first email and follow-ups. I checked the recipient, the wording, and any commitments before deciding whether to send each message."
        }
      },
      {
        heading: {
          zh: "怎麼做",
          en: "How it works"
        },
        copy: {
          zh: "我們把任務開始的條件、需要的資料、核准點、常見錯誤和完成標準寫下來。後來團隊把多個角色的工作整合到 Omni，這些分工紀錄仍能幫助我們檢查每一步。",
          en: "We documented triggers, inputs, approvals, common mistakes, and what a good result looked like. As the team brought more work into Omni, those notes helped us review each step."
        }
      },
      {
        heading: {
          zh: "團隊歷史成果",
          en: "Historical team result"
        },
        copy: {
          zh: `Numbers 團隊曾導入 ${numbersResults.automations} 多個微自動化流程。這是團隊跨流程的紀錄，涵蓋的範圍比本頁的合作信範例更廣。`,
          en: `The Numbers team implemented over ${numbersResults.automations} small workflow automations across the company. The email example on this page illustrates one part of that work.`
        }
      },
      {
        heading: {
          zh: "我學到的事",
          en: "What I learned"
        },
        copy: {
          zh: "下次再有人說「幫我把業務開發自動化」，我會先問，哪一個決定，你一定想留在自己手上？",
          en: "When someone asks me to automate business development, I start by asking which decision they want to keep."
        }
      }
    ]
  },
  numbers: {
    company: {
      zh: "Numbers Protocol",
      en: "Numbers Protocol"
    },
    title: {
      zh: "讓更多人看懂一張照片的來歷",
      en: "Helping people trace a photo’s origins"
    },
    summary: {
      zh: "把內容溯源帶進產品上市、社群經營與媒體合作。",
      en: "How we introduced content provenance through a product launch, community work, and media partnerships."
    },
    body: [
      {
        heading: {
          zh: "角色",
          en: "Role"
        },
        copy: {
          zh: `Numbers Protocol ${companies.numbers.role.zh}，負責全球市場成長、社群與策略合作。`,
          en: `${companies.numbers.role.en} at Numbers Protocol, leading global growth, community development, and strategic partnerships.`
        }
      },
      {
        heading: {
          zh: "起點",
          en: "The challenge"
        },
        copy: {
          zh: "「內容溯源」很難只靠一個名詞說明。對拍攝者來說，問題是如何保留自己的創作紀錄。對編輯來說，問題是收到照片以後能查到什麼。",
          en: "The term “content provenance” means little on its own. A photographer wants a record of their work. An editor wants to know what they can check when a photo arrives."
        }
      },
      {
        heading: {
          zh: "我的判斷",
          en: "My decision"
        },
        copy: {
          zh: "我從使用者手上那張照片開始說。先問他想知道什麼，再示範產品能留下哪些資訊，以及哪些問題仍要靠人查證。",
          en: "I start with the photo in someone’s hands. I ask what they want to know, show what the product can record, and explain what still needs independent verification."
        }
      },
      {
        heading: {
          zh: "怎麼做",
          en: "How it works"
        },
        copy: {
          zh: "我在 Capture 的群募與上市溝通、Numbers 的社群經營和對外合作中，依照不同對象調整示範方式，也把他們的問題帶回產品討論。",
          en: "I adapted our demonstrations for the Capture campaign, the Numbers community, and prospective partners. I brought their questions back to the product team."
        }
      },
      {
        heading: {
          zh: "團隊歷史成果",
          en: "Historical team result"
        },
        copy: {
          zh: `Numbers 社群人數曾從 ${numbersResults.communityFrom} 成長至 ${numbersResults.communityTo}。這段期間的工作涵蓋產品、行銷、社群與合作夥伴的共同投入。`,
          en: `The Numbers community grew from ${numbersResults.communityFrom} to ${numbersResults.communityTo} members. Product, marketing, community, and partner teams all contributed to that work.`
        }
      },
      {
        heading: {
          zh: "我學到的事",
          en: "What I learned"
        },
        copy: {
          zh: "如果對方能說出下次收到照片時會多做哪一步查證，我就知道這次示範有用。",
          en: "I know a demo has helped when someone can tell me what they will check the next time they receive a photo."
        }
      }
    ]
  }
};

export const omniExample = [
  {
    title: {
      zh: "診斷",
      en: "Assessment"
    },
    copy: {
      zh: "核對資料最花時間的地方在哪裡？先記錄一輪實際操作。",
      en: "Which part of the check takes longest? Follow one complete run."
    }
  },
  {
    title: {
      zh: "藍圖",
      en: "Blueprint"
    },
    copy: {
      zh: "哪些欄位可以自動比對？哪些例外必須由人判斷？",
      en: "Which fields can be matched automatically? Which exceptions need a person?"
    }
  },
  {
    title: {
      zh: "開發與維護",
      en: "Build & care"
    },
    copy: {
      zh: "誰驗收結果？表格格式變更時，誰更新規則？",
      en: "Who signs off on results? Who updates the rules when the spreadsheet changes?"
    }
  }
];

export const numbersExample = [
  {
    zh: "拍攝者：我可以留下哪些創作紀錄？",
    en: "Photographer — What can I record when I create the image?"
  },
  {
    zh: "編輯：有哪些資料可以跟其他來源交叉查證？",
    en: "Editor — What can I compare with other sources?"
  },
  {
    zh: "平台：要怎麼把可查閱的紀錄呈現給讀者？",
    en: "Platform — How can readers inspect the available records?"
  }
];

export const projects = [
  {
    name: "Capture App",
    copy: {
      zh: "我擔任群募專案行銷總監，負責產品定位、上市規劃與溝通。最先要解釋的，是拍下一張照片時，留下來源紀錄對使用者有什麼幫助。",
      en: "As marketing director for the crowdfunding campaign, I led positioning and launch planning. My first job was to explain why someone might want a record of where a photo came from."
    }
  },
  {
    name: "AIKEA",
    copy: {
      zh: "一台重視隱私的 AI 相機，放進家裡會怎麼用？我負責 Kickstarter 群募的上市規劃與行銷，把產品功能寫成家庭使用情境。",
      en: "How would a family use a privacy-focused AI camera at home? I led marketing for the Kickstarter launch and turned the features into everyday scenarios."
    }
  },
  {
    name: "DT42",
    copy: {
      zh: "我在 DT42 做商務開發，和團隊從硬體設備的使用情境出發，向合作夥伴說明在裝置上執行 AI 的價值。",
      en: "At DT42, I worked in business development. I helped partners understand when it made sense to run AI directly on a device."
    }
  },
  {
    name: "Creative Origin Alliance",
    copy: {
      zh: "身為聯盟創始成員，我參與創作者、平台與技術團隊之間的對話，討論作品來源、AI 訓練與授權。",
      en: "As a founding member, I joined creators, platforms, and technology teams in discussions about the origins of creative work, AI training, and licensing."
    }
  },
  {
    name: "AI 同事方法論",
    copy: {
      zh: "我把團隊實際使用 AI 的經驗整理成五個步驟，從分配第一項任務，到留下下一位同事能接手的紀錄。",
      en: "I turned our team’s experience into five steps, from assigning a first task to keeping records another teammate can use."
    }
  },
  {
    name: "Omni Care",
    copy: {
      zh: "我參與設計企業合作方式，讓客戶可以先釐清問題，再決定是否需要開發，以及上線後由誰維護。",
      en: "I helped shape a service that lets clients define a problem, decide whether to build software, and agree on who will maintain it."
    }
  },
  {
    name: "科科 AI Shorts",
    copy: {
      zh: "我共同創辦這個 YouTube 頻道，練習用短影片講清楚一個 AI 概念、一項工具，或一個實際用法。",
      en: "I co-created this YouTube channel to explain one AI concept, tool, or use case at a time through short videos."
    }
  }
];
