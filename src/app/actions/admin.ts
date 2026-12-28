"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signInAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/admin/login?error=Enter%20your%20email%20and%20password");
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=Sign-in%20failed");
  redirect("/admin");
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function uploadResume(formData: FormData) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=Not%20authorized");

  const file = formData.get("resume");
  if (!(file instanceof File) || file.size < 8 || file.size > 12 * 1024 * 1024) redirect("/admin?error=Choose%20a%20PDF%20under%2012%20MB");
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (file.type !== "application/pdf" || new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
    redirect("/admin?error=The%20file%20must%20be%20a%20valid%20PDF");
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "resume.pdf";
  const storagePath = `${user.id}/${crypto.randomUUID()}.pdf`;
  const { error: uploadError } = await supabase.storage.from("resume-files").upload(storagePath, bytes, {
    contentType: "application/pdf", upsert: false,
  });
  if (uploadError) redirect("/admin?error=Upload%20failed.%20Check%20the%20storage%20bucket%20setup.");

  const { error: rowError } = await supabase.from("resume_versions").insert({
    storage_path: storagePath,
    original_name: safeName,
    size_bytes: file.size,
    status: "draft",
    created_by: user.id,
  });
  if (rowError) {
    await supabase.storage.from("resume-files").remove([storagePath]);
    redirect("/admin?error=Resume%20upload%20could%20not%20be%20saved");
  }
  revalidatePath("/admin");
  redirect("/admin?notice=Resume%20uploaded%20as%20a%20draft");
}

export async function publishResume(formData: FormData) {
  const versionId = String(formData.get("versionId") ?? "");
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=Not%20authorized");
  const { error } = await supabase.rpc("publish_resume_version", { version_to_publish: versionId });
  if (error) redirect("/admin?error=Could%20not%20publish%20this%20resume");
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?notice=Resume%20published");
}

export async function deleteDraftResume(formData: FormData) {
  const versionId = String(formData.get("versionId") ?? "");
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=Not%20authorized");
  const { data: row } = await supabase.from("resume_versions").select("storage_path,status").eq("id", versionId).maybeSingle();
  if (!row || row.status !== "draft") redirect("/admin?error=Only%20draft%20resumes%20can%20be%20deleted");
  const { error } = await supabase.from("resume_versions").delete().eq("id", versionId);
  if (error) redirect("/admin?error=Could%20not%20delete%20draft");
  await supabase.storage.from("resume-files").remove([row.storage_path]);
  revalidatePath("/admin");
  redirect("/admin?notice=Draft%20deleted");
}
