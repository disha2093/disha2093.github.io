import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) return new NextResponse("Missing resume id", { status: 400 });
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });
  const { data: admin } = await supabase.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) return new NextResponse("Forbidden", { status: 403 });
  const { data: version } = await supabase.from("resume_versions").select("storage_path").eq("id", id).maybeSingle();
  if (!version) return new NextResponse("Resume not found", { status: 404 });
  const { data, error } = await supabase.storage.from("resume-files").createSignedUrl(version.storage_path, 300);
  if (error || !data?.signedUrl) return new NextResponse("Could not create preview", { status: 500 });
  return NextResponse.redirect(data.signedUrl, { headers: { "Cache-Control": "private, no-store" } });
}
