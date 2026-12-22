import { workItems } from "./career";
import { caseCopies, projects } from "./work-copy";
import { sitePath } from "./site";

export const cases = [
  { ...caseCopies.omni, id: "omni", slug: "omni-ai" },
  { ...caseCopies.workflow, id: "workflow", slug: "ai-workflows" },
  { ...caseCopies.numbers, id: "numbers", slug: "numbers-protocol" },
] as const;
export const casePath = (slug: string) => sitePath(`work/${slug}/`);
const projectIds = ["capture", "aikea", "dt42", "creative-origin", "methodology", "omni-care", "keke-ai-shorts"];
const originalPositions = [0, 5, 4, 3, -1, 2, 6];
const linkLabels = [
  { zh: "看產品", en: "Visit product" },
  { zh: "看群募頁", en: "View campaign" },
  { zh: "看產品", en: "Visit product" },
  { zh: "認識聯盟", en: "Visit the alliance" },
  { zh: "閱讀方法論", en: "Read the methodology" },
  { zh: "看服務", en: "Explore the service" },
  { zh: "看頻道", en: "Watch on YouTube" },
];

export const secondaryProjects = projects.map((project, index) => {
  const original = workItems[originalPositions[index]];
  return {
    ...project,
    id: projectIds[index],
    title: project.name === "科科 AI Shorts" ? { zh: project.name, en: "Keke AI Shorts" } : { zh: project.name, en: project.name },
    logo: original?.logo,
    url: original?.link ?? sitePath("ai-coworker-methodology/"),
    action: linkLabels[index],
  };
});

export const categoryGroups = [
  {
    title: { zh: "創業與事業建立", en: "Building companies" },
    cases: [cases[0], cases[2]],
    projects: [],
  },
  {
    title: { zh: "產品與市場開拓", en: "Bringing technology to market" },
    cases: [],
    projects: secondaryProjects.slice(0, 4),
  },
  {
    title: { zh: "AI 實務與企業轉型", en: "AI in practice" },
    cases: [cases[1]],
    projects: secondaryProjects.slice(4, 6),
  },
  {
    title: { zh: "個人實驗與創作", en: "Experiments & side projects" },
    cases: [],
    projects: secondaryProjects.slice(6),
  },
];
