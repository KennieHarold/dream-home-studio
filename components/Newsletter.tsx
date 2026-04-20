"use client";

export default function Newsletter() {
  const embedUrl = process.env.NEXT_PUBLIC_BEEHIIV_EMBED_URL;
  const fallbackUrl = process.env.NEXT_PUBLIC_BEEHIIV_URL;

  return (
    <section id="newsletter" className="relative">
      <div className="mx-auto max-w-5xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-sand via-paper to-sand p-8 shadow-cozy-lg sm:p-14">
          <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-terracotta/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-56 w-56 rounded-full bg-sage/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="eyebrow">The Dream Home Letter</div>
              <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                A quiet weekly letter from our Beehiiv.
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted">
                Curated dream homes, mood boards, and slow-living rituals — delivered with care.
                No noise, ever.
              </p>
            </div>

            <div>
              {embedUrl ? (
                <form
                  action={embedUrl}
                  method="post"
                  target="_blank"
                  className="flex flex-col gap-3 rounded-2xl border border-line bg-paper p-4 shadow-cozy sm:flex-row"
                >
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-transparent bg-canvas px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-terracotta"
                  />
                  <button className="btn-primary sm:whitespace-nowrap">
                    Subscribe
                  </button>
                </form>
              ) : (
                <div className="rounded-2xl border border-dashed border-line bg-paper/60 p-6">
                  <div className="text-sm text-muted">
                    <span className="font-semibold text-ink">Beehiiv slot:</span> add your
                    Beehiiv embed URL to{" "}
                    <code className="rounded bg-sand px-1.5 py-0.5 text-xs text-ink">
                      NEXT_PUBLIC_BEEHIIV_EMBED_URL
                    </code>{" "}
                    in your <code className="rounded bg-sand px-1.5 py-0.5 text-xs text-ink">.env.local</code> to
                    activate this signup form.
                  </div>
                  {fallbackUrl && (
                    <a
                      href={fallbackUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary mt-4"
                    >
                      Visit Beehiiv →
                    </a>
                  )}
                </div>
              )}
              <div className="mt-3 text-xs text-muted">
                Free forever. Unsubscribe anytime.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
