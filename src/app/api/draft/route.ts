import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const secret = process.env.DRAFT_SECRET;
  const slug = q.get("slug") ?? "";

  // The slug pattern stops this being used to redirect to another site
  if (!secret || q.get("secret") !== secret || !/^[a-z0-9-]+$/.test(slug)) {
    return new Response("Invalid preview link", { status: 401 });
  }
  (await draftMode()).enable();
  redirect(`/p/${slug}`);
}
