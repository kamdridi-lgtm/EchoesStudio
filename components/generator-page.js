"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Copy,
  Download,
  LoaderCircle,
  Sparkles,
  TimerReset,
  Video
} from "lucide-react";

const API_BASE = "";
const STYLES = ["nebula", "aurora", "galaxy", "cosmic"];
const DURATIONS = [
  { label: "5 seconds", value: 5 },
  { label: "10 seconds", value: 10 },
  { label: "30 seconds", value: 30 },
  { label: "60 seconds", value: 60 }
];
const RESOLUTIONS = ["640x360", "1280x720", "1920x1080"];
const STAGE_ORDER = ["processing", "ANALYSIS", "SCENE_GENERATION", "RENDERING", "ENCODING", "FINISHED"];

const stageLabels = {
  processing: "Queued",
  ANALYSIS: "Audio Analysis",
  SCENE_GENERATION: "Scene Generation",
  RENDERING: "Rendering",
  ENCODING: "Encoding",
  FINISHED: "Finished",
  ready: "Finished",
  failed: "Failed"
};

function stageProgress(status) {
  const normalized = status === "ready" ? "FINISHED" : status;
  const index = STAGE_ORDER.indexOf(normalized);
  if (index === -1) {
    return status === "failed" ? 100 : 6;
  }
  return Math.round(((index + 1) / STAGE_ORDER.length) * 100);
}

function currentSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "";
}

export default function GeneratorPage() {
  const searchParams = useSearchParams();
  const pollRef = useRef(null);
  const [prompt, setPrompt] = useState("A cinematic celestial bloom drifting through neon dust");
  const [style, setStyle] = useState("nebula");
  const [duration, setDuration] = useState(10);
  const [resolution, setResolution] = useState("1280x720");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoPath, setVideoPath] = useState("");
  const [shareState, setShareState] = useState("idle");

  useEffect(() => {
    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
    };
  }, []);

  const progress = useMemo(() => stageProgress(status), [status]);
  const siteUrl = useMemo(() => currentSiteUrl(), []);
  const shareLink = job?.job_id && siteUrl ? `${siteUrl}/create?job=${job.job_id}` : "";

  async function pollJob(jobId) {
    const response = await fetch(`${API_BASE}/status/${jobId}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Status check failed with ${response.status}`);
    }

    const data = await response.json();
    setStatus(data.status);

    if (data.status === "FINISHED" || data.status === "ready") {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
      setVideoUrl(`${API_BASE}/video/${jobId}`);
      setVideoPath(data.video_uri || `${API_BASE}/video/${jobId}`);
    }

    if (data.status === "failed") {
      if (pollRef.current) {
        clearInterval(pollRef.current);
      }
      setError(data.failure_reason || "Rendering failed.");
    }
  }

  useEffect(() => {
    const jobId = searchParams.get("job");
    if (!jobId) {
      return;
    }

    if (pollRef.current) {
      clearInterval(pollRef.current);
    }

    setJob({ job_id: jobId });
    setStatus("processing");
    setError("");
    setVideoUrl("");
    setVideoPath("");

    pollJob(jobId).catch((pollError) => {
      setError(pollError.message);
      setStatus("failed");
    });

    pollRef.current = setInterval(() => {
      pollJob(jobId).catch((pollError) => {
        clearInterval(pollRef.current);
        setError(pollError.message);
        setStatus("failed");
      });
    }, 1600);
  }, [searchParams]);

  async function handleGenerate(event) {
    event.preventDefault();
    if (pollRef.current) {
      clearInterval(pollRef.current);
    }

    setIsSubmitting(true);
    setError("");
    setJob(null);
    setVideoUrl("");
    setVideoPath("");
    setShareState("idle");
    setStatus("processing");

    try {
      const response = await fetch(`${API_BASE}/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt,
          style,
          duration,
          resolution
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.failure_reason || data.error || "Generation request failed.");
      }

      setJob(data);
      setStatus(data.status);
      if (data.video_uri) {
        setVideoUrl(`${API_BASE}/video/${data.job_id}`);
        setVideoPath(data.video_uri);
      }

      if (data.status !== "FINISHED" && data.status !== "ready") {
        pollRef.current = setInterval(() => {
          pollJob(data.job_id).catch((pollError) => {
            clearInterval(pollRef.current);
            setError(pollError.message);
            setStatus("failed");
          });
        }, 1600);
      }
    } catch (submitError) {
      setError(submitError.message);
      setStatus("failed");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyShareLink() {
    if (!shareLink || typeof navigator === "undefined" || !navigator.clipboard) {
      setShareState("unavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(shareLink);
      setShareState("copied");
    } catch {
      setShareState("error");
    }
  }

  return (
    <main className="min-h-screen bg-aura px-4 py-8 text-slate-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="glass flex flex-col gap-5 rounded-[2rem] border border-line px-6 py-6 shadow-panel sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                EchoesEngine Public Studio
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Create and deliver EchoesEngine renders through a public-ready workflow.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Compose a prompt, tune the aesthetic, and generate a finished video through your EchoesEngine
                pipeline with preview, downloads, pricing, and shareable output links.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="glass animate-float rounded-[1.75rem] border border-white/10 px-5 py-4 shadow-glow">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Public Route</div>
                <div className="mt-2 font-mono text-sm text-cyan-200">/create</div>
              </div>
              <div className="rounded-[1.4rem] border border-amber-300/20 bg-amber-300/10 px-5 py-4">
                <div className="text-xs uppercase tracking-[0.22em] text-amber-200">Pricing</div>
                <div className="mt-2 text-sm text-slate-100">Free 10s with watermark</div>
                <div className="mt-1 text-sm text-slate-100">Pro $5 per render</div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <form
            onSubmit={handleGenerate}
            className="glass rounded-[2rem] border border-line px-6 py-6 shadow-panel sm:px-8"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
                <Clapperboard className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white">Generator</h2>
                <p className="text-sm text-slate-400">Direct to EchoesEngine through the public proxy routes.</p>
              </div>
            </div>

            <div className="space-y-6">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Prompt</span>
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  className="min-h-36 w-full rounded-[1.5rem] border border-white/10 bg-slate-950/50 px-4 py-4 text-base text-white outline-none transition focus:border-cyan-300/60 focus:bg-slate-950/70"
                  placeholder="Describe the visual energy, subject, and mood..."
                  required
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.4rem] border border-white/8 bg-white/5 px-4 py-4 text-sm text-slate-200">
                  <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Free Tier</div>
                  <div className="mt-2">10 second output with watermark for public sampling.</div>
                </div>
                <div className="rounded-[1.4rem] border border-cyan-300/15 bg-cyan-300/10 px-4 py-4 text-sm text-slate-100">
                  <div className="text-xs uppercase tracking-[0.22em] text-cyan-200">Pro Tier</div>
                  <div className="mt-2">$5 per render. Stripe endpoint prepared at `/api/payment`.</div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <Selector label="Style" options={STYLES} value={style} onChange={setStyle} />
                <Selector
                  label="Duration"
                  options={DURATIONS.map((item) => item.label)}
                  value={DURATIONS.find((item) => item.value === duration)?.label}
                  onChange={(value) => {
                    const match = DURATIONS.find((item) => item.label === value);
                    setDuration(match?.value ?? 10);
                  }}
                />
                <Selector label="Resolution" options={RESOLUTIONS} value={resolution} onChange={setResolution} />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-[1.5rem] bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-4 text-base font-semibold text-slate-950 transition hover:scale-[1.01] hover:shadow-[0_18px_60px_rgba(56,189,248,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />}
                {isSubmitting ? "Submitting..." : "Generate Video"}
              </button>

              <div className="flex items-center justify-between rounded-[1.4rem] border border-white/8 bg-slate-950/45 px-4 py-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                <span>Public create route</span>
                <Link href="/" className="text-cyan-200 transition hover:text-white">
                  Back To Landing
                </Link>
              </div>
            </div>
          </form>

          <div className="space-y-6">
            <section className="glass rounded-[2rem] border border-line px-6 py-6 shadow-panel sm:px-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-amber-400/10 p-3 text-amber-200">
                  <TimerReset className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">Job Status</h2>
                  <p className="text-sm text-slate-400">Live polling from the EchoesEngine proxy routes.</p>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{job?.job_id ? `Job ${job.job_id}` : "Awaiting generation request"}</span>
                  <span className="font-medium text-cyan-200">{stageLabels[status] || "Idle"}</span>
                </div>

                <div className="mt-4 h-3 rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300 transition-[width] duration-700 animate-pulsebar"
                    style={{ width: `${Math.max(progress, 4)}%` }}
                  />
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-[1.2rem] border border-white/8 bg-white/5 px-4 py-3 text-sm text-slate-300">
                  {(status === "processing" || (status !== "idle" && status !== "FINISHED" && status !== "ready" && status !== "failed")) ? (
                    <LoaderCircle className="h-4 w-4 animate-spin text-cyan-200" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  )}
                  <span>
                    {status === "idle"
                      ? "No render in progress."
                      : status === "FINISHED" || status === "ready"
                        ? "Render finished and preview is ready."
                        : status === "failed"
                          ? "Render failed. Check the error message below."
                          : "Render in progress. EchoesStudio is polling the engine automatically."}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {STAGE_ORDER.map((step) => {
                    const activeIndex = STAGE_ORDER.indexOf(status === "ready" ? "FINISHED" : status);
                    const currentIndex = STAGE_ORDER.indexOf(step);
                    const completed = activeIndex >= currentIndex && activeIndex !== -1;
                    return (
                      <div
                        key={step}
                        className={`rounded-2xl border px-4 py-3 text-sm ${
                          completed
                            ? "border-cyan-300/30 bg-cyan-300/10 text-cyan-100"
                            : "border-white/8 bg-white/5 text-slate-400"
                        }`}
                      >
                        {stageLabels[step]}
                      </div>
                    );
                  })}
                </div>

                {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
                {videoPath ? <p className="mt-4 break-all text-xs text-slate-400">{videoPath}</p> : null}
              </div>
            </section>

            <section className="glass rounded-[2rem] border border-line px-6 py-6 shadow-panel sm:px-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-200">
                  <Video className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">Preview</h2>
                  <p className="text-sm text-slate-400">Watch, download, and share the completed render.</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/60 shadow-glow">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(66,214,255,0.14),transparent_42%)]" />
                {videoUrl ? (
                  <div className="relative space-y-4 p-4">
                    <div className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-black p-2 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
                      <video key={videoUrl} src={videoUrl} controls className="aspect-video w-full rounded-[1rem] bg-black" />
                    </div>
                    <div className="grid gap-3 rounded-[1.4rem] border border-white/8 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Delivery</div>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <a
                          href={videoUrl}
                          download
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/18"
                        >
                          <Download className="h-4 w-4" />
                          Download MP4
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyShareLink}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                          <Copy className="h-4 w-4" />
                          Copy Share Link
                        </button>
                      </div>
                      {shareLink ? <div className="break-all text-xs text-slate-400">{shareLink}</div> : null}
                      {shareState === "copied" ? <div className="text-xs text-emerald-300">Share link copied.</div> : null}
                      {shareState === "unavailable" ? <div className="text-xs text-amber-300">Clipboard access is unavailable in this browser context.</div> : null}
                      {shareState === "error" ? <div className="text-xs text-rose-300">Failed to copy share link.</div> : null}
                    </div>
                  </div>
                ) : (
                  <div className="relative flex aspect-video flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="rounded-full border border-white/10 bg-white/5 p-5 text-slate-300 shadow-[0_0_40px_rgba(56,189,248,0.12)]">
                      {status === "FINISHED" || status === "ready" ? (
                        <CheckCircle2 className="h-10 w-10 text-emerald-300" />
                      ) : (
                        <Video className="h-10 w-10" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-white">Your render will appear here</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                        Submit a generation request to stream status updates and load the finished video player automatically.
                      </p>
                    </div>
                    <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300 transition-[width] duration-700"
                        style={{ width: `${Math.max(progress, 4)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function Selector({ label, options, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-[1.2rem] border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/60"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
