import Link from "next/link";
import { redirect } from "next/navigation";
import { deleteDraftResume, publishResume, signOutAdmin, uploadResume } from "@/app/actions/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Props = { searchParams: Promise<{ error?: string; notice?: string }> };

export default async function AdminPage({ searchParams }: Props) {
  const { error, notice } = await searchParams;
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("portfolio_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) redirect("/admin/login?error=Not%20authorized");

  const { data: versions, error: versionsError } = await supabase
    .from("resume_versions")
    .select("id,storage_path,original_name,size_bytes,status,created_at,published_at")
    .order("created_at", { ascending: false })
    .limit(30);
  const current = versions?.find((version) => version.status === "published");
  const { data: preview } = current
    ? await supabase.storage.from("resume-files").createSignedUrl(current.storage_path, 900)
    : { data: null };

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-topbar">
          <Link className="wordmark" href="/"><span className="wordmark-mark">DD</span><span className="wordmark-name">Portfolio admin</span></Link>
          <form action={signOutAdmin}><button className="inline-action" type="submit">Sign out</button></form>
        </header>
        <p className="admin-label">PRIVATE RESUME MANAGER</p>
        <h1 className="admin-title">Keep it<br />current.</h1>
        <p className="admin-subtitle">Upload a PDF draft, preview it, then publish it when you’re ready. Only the published version can be opened from the public site.</p>
        {notice ? <p className="admin-notice" role="status">{notice}</p> : null}
        {error ? <p className="admin-notice" role="alert">{error}</p> : null}
        {versionsError ? <p className="admin-notice" role="alert">Could not load the resume history. Apply <code>supabase/migrations/0001_private_resume.sql</code> to your Supabase project.</p> : null}
        <div className="admin-grid">
          <div className="admin-stat"><span>Signed in as</span><strong className="admin-stat-email">{user.email ?? "Admin"}</strong></div>
          <div className="admin-stat"><span>Published version</span><strong>{current ? "Live" : "None"}</strong></div>
          <div className="admin-stat"><span>Stored versions</span><strong>{versions?.length ?? 0}</strong></div>
        </div>
        <section className="admin-card">
          <h2>Upload a new resume</h2>
          <p>PDF only, maximum 12 MB. New uploads start as drafts.</p>
          <form action={uploadResume} className="admin-form">
            <label><span>Resume PDF</span><input accept="application/pdf,.pdf" name="resume" required type="file" /></label>
            <button className="button button-primary" type="submit">Upload PDF</button>
          </form>
        </section>
        {current && preview?.signedUrl ? (
          <section className="admin-card">
            <h2>Current published resume</h2>
            <p>{current.original_name} · Published {current.published_at ? new Date(current.published_at).toLocaleString("en", { dateStyle: "medium" }) : ""}</p>
            <iframe className="resume-preview" title="Current published resume preview" src={preview.signedUrl} />
            <div className="admin-actions"><Link className="button button-outline" href="/resume" target="_blank">Open public resume</Link></div>
          </section>
        ) : null}
        <section className="admin-card">
          <h2>Resume history</h2>
          <p>Publishing a draft replaces the public version. Older versions stay private in storage.</p>
          {(versions?.length ?? 0) === 0 ? <p>No resume uploads yet.</p> : (
            <div className="resume-table-wrap">
              <table className="resume-table">
                <thead><tr><th>File</th><th>Uploaded</th><th>Size</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>{versions?.map((version) => (
                  <tr key={version.id}>
                    <td>{version.original_name}</td>
                    <td>{new Date(version.created_at).toLocaleDateString("en", { dateStyle: "medium" })}</td>
                    <td>{(version.size_bytes / (1024 * 1024)).toFixed(1)} MB</td>
                    <td><span className={`status-pill ${version.status}`}>{version.status}</span></td>
                    <td>
                      <div className="admin-actions">
                        {version.status === "draft" ? <><form action={publishResume}><input name="versionId" type="hidden" value={version.id} /><button className="inline-action" type="submit">Publish</button></form><form action={deleteDraftResume}><input name="versionId" type="hidden" value={version.id} /><button className="inline-action" type="submit">Delete draft</button></form></> : null}
                        <a className="inline-action" href={"/admin/resume-preview?id=" + encodeURIComponent(version.id)} rel="noreferrer" target="_blank">Preview</a>
                      </div>
                    </td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>
        <footer className="admin-footer"><span>Private portfolio tools · Session verified on the server</span><Link href="/">Return to portfolio ↗</Link></footer>
      </div>
    </main>
  );
}
