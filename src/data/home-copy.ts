import { fields } from "./home-copy.json";
import { sitePath, type Localized } from "./site";

export type HomeCopyId = keyof typeof fields;
export type HomeLanguage = keyof Localized;

type Field = {
  both?: string;
  zh?: string | null;
  en?: string | null;
  href?: string;
  invite?: number;
  copy?: string;
};

export const homeField = (id: HomeCopyId): Field => fields[id];
export const homeText = (id: HomeCopyId, lang: HomeLanguage) => {
  const field = homeField(id);
  return field.both ?? field[lang];
};

export const homeLocalized = (id: HomeCopyId): Localized => ({
  zh: homeText(id, "zh")!,
  en: homeText(id, "en")!,
});

export function homeHref(id: HomeCopyId) {
  const { href } = homeField(id);
  return href?.startsWith("https://sofiayan.cc/")
    ? sitePath(href.slice("https://sofiayan.cc/".length))
    : href;
}

export const inquiryTopics = ["training", "advisory", "speaking", "other"] as const;
