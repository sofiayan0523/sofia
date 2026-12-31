import type { Localized } from "./site";
import content from "./editorial.json";
export default content;
export const cats = "https://www.instagram.com/shiji_zapie/reels/";
export const bookshelf = "https://wecollect.fun/home/pP5lSFvUzlHHo1oBkbF9";
export const navigation = [
  ["/blog/", "文章", "Writing"],
  ["/podcast/", "Podcast", "Podcast"],
  ["/work/", "做過的事", "Work"],
  ["/speaker/", "演講與主持", "Talks"],
  ["/about/", "關於我", "About"],
  ["/hello/", "聊聊", "Say hi"],
] as const;

export function metadata(title: Localized, intro: Localized) {
  return {
    title: { zh: title.zh + "｜Sofia Yan", en: title.en + " | Sofia Yan" },
    description: { zh: intro.zh.split("\n")[0], en: intro.en.split("\n")[0] },
  };
}
