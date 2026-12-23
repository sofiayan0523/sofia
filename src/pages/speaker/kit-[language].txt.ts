import type { APIRoute } from "astro";
import { sitePath, profile, companies } from "@/data/site";
import { speakerBio } from "@/data/speaker-copy";
import { v3Copy } from "@/data/v3-copy";

export function getStaticPaths() {
  return (["zh", "en"] as const).map(language => ({ params: { language }, props: { language } }));
}

export const GET: APIRoute<{ language: "zh" | "en" }> = ({ props: { language }, site, url }) => {
  const labels = language === "zh"
    ? { bio: "講者簡介", shortBio: "簡短介紹", roles: "現職", photos: "講者照片", portrait: "肖像", stage: "演講現場照", booking: "演講邀約" }
    : { bio: "Speaker biography", shortBio: "Short introduction", roles: "Current roles", photos: "Speaker photos", portrait: "Portrait", stage: "Onstage photo", booking: "Speaking inquiries" };
  const roles = Object.values(companies).map(({ name, role }) => `${name} · ${role[language]}`).join("\n");
  const topics = ([1, 2, 3, 4] as const).map(n => v3Copy[`talk.${n}`][language]).join("\n");
  const absolute = (path: string) => new URL(sitePath(path), site ?? url).href;
  const kit = [
    language === "zh" ? `${profile.nameZh}（${profile.name}）` : profile.name,
    `${labels.shortBio}\n${speakerBio[0][language]}`,
    `${labels.bio}\n${speakerBio.map(paragraph => paragraph[language]).join("\n\n")}`,
    `${labels.roles}\n${roles}`,
    `${v3Copy["speaking.s2"][language]}\n${topics}`,
    `${labels.photos}\n${labels.portrait} · ${absolute("/images/profile/sofia.png")}\n${labels.stage} · ${absolute("/images/profile/sofia-speak.jpg")}`,
    `${labels.booking} · ${absolute("/speaker/#booking")}`,
  ].join("\n\n");

  return new Response(`${kit}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
