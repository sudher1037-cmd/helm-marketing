import { Nav } from "@/components/Nav";
import { AppPreview } from "@/components/AppPreview";
import { EmailForm } from "@/components/EmailForm";
import { FeatureGrid } from "@/components/FeatureGrid";

export default function Home() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% -5%, rgba(63,185,80,0.14), transparent 60%), radial-gradient(ellipse 700px 500px at 100% 10%, rgba(167,139,250,0.12), transparent 55%)",
        }}
      />

      <Nav />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        {/* Hero — split screen: copy left, curtain-slider preview right */}
        <section id="preview" className="grid grid-cols-1 items-start gap-14 py-10 lg:grid-cols-2 lg:gap-10 lg:py-20">
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-helm-green/35 bg-helm-green/10 px-4 py-1.5 font-mono-brand text-xs uppercase tracking-[0.12em] text-helm-green">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Private retirement &amp; FIRE planning
            </span>

            <h1 className="mt-6 text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-[56px]">
              Know where you stand.
              <br />
              Down to the dollar.
            </h1>

            <p className="mt-5 max-w-md text-lg text-text-muted">
              Helm is a private retirement &amp; FIRE planner. Every plan resolves to
              one verdict:{" "}
              <strong className="text-helm-green">SAFE</strong>,{" "}
              <strong className="text-helm-amber">TIGHT</strong>, or{" "}
              <strong className="text-helm-red">SHORTFALL</strong>.
            </p>
            <p className="mt-2 max-w-md text-sm text-text-muted">
              Also supports <strong className="text-text">India</strong> today, with
              more countries on the way.
            </p>

            <div id="signup" className="mt-8 max-w-md">
              <EmailForm />
            </div>

            <p className="mt-5 text-xs text-text-faint">
              Launching soon on the App Store &middot; free, with an optional tip.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <AppPreview />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-helm-purple/35 bg-helm-purple/10 px-4 py-1.5 font-mono-brand text-xs uppercase tracking-[0.12em] text-helm-purple">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Real tax rules, not a generic calculator
          </span>
          <h2 className="mt-4 max-w-lg text-[32px] font-extrabold leading-tight tracking-tight">
            The retirement math, done right.
          </h2>
          <p className="mt-3 max-w-xl text-text-muted">
            Helm runs the real tax and account rules for your retirement plan —
            401(k)/IRA, RMDs, and Social Security, plus India&apos;s RNOR/DTAA/SEPP
            rules for those retiring there.
          </p>
          <div className="mt-10">
            <FeatureGrid />
          </div>
        </section>

        {/* Signup band */}
        <section className="pb-24">
          <div className="rounded-[28px] border border-hairline bg-gradient-to-br from-helm-green/10 to-helm-purple/[0.06] px-8 py-14 text-center">
            <h2 className="text-[28px] font-extrabold tracking-tight">
              Get notified when Helm launches
            </h2>
            <p className="mt-2 text-text-muted">
              One email, right when it&apos;s live on the App Store. That&apos;s it.
            </p>
            <div className="mt-7">
              <EmailForm align="center" />
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl border-t border-hairline px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[19px] font-extrabold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-helm-green text-sm font-extrabold text-[#06280f]">
              H
            </span>
            Helm
          </div>
          <a
            href="mailto:helmapp.hq@gmail.com"
            className="text-sm text-text-muted transition-colors hover:text-text"
          >
            Contact
          </a>
        </div>
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-text-faint">
          Helm is a planning tool, not financial advice. Projections are estimates
          based on the assumptions you provide and can change. Consult a qualified
          financial or tax advisor for decisions specific to your situation. &copy;
          2026 Helm.
        </p>
      </footer>
    </>
  );
}
