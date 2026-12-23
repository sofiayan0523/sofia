const publicationUrl = "https://medium.com/中文人的科技新創臥底筆記";

export const mediumProfileUrl = "https://medium.com/@sofia_46483";

export const mediumWriting = {
  title: { zh: "Medium 舊文", en: "From the Medium archive" },
  intro: {
    zh: "早期在科技新創寫下的遠距工作、科技社群與 AI 產品筆記。",
    en: "Notes from my early startup days on remote work, tech communities, and AI products. The original articles are in Traditional Chinese.",
  },
  profileLink: { zh: "前往 Medium 作者頁", en: "Visit my Medium profile" },
  opensInNewTab: { zh: "（在新分頁開啟）", en: "(opens in a new tab)" },
  posts: [
    {
      title: { zh: "CatKea: 偵測應用 Q&A 篇", en: "CatKea: A Q&A on motion detection" },
      publishedAt: "2020-06-10",
      href: `${publicationUrl}/catkea-偵測應用-q-a-篇-3b3136b32a4b`,
      summary: {
        zh: "從觀察貓咪上廁所和喝水開始，聊聊家用 AI 相機的實際用途與隱私考量。",
        en: "What an AI camera can tell me about my cats’ litter box and drinking habits, and the privacy questions that come with it.",
      },
    },
    {
      title: { zh: "科技社群及黑客松臥底實錄", en: "Going undercover in tech communities and at a hackathon" },
      publishedAt: "2020-04-01",
      href: `${publicationUrl}/科技社群及黑客松臥底實錄-6c7c916320e6`,
      summary: {
        zh: "從第一次參加黑客松，回看團隊如何與社群一起做 MyLog14，以及防疫與隱私之間的取捨。",
        en: "My first hackathon, building MyLog14 with the community, and the trade-offs between pandemic response and privacy.",
      },
    },
    {
      title: { zh: "CatKea: 麻瓜手把手教學 DIY 篇", en: "CatKea: A beginner’s DIY guide" },
      publishedAt: "2020-03-25",
      href: `${publicationUrl}/catkea-diy-貓貓如廁觀察小幫手-507cec793c98`,
      summary: {
        zh: "記錄團隊怎麼把 AIKEA 的物件偵測用到貓咪身上，做成觀察貓咪如廁的小幫手。",
        en: "How our team adapted AIKEA’s object detection to keep an eye on the litter box.",
      },
    },
    {
      title: { zh: "科技新創遠距工作實錄分享", en: "What remote work looked like at our startup" },
      publishedAt: "2020-02-21",
      href: `${publicationUrl}/科技新創的遠距工作記事-5f5343763169`,
      summary: {
        zh: "寫下團隊多年遠距工作的經驗，從彈性工時、溝通方式，到怎麼維持共同的工作文化。",
        en: "What we learned over several years of remote work about flexible hours, communication, and keeping a team culture alive.",
      },
    },
  ],
};
