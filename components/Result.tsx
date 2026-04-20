"use client";

import { useEffect, useState } from "react";
import { buildSummary, type Answers } from "@/lib/quiz";

type Props = {
  answers: Answers;
  onRestart: () => void;
};

type Status = "loading" | "ready" | "error";

export default function Result({ answers, onRestart }: Props) {
  const [status, setStatus] = useState<Status>("loading");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const summary = buildSummary(answers);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setStatus("loading");
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers }),
        });
        const data = await res.json();
        if (!alive) return;
        if (!res.ok) {
          setError(data.error || "Something went wrong.");
          setStatus("error");
          return;
        }
        setImage(data.image);
        setStatus("ready");
      } catch (e) {
        if (!alive) return;
        setError("Network error. Please try again.");
        setStatus("error");
      }
    })();
    return () => {
      alive = false;
    };
  }, [answers]);

  const download = () => {
    if (!image) return;
    const a = document.createElement("a");
    a.href = image;
    a.download = `dream-home-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const share = async () => {
    if (!image) return;
    try {
      const res = await fetch(image);
      const blob = await res.blob();
      const file = new File([blob], "dream-home.png", { type: "image/png" });
      const shareData: ShareData = {
        title: "My Dream Home",
        text: "I just rendered my dream home with Dream Home Studio!",
        files: [file],
      };
      if (navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      /* fall through */
    }
    // Fallback: copy image to clipboard
    try {
      const res = await fetch(image);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
      alert("Image copied to clipboard!");
    } catch {
      alert("Sharing isn't supported here — please use Download.");
    }
  };

  return (
    <section className="relative mx-auto max-w-6xl px-6 pt-10 pb-24 sm:pt-16">
      <div className="flex items-center justify-between">
        <div>
          <div className="eyebrow">Your dream home</div>
          <h2 className="mt-2 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Welcome home.
          </h2>
        </div>
        <button onClick={onRestart} className="btn-ghost">
          <Refresh className="h-4 w-4" />
          Start over
        </button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* image */}
        <div className="lg:col-span-8">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-paper shadow-cozy-lg">
            <div className="relative aspect-[3/2] w-full bg-sand">
              {status === "loading" && <LoadingShimmer />}
              {status === "ready" && image && (
                <img
                  src={image}
                  alt="Your AI-generated dream home"
                  className="h-full w-full animate-fade-in object-cover"
                />
              )}
              {status === "error" && (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="text-4xl">🕯️</div>
                  <div className="font-display text-xl">We couldn't render your home</div>
                  <div className="max-w-md text-sm text-muted">{error}</div>
                  <button onClick={onRestart} className="btn-secondary mt-2">
                    Try again
                  </button>
                </div>
              )}
            </div>
          </div>

          {status === "ready" && (
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={download} className="btn-primary">
                <Download className="h-4 w-4" />
                Download HD
              </button>
              <button onClick={share} className="btn-secondary">
                <Share className="h-4 w-4" />
                Share
              </button>
              <button onClick={onRestart} className="btn-secondary">
                <Sparkles className="h-4 w-4" />
                Try another
              </button>
            </div>
          )}
        </div>

        {/* summary */}
        <aside className="lg:col-span-4">
          <div className="card p-6 sm:p-8">
            <div className="eyebrow">Your blueprint</div>
            <h3 className="mt-2 font-display text-2xl">The soul of your home</h3>
            <dl className="mt-6 space-y-4">
              {summary.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <dt className="text-xs uppercase tracking-widest text-muted">{row.label}</dt>
                  <dd className="text-right font-display text-base">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-4 rounded-3xl border border-line bg-sand/40 p-6">
            <div className="flex items-start gap-3">
              <div className="text-2xl">✉️</div>
              <div>
                <div className="font-display text-lg leading-tight">Get more dream homes</div>
                <p className="mt-1 text-sm text-muted">
                  Subscribe to our Beehiiv newsletter for curated design inspiration each week.
                </p>
                <a
                  href="#newsletter"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:text-clay"
                >
                  Subscribe →
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function LoadingShimmer() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-line border-t-terracotta" />
      </div>
      <div className="text-center">
        <div className="font-display text-2xl">Dreaming up your home…</div>
        <div className="mt-2 text-sm text-muted">This usually takes about 10–20 seconds.</div>
      </div>
      <div className="w-full max-w-sm space-y-2 px-6">
        <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-line via-sand to-line bg-[length:1000px_100%] animate-shimmer" />
        <div className="h-2 w-full rounded-full bg-gradient-to-r from-line via-sand to-line bg-[length:1000px_100%] animate-shimmer" />
        <div className="h-2 w-5/6 rounded-full bg-gradient-to-r from-line via-sand to-line bg-[length:1000px_100%] animate-shimmer" />
      </div>
    </div>
  );
}

function Download({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Share({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" strokeLinecap="round" />
    </svg>
  );
}
function Refresh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M21 12a9 9 0 11-3-6.7L21 8M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Sparkles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
