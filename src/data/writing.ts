import { getCollection } from "astro:content";
import { writing } from "./writing-copy";
import { sitePath } from "./site";

export const postSlug = (id: string) => id.replace(/\.mdx?$/, "");
export const writingPath = (slug: string) => sitePath(`blog/${slug}/`);
export const articleLanguage = { zh: "中文原文", en: "Article in Traditional Chinese" };
export const articleContext = { zh: "本文記錄撰寫當時的團隊做法。", en: "This essay describes our team’s practices at the time of writing." };
const [a, b, c, d] = ["zero-to-ai-native", "humanities-ai-expert", "why-95-percent-ai-adoption-fails", "ai-anxiety-survival-guide"] as const;
export const featuredSlugs = [a, b, c];
export const seriesSlugs = [b, d, c, a];
export const readingLinks = {
  [a]: { url: sitePath("/work/ai-workflows/"), zh: "看完整案例", en: "Read the case study" },
  [b]: { url: sitePath("/ai-coworker-methodology/"), zh: "看 AI 同事方法論", en: "Explore the AI Coworker Methodology" },
  [c]: { url: sitePath("/#advisory"), zh: "討論企業導入", en: "Discuss AI adoption" },
  [d]: { url: sitePath("/about/"), zh: "多認識我一點", en: "More about me" },
};

export const findWriting = (slug: string) => writing[slug as keyof typeof writing];

export async function getWritingSelection(slugs: readonly string[]) {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  const bySlug = new Map(posts.map((post) => [postSlug(post.id), post]));
  return slugs.flatMap((slug) => {
    const post = bySlug.get(slug);
    return post ? [{ slug, post, ...findWriting(slug) }] : [];
  });
}

export function publishedDate(date: Date) {
  const format = (locale: string) => date.toLocaleDateString(locale, {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
  return { zh: format("zh-TW"), en: format("en") };
}
