import { about, home } from "./site-copy";
import { caseCopies, projects } from "./work-copy";
import { writing } from "./writing-copy";
import type { CopyId } from "./v3-copy";

export const keptCopy: Partial<Record<CopyId, string>> = {
  "numbers.summary": caseCopies.numbers.summary.en,
  "numbers.result": "1,000 → 130,000 Community growth",
  "method.summary": projects[4].copy.en,
  "method.result": "100+ Small workflow automations",
  "post.a": writing["zero-to-ai-native"].titleEn,
  "post.b": writing["humanities-ai-expert"].titleEn,
  "post.c": writing["ai-anxiety-survival-guide"].titleEn,
  "writing.all": "More writing",
  "stage.more": "Media & interviews",
  "contact.p": home.contactCopy.en,
  "gallery.shorts": "Keke AI Shorts",
  "story.open": about.heading.en,
  "edu.1": "a master’s degree in Teaching Chinese as a Second Language at National Chengchi University",
  "edu.2": "education at National Taipei University of Education",
  "life.p1": about.outside.en,
};
