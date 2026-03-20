import Link from "next/link";
import { ArrowRight, Check, Clapperboard, Crown, PlayCircle, Sparkles, WandSparkles } from "lucide-react";

const steps = [
  {
    title: "Describe the video",
    copy: "Write a cinematic prompt, choose a visual style, and set duration plus resolution."
  },
  {
    title: "EchoesEngine renders locally",
    copy: "The app forwards requests to your EchoesEngine server, tracks status, and streams progress live."
  },
  {
    title: "Preview and share",
    copy: "Watch the finished MP4 in-browser, download it instantly, or copy a public create link."
  }
];

const generatorFeatures = [
  "Prompt-driven scene generation",
  "Nebula, aurora, galaxy, and cosmic styles",
  "Status polling with render-stage feedback",
  "Inline MP4 preview and download flow"
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-aura text-slate-50">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.2),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(255,138,61,0.16),transparent_26%)]" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <header className="glass flex items-center justify-between rounded-[2rem] border border-line px-5 py-4 shadow-panel sm:px-6">
            <div>
              <div className="text-xs uppercase tracking-[0.28em] text-cyan-200">EchoesStudio</div>
              <div className="mt-1 text-sm text-slate-400">Public deployment shell for EchoesEngine</div>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <a href="#pricing" className="text-sm text-slate-300 transition hover:text-white">
                Pricing
              </a>
              <Link
                href="/create"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
              >
                Open Generator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.26em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                EchoesEngine AI Video Generator
              </div>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Generate cinematic AI video with a clean public workflow.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                EchoesStudio turns your local EchoesEngine runtime into a deployable creation surface with guided generation,
                pricing tiers, render progress, and delivery-ready downloads.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/create"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:shadow-[0_18px_60px_rgba(56,189,248,0.35)]"
                >
                  Start Creating
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  See How It Works
                  <PlayCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="glass rounded-[2rem] border border-white/10 p-6 shadow-glow">
              <div className="rounded-[1.6rem] border border-cyan-300/20 bg-slate-950/60 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Launch Surface</div>
                    <div className="mt-2 text-2xl font-semibold text-white">Public EchoesStudio</div>
                  </div>
                  <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
                    <Clapperboard className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {generatorFeatures.map((feature) => (
                    <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-slate-200">
                      <Check className="h-4 w-4 text-emerald-300" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[1.4rem] border border-amber-300/20 bg-amber-300/10 px-4 py-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-amber-200">Pricing Snapshot</div>
                  <div className="mt-3 flex flex-col gap-2 text-sm text-slate-200">
                    <div>Free: 10 second render with watermark</div>
                    <div>Pro: $5 per render</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.26em] text-cyan-200">How It Works</div>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A simple public workflow over the local engine.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="glass rounded-[2rem] border border-line px-6 py-6 shadow-panel">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-semibold text-cyan-200">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-4 sm:px-6 lg:px-8">
        <div className="glass grid gap-8 rounded-[2rem] border border-line px-6 py-8 shadow-panel lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] text-cyan-200">Generator</div>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Open the creation workspace at `/create`.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              The public route is ready for prompt-driven generation, progress polling, preview playback, MP4 downloads,
              and shareable render links.
            </p>
            <Link
              href="/create"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/20"
            >
              Launch Public Generator
              <WandSparkles className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/55 p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Workflow</div>
              <div className="mt-3 text-sm leading-7 text-slate-200">
                Prompt input, style selection, duration control, resolution presets, and live stage updates.
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/55 p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Delivery</div>
              <div className="mt-3 text-sm leading-7 text-slate-200">
                Inline preview player, MP4 download, and copyable share link built for public-facing usage.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.26em] text-cyan-200">Pricing</div>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Simple pricing for a public launch.</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass rounded-[2rem] border border-line px-6 py-8 shadow-panel">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3 text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">Free</h3>
                <p className="text-sm text-slate-400">Intro access for lightweight testing.</p>
              </div>
            </div>
            <div className="mt-8 text-4xl font-semibold text-white">$0</div>
            <div className="mt-2 text-sm text-slate-400">Up to one 10 second video with watermark.</div>
            <div className="mt-8 grid gap-3 text-sm text-slate-200">
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                <Check className="h-4 w-4 text-emerald-300" />
                10 second render cap
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                <Check className="h-4 w-4 text-emerald-300" />
                Watermarked output
              </div>
            </div>
          </article>

          <article className="glass rounded-[2rem] border border-cyan-300/20 px-6 py-8 shadow-glow">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-400/12 p-3 text-cyan-200">
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">Pro</h3>
                <p className="text-sm text-slate-400">Per-render billing for production usage.</p>
              </div>
            </div>
            <div className="mt-8 text-4xl font-semibold text-white">$5</div>
            <div className="mt-2 text-sm text-slate-400">Per render, payment integration prepared for Stripe.</div>
            <div className="mt-8 grid gap-3 text-sm text-slate-200">
              <div className="flex items-center gap-3 rounded-2xl border border-cyan-300/15 bg-cyan-300/10 px-4 py-3">
                <Check className="h-4 w-4 text-emerald-300" />
                Production checkout hook ready
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-cyan-300/15 bg-cyan-300/10 px-4 py-3">
                <Check className="h-4 w-4 text-emerald-300" />
                Download and share flow included
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
