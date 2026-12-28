import Link from "next/link";
import { redirect } from "next/navigation";
import { signInAdmin } from "@/app/actions/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) redirect("/admin");
  }
  return (
    <main className="admin-page">
      <div className="admin-shell">
        <div className="admin-topbar"><Link className="wordmark" href="/"><span className="wordmark-mark">DD</span><span className="wordmark-name">Disha Dhingra</span></Link><Link className="back-link" href="/">View portfolio ↗</Link></div>
        <p className="admin-label">PRIVATE ADMIN</p>
        <h1 className="admin-title">Welcome<br />back.</h1>
        <p className="admin-subtitle">Sign in to update the resume published on the portfolio.</p>
        {!isSupabaseConfigured() ? (
          <div className="admin-notice">Supabase credentials are not set yet. Follow the setup steps in <code>README.md</code> to connect the private resume manager.</div>
        ) : (
          <section className="admin-card">
            <h2>Admin sign in</h2>
            <form action={signInAdmin} className="admin-form">
              <label><span>Email</span><input autoComplete="username" name="email" required type="email" /></label>
              <label><span>Password</span><input autoComplete="current-password" name="password" required type="password" /></label>
              {error ? <p className="admin-message" role="alert">{error}</p> : null}
              <button className="button button-primary" type="submit">Sign in</button>
            </form>
          </section>
        )}
      </div>
    </main>
  );
}
