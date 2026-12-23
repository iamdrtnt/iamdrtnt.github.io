import type { APIRoute } from "astro";
import { articles, articleUrl } from "../lib/articles";
import { profile } from "../data/profile";

const escape = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

export const GET: APIRoute = async ({ site }) => {
  const title = profile.name + " | Journal";
  const link = new URL("/blog/", site).href;
  const description = "Articles on clinical research, medicine, and healthcare technology.";
  const items = (await articles()).map(({ id, data }) => {
    const url = new URL(articleUrl(id), site).href;
    return `<item><title>${escape(data.title)}</title><link>${url}</link><guid>${url}</guid><description>${escape(data.description)}</description><pubDate>${data.publishDate.toUTCString()}</pubDate><category>${escape(data.category)}</category></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(title)}</title><link>${link}</link><description>${escape(description)}</description><language>en-ca</language>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml" } },
  );
};
