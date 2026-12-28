import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) return new NextResponse("Resume publishing is not configured yet.", { status: 503 });
  const supabase = createSupabaseServiceClient();
  const { data: version, error } = await supabase
    .from("resume_versions")
    .select("storage_path,original_name")
    .eq("status", "published")
    .maybeSingle();
  if (error || !version) return new NextResponse("No resume is currently published.", { status: 404 });
  const download = new URL(request.url).searchParams.get("download") === "1";
  const { data, error: signedUrlError } = await supabase.storage
    .from("resume-files")
    .createSignedUrl(version.storage_path, 60, { download: download ? version.original_name : false });
  if (signedUrlError || !data?.signedUrl) return new NextResponse("Resume link is temporarily unavailable.", { status: 503 });
  return NextResponse.redirect(data.signedUrl, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
}
