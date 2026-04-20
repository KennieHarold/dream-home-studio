"use client";

type Props = {
  onStart: () => void;
};

export default function Hero({ onStart }: Props) {
  return (
    <section className="relative overflow-hidden">
      {/* warm radial glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-[600px] bg-warm-glow" />

      <div className="relative mx-auto max-w-6xl px-6 pt-10 pb-24 sm:pt-16 sm:pb-32">
        {/* nav */}
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-canvas">
              <HomeIcon className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight">
              Dream Home Studio
            </span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="#newsletter"
              className="btn-ghost"
            >
              Newsletter
            </a>
            <button onClick={onStart} className="btn-primary">
              Start the quiz
              <ArrowIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>

        {/* hero content */}
        <div className="mt-20 grid items-center gap-12 sm:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-7 animate-slide-up">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              Powered by OpenAI Image Generation
            </span>

            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Your dream home,
              <br />
              <span className="italic text-terracotta">imagined in seconds.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              A warm, thoughtful quiz. A few questions about the life you crave.
              One instant, breathtaking rendering of the home you've been picturing —
              yours to download, share, and dream into reality.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button onClick={onStart} className="btn-primary !px-8 !py-4 text-base">
                Begin your dream
                <ArrowIcon className="h-4 w-4" />
              </button>
              <a href="#how" className="btn-secondary !px-8 !py-4 text-base">
                How it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted">
              <Stat k="6" label="cozy questions" />
              <Divider />
              <Stat k="~15s" label="to render" />
              <Divider />
              <Stat k="HD" label="downloadable" />
            </div>
          </div>

          {/* preview collage */}
          <div className="lg:col-span-5">
            <PreviewCollage />
          </div>
        </div>

        {/* how it works */}
        <div id="how" className="mt-32 grid gap-6 sm:grid-cols-3">
          {[
            {
              n: "01",
              t: "Answer six cozy questions",
              d: "Style, setting, scale, feature, palette, detail.",
            },
            {
              n: "02",
              t: "We craft your prompt",
              d: "Your answers become a richly detailed vision.",
            },
            {
              n: "03",
              t: "Meet your dream home",
              d: "Instant HD render. Download. Share. Dream bigger.",
            },
          ].map((step) => (
            <div key={step.n} className="card p-6">
              <div className="eyebrow">{step.n}</div>
              <h3 className="mt-3 font-display text-xl">{step.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ k, label }: { k: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl text-ink">{k}</div>
      <div className="text-xs uppercase tracking-wider text-muted">{label}</div>
    </div>
  );
}

function Divider() {
  return <div className="h-10 w-px bg-line" />;
}

function PreviewCollage() {
  return (
    <div className="relative aspect-[4/5] w-full">
      {/* Card 1 - back */}
      <div className="absolute inset-x-6 top-0 h-[55%] animate-float rounded-3xl border border-line bg-gradient-to-br from-sand to-canvas shadow-cozy-lg [animation-delay:-2s]">
        <div className="flex h-full items-end justify-center p-6">
          <div className="w-full rounded-2xl bg-gradient-to-br from-[#D9C9B2] to-[#A85A3C] opacity-90" style={{ aspectRatio: "4/3" }}>
            <div className="flex h-full w-full items-center justify-center">
              <HouseSilhouette />
            </div>
          </div>
        </div>
      </div>
      {/* Card 2 - front */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] animate-float rounded-3xl border border-line bg-paper p-5 shadow-cozy-lg">
        <div className="h-full rounded-2xl bg-gradient-to-br from-[#8B9A7B] via-[#D4A657] to-[#C97B5A]">
          <div className="flex h-full items-center justify-center">
            <TreeSilhouette />
          </div>
        </div>
      </div>
      {/* sticker */}
      <div className="absolute -right-2 top-1/2 rotate-6 rounded-2xl border border-line bg-paper px-4 py-3 shadow-cozy">
        <div className="text-[10px] uppercase tracking-widest text-muted">Rendered</div>
        <div className="font-display text-lg leading-none">in a breath</div>
      </div>
    </div>
  );
}

function HouseSilhouette() {
  return (
    <svg viewBox="0 0 200 120" className="h-20 w-auto opacity-40" fill="none">
      <path d="M20 100 L20 60 L100 20 L180 60 L180 100 Z" stroke="white" strokeWidth="2" />
      <rect x="80" y="70" width="24" height="30" stroke="white" strokeWidth="2" />
    </svg>
  );
}
function TreeSilhouette() {
  return (
    <svg viewBox="0 0 200 160" className="h-24 w-auto opacity-40" fill="none">
      <path d="M100 10 L150 90 L130 90 L170 150 L30 150 L70 90 L50 90 Z" stroke="white" strokeWidth="2" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function HomeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M3 10l9-7 9 7v10a2 2 0 01-2 2h-4v-6h-6v6H5a2 2 0 01-2-2V10z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
