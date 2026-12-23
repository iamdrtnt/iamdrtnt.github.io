import { getCollection, type CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"blog">;

export async function articles(): Promise<Article[]> {
  return (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) =>
      b.data.publishDate.valueOf() - a.data.publishDate.valueOf() ||
      a.id.localeCompare(b.id),
  );
}

export const readingTime = (post: Article) =>
  post.data.readingTime ??
  Math.max(1, Math.ceil((post.body || "").trim().split(/\s+/).length / 200));

export const readingLabel = (post: Article) => `${readingTime(post)} min read`;

export function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export const articleUrl = (id: string) => "/blog/" + id + "/";
