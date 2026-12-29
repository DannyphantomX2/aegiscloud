import { createClient } from "@sanity/client";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

const client = projectId
  ? createClient({ projectId, dataset: "production", apiVersion: "2025-02-19", useCdn: false })
  : null;

export type Block = { _key: string; _type: "heroBlock" | "textBlock" | "ctaBlock"; heading?: string; text?: string };
export type CmsPage = { title: string; blocks?: Block[] };

export async function getPage(slug: string): Promise<CmsPage | null> {
  "use cache";
  cacheLife("minutes");
  if (!client) return null;
  const { isEnabled } = await draftMode();
  const reader = isEnabled
    ? client.withConfig({ token: process.env.SANITY_API_READ_TOKEN, perspective: "drafts" })
    : client.withConfig({ perspective: "published" });
  return reader.fetch(`*[_type == "page" && slug.current == $slug][0]{title, blocks}`, { slug });
}

export async function getSlugs(): Promise<string[]> {
  if (!client) return [];
  return client.fetch(`*[_type == "page" && defined(slug.current)].slug.current`);
}
