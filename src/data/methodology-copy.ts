export const methodology = {
  "title": {
    "zh": "AI 同事方法論",
    "en": "The AI Coworker Methodology"
  },
  "subtitle": {
    "zh": "第一天上班，這位 AI 同事可以做哪些決定？",
    "en": "What decisions can an AI coworker make on day one?"
  },
  "intro": {
    "zh": "我在 Numbers Protocol 和團隊一起試過很多種分工。最有幫助的一個練習，是先替 AI 寫一份職務說明。它接到什麼任務、能看哪些資料、交付給誰、哪一步必須等人核准？這一頁收錄我們的六個角色範例、五個導入步驟，以及三種常見失敗。",
    "en": "At Numbers Protocol, my team and I tried many ways of sharing work with AI. One of the most useful exercises was to write a job description. What task does the AI receive? What can it access? Who gets the result, and when does a person need to approve it? Here are six example roles, five steps to get started, and three problems to watch for."
  },
  "rolesIntro": {
    "zh": "這些名字記錄了我們在不同階段怎麼拆分工作。後來，多項任務整合到 Omni。你可以把它們當成六份分工範本。",
    "en": "These names describe how we divided tasks at different stages. We later brought several workflows into Omni. Think of them as six sample job descriptions."
  }
};

export const roles = [
  {
    "name": {
      "zh": "Amy",
      "en": "Amy"
    },
    "copy": {
      "zh": "起草行銷內容。產品數字與最後發布文案由人確認。",
      "en": "Drafts marketing content. A person verifies product figures and signs off on final copy."
    }
  },
  {
    "name": {
      "zh": "Jordan",
      "en": "Jordan"
    },
    "copy": {
      "zh": "起草商務合作與追蹤信件。沒有寄送權限，由我逐封審核。",
      "en": "Drafts partnership emails and follow-ups. I review each message. Jordan has no permission to send."
    }
  },
  {
    "name": {
      "zh": "Clara",
      "en": "Clara"
    },
    "copy": {
      "zh": "回覆常見社群問題。遇到爭議或危機，轉交真人。",
      "en": "Handles routine community questions and passes sensitive situations to a person."
    }
  },
  {
    "name": {
      "zh": "小鳳",
      "en": "Xiao-Feng"
    },
    "copy": {
      "zh": "整理資料和找出重複項目。無權寫入正式資料庫。",
      "en": "Organizes data and flags duplicates. Has no write access to the production database."
    }
  },
  {
    "name": {
      "zh": "阿張",
      "en": "A-Zhang"
    },
    "copy": {
      "zh": "檢查程式碼並提出建議。合併程式碼需要工程師核准。",
      "en": "Reviews code and suggests changes. An engineer approves merges."
    }
  },
  {
    "name": {
      "zh": "老科",
      "en": "Lao-Ke"
    },
    "copy": {
      "zh": "檢查文字、用詞與翻譯。涉及原意的修改由作者決定。",
      "en": "Checks language and translations. The author decides on changes to meaning."
    }
  }
];

export const jordan = [
  {
    "zh": "人選定合作對象與目的。",
    "en": "A person selects the recipient and purpose."
  },
  {
    "zh": "Jordan 草擬合作信。",
    "en": "Jordan prepares a draft."
  },
  {
    "zh": "Sofia 檢查收件人、事實與承諾。",
    "en": "Sofia checks the recipient, facts, and commitments."
  },
  {
    "zh": "需要修改就回到草稿。若決定不寄，到此結束。核准後由人寄送。",
    "en": "Revise the draft, stop without sending, or approve it for a person to send."
  },
  {
    "zh": "記錄結果，必要時安排下一次追蹤。",
    "en": "Record the outcome and schedule a follow-up if needed."
  }
];

export const steps = [
  {
    "title": {
      "zh": "替角色取名。",
      "en": "Name the role."
    },
    "copy": {
      "zh": "選一項重複工作，找一位負責人，讓大家知道誰會接手結果。",
      "en": "Choose one recurring task and a person who will own the outcome."
    }
  },
  {
    "title": {
      "zh": "寫下權限與界線。",
      "en": "Set limits."
    },
    "copy": {
      "zh": "列出可讀的資料、可做的動作，以及需要停下來請示的情況。",
      "en": "List approved inputs, allowed actions, and situations that require a pause."
    }
  },
  {
    "title": {
      "zh": "先小規模試一週。",
      "en": "Run a small trial."
    },
    "copy": {
      "zh": "用低風險範例測試，記下哪些地方需要反覆修改。",
      "en": "Try low-risk examples for a week and note recurring edits."
    }
  },
  {
    "title": {
      "zh": "留下交接紀錄。",
      "en": "Keep a handoff record."
    },
    "copy": {
      "zh": "記下資料來源、產出版本、核准人和例外處理，避免複製不必要的敏感資訊。",
      "en": "Track sources, versions, approvals, and exceptions while keeping sensitive data to a minimum."
    }
  },
  {
    "title": {
      "zh": "定期回顧。",
      "en": "Review the results."
    },
    "copy": {
      "zh": "由負責人檢查品質與工作成效，決定擴大、修正或停止。",
      "en": "Have the owner check quality and decide whether to expand, revise, or stop."
    }
  }
];

export const pitfalls = [
  {
    "title": {
      "zh": "每次都要從頭教。",
      "en": "Every task starts from scratch."
    },
    "copy": {
      "zh": "先整理一份可更新的背景說明、資料來源和合格範例。",
      "en": "Keep an up-to-date brief, approved sources, and an example of good work."
    }
  },
  {
    "title": {
      "zh": "所有工作都交給同一個角色。",
      "en": "One role owns everything."
    },
    "copy": {
      "zh": "把任務依所需權限與審核人拆開。",
      "en": "Separate tasks by permission level and reviewer."
    }
  },
  {
    "title": {
      "zh": "只有一個人知道怎麼運作。",
      "en": "Only one person knows how it works."
    },
    "copy": {
      "zh": "請另一位同事依紀錄重做一次，找出缺少的說明。",
      "en": "Ask a teammate to repeat the task using the handoff notes and fill the gaps."
    }
  }
];

export const template = {
  "zh": "角色名稱與真人負責人：\n要改善的工作與目前的困難：\n什麼情況會啟動這項任務：\n可以讀取的資料與禁止使用的資料：\n可以自行完成的動作：\n需要誰核准的動作：\n絕對不能做的事：\n交付格式與合格範例：\n出錯時如何停止、通知與交接：\n保留哪些紀錄、由誰查看：\n一週後用什麼指標決定是否繼續：",
  "en": "Role name and human owner:\nTask and current difficulty:\nWhat starts the task:\nApproved and restricted data:\nActions allowed without approval:\nActions requiring approval and who approves:\nProhibited actions:\nExpected output and a good example:\nHow to stop, notify, and hand off when something goes wrong:\nRecords to keep and who can see them:\nWhat we will measure after one week:"
};

export const readiness = [
  {
    "zh": "我們能說清楚這次只做哪一件事嗎？",
    "en": "Can we describe the one task we’re testing?"
  },
  {
    "zh": "我們知道哪些資料與動作有權使用嗎？",
    "en": "Do we know which data and actions are authorized?"
  },
  {
    "zh": "有人負責驗收、叫停與處理例外嗎？",
    "en": "Is someone responsible for review, stopping the task, and handling exceptions?"
  }
];

export const methodFaqs = [
  {
    "question": {
      "zh": "需要幾位 AI 同事？",
      "en": "How many roles do we need?"
    },
    "answer": {
      "zh": "從一個任務開始。把第一次交接做順，再決定要不要增加角色。",
      "en": "Start with one task. Add another role once the first handoff works."
    }
  },
  {
    "question": {
      "zh": "需要工程背景嗎？",
      "en": "Do I need an engineering background?"
    },
    "answer": {
      "zh": "熟悉工作流程的人就可以先寫職務說明。需要串接系統、處理權限或部署時，再找工程團隊一起評估。",
      "en": "Anyone familiar with the work can draft the role. Bring engineers in for integrations, access controls, and deployment."
    }
  },
  {
    "question": {
      "zh": "和偶爾用聊天工具有什麼差別？",
      "en": "How does this differ from an occasional chat?"
    },
    "answer": {
      "zh": "每次執行都有明確的輸入、產出、負責人和交接方式，換個人也知道如何檢查結果。",
      "en": "Each run has defined inputs, outputs, ownership, and a handoff another person can review."
    }
  }
];
