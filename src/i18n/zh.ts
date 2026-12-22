export const zh = {
  // nav
  "nav.work": "精選作品",
  "nav.contact": "與我合作",
  "nav.home": "首頁",
  "nav.about": "關於我",
  "nav.blog": "文章",
  "nav.career": "職涯",
  "nav.speaker": "演講",
  "nav.methodology": "AI 同事方法論",

  // blog
  "blog.searchPlaceholder": "搜尋文章...",
  "blog.empty": "目前沒有這個分類的文章。",
  "blog.notFound": "找不到包含「{query}」的文章。",
  "blog.readMore": "閱讀全文",
  "blog.minRead": "分鐘閱讀",
  "blog.back": "返回文章列表",

  // categories
  "category.all": "全部文章",
  "category.travel": "旅行手記",
  "category.ai-insights": "AI 觀察",
  "category.thoughts": "隨想",

  // footer
  "footer.navigate": "網站導覽",
  "footer.connect": "連結",
  "footer.copyright": "© {year} Sofia Yan",

  // 404
  "notfound.title": "找不到頁面",
  "notfound.description": "你要找的頁面可能已被移除或不存在。",
  "notfound.home": "返回首頁",

  // common
  "common.loading": "載入中...",

  // share & react
  "share.title": "分享文章",
  "share.twitter": "分享到 X",
  "share.facebook": "分享到 Facebook",
  "share.linkedin": "分享到 LinkedIn",
  "share.line": "分享到 LINE",
  "share.copy": "複製連結",
  "share.copied": "已複製連結！",
  "react.title": "這篇文章對你有幫助嗎？",
  "react.claps": "鼓掌",
  "react.loves": "溫暖",
  "react.insights": "啟發",
  "react.amazes": "驚嘆",
} as const;

export type TranslationKey = keyof typeof zh;
