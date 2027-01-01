import copy from "@/data/editorial.json";
import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

export const GET: APIRoute = async (context) => {
  const posts = (await getCollection("posts", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );

  // Astro `context.site` is the bare site (e.g. https://sofiayan.cc)
  // We need to combine it with `import.meta.env.BASE_URL` so the feed reflects
  // the actual deployed root (https://sofiayan.cc/).
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const origin = (context.site?.toString() ?? "https://sofiayan.cc").replace(/\/$/, "");
  const siteRoot = `${origin}${base}`;

  return rss({
    title: copy.home.meta.title.zh,
    description: copy.home.meta.description.zh,
    site: siteRoot,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.excerpt ?? "",
      // Use full URL; rss helper normalises it correctly.
      link: `${siteRoot}blog/${post.id.replace(/\.mdx?$/, "")}/`,
      categories: [...(post.data.topics ?? [post.data.category]), ...post.data.tags],
    })),
    customData: `<language>zh-tw</language>`,
  });
};
