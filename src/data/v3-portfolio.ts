import { featuredAppearances, speakingItems, workItems } from "./career";
import { speakerPhotos } from "./speaker-photos";
import { sitePath } from "./site";
import { caseCopies, projects } from "./work-copy";

export const logoPath = (name: string) => sitePath(`/images/logos/${name}`);

export const eventFeatures = [
  { name: "event.1", tag: "event.1.tag", record: speakingItems[0], anchor: "startup-taipei", photo: speakerPhotos[0] },
  { name: "event.2", tag: "event.2.tag", record: speakingItems[6], anchor: "rightscon", photo: featuredAppearances[1].photo },
  { name: "event.3", tag: "event.3.tag", record: speakingItems[11], anchor: "digitimes", photo: speakerPhotos[3] },
] as const;

export const selectedWork = [
  { key: "omni", href: sitePath("/work/omni-ai/"), image: { zh: sitePath("/images/work/omni-service-zh.webp"), en: sitePath("/images/work/omni-service-en.webp") }, teamResult: false },
  { key: "numbers", href: sitePath("/work/numbers-protocol/"), image: logoPath("numbers-logo.png"), teamResult: true },
  { key: "method", href: sitePath("/ai-coworker-methodology/"), image: { zh: sitePath("/images/work/method-canvas-zh.webp"), en: sitePath("/images/work/method-canvas-en.webp") }, teamResult: true },
  { key: "launch", href: sitePath("/work/#launch"), image: logoPath("aikea-logo.png"), teamResult: false },
] as const;

type GalleryKey = "omni" | "numbers" | "capture" | "aikea" | "alliance" | "method" | "care" | "shorts";
type GalleryCategory = "companies" | "products" | "ai";

export const gallery = [
  { key: "omni", category: "companies", href: sitePath("/work/omni-ai/"), image: selectedWork[0].image, copy: caseCopies.omni.summary },
  { key: "numbers", category: "companies", href: sitePath("/work/numbers-protocol/"), logo: workItems[1].logo, copy: caseCopies.numbers.summary },
  { key: "capture", category: "products", href: workItems[0].link, logo: workItems[0].logo, copy: projects[0].copy },
  { key: "aikea", category: "products", href: workItems[5].link, logo: workItems[5].logo, copy: projects[1].copy },
  { key: "alliance", category: "companies", href: workItems[3].link, logo: workItems[3].logo, copy: projects[3].copy, anchor: "creative-origin" },
  { key: "method", category: "ai", href: sitePath("/ai-coworker-methodology/"), image: selectedWork[2].image, copy: projects[4].copy, anchor: "methodology" },
  { key: "care", category: "products", href: workItems[2].link, logo: workItems[2].logo, copy: projects[5].copy, anchor: "omni-care" },
  { key: "shorts", category: "ai", href: workItems[6].link, logo: workItems[6].logo, copy: projects[6].copy, anchor: "keke-ai-shorts" },
] satisfies { key: GalleryKey; category: GalleryCategory; href: string; logo?: string; image?: { zh: string; en: string }; copy: { zh: string; en: string }; anchor?: string }[];

export const galleryFilters = ["all", "companies", "products", "ai"] as const;
