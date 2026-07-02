import Link from "next/link"
import { AppHeader } from "@/components/app-header"
import { Sparkles, CheckCircle2, RotateCcw, Volume2 } from "lucide-react"

const features = [
  {
    title: "Instant translations",
    description: "Translate text across 20+ languages with AI-powered speed.",
    icon: RotateCcw,
  },
  {
    title: "Tone rewrites",
    description: "Refine output with professional, casual, or grammar-improved language.",
    icon: Sparkles,
  },
  {
    title: "Voice output",
    description: "Listen to translations in the selected language with one tap.",
    icon: Volume2,
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              <Sparkles className="size-4" aria-hidden="true" />
              Powered by AI-enhanced translation
            </span>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Translate anything, <span className="text-cyan-500">instantly.</span>
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-9 text-muted-foreground">
              An AI translation workspace with voice output, tone rewrites, history and favorites — designed for people who translate every day.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/translate"
                className="inline-flex items-center justify-center rounded-full bg-cyan-600 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                Start translating free
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3 text-base font-semibold text-foreground transition hover:bg-muted"
              >
                See pricing
              </Link>
            </div>

          </div>

          <div className="relative -mt-8 lg:-mt-16 lg:max-w-[480px]">
            <div className="absolute -right-8 top-0 hidden h-[280px] w-[260px] rounded-full bg-cyan-500/10 blur-3xl sm:block" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/90 p-5 shadow-2xl shadow-black/10">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="font-semibold">Live preview</span>
                <span className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Live
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-3xl border border-border/60 bg-slate-950/95 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">From</div>
                  <div className="mt-3 rounded-3xl bg-slate-950/90 p-4 text-sm text-white shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span>English — हिंदी</span>
                      <span className="rounded-full bg-cyan-600/15 px-3 py-1 text-cyan-200">Auto</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-border/60 bg-slate-950/95 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">To</div>
                  <div className="mt-3 rounded-3xl bg-slate-950/90 p-4 text-sm text-white shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span>Hindi — हिन्दी</span>
                      <span className="rounded-full bg-slate-800/70 px-3 py-1 text-slate-200">Swap</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-border/60 bg-card/90 p-5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">A</span>
                    Enter text
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    Type something to translate...
                  </p>
                </div>
                <div className="rounded-3xl border border-border/60 bg-card/90 p-5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/10 text-primary">★</span>
                    Translation
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    Translation will appear here...
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="rounded-[1.75rem] border border-border/60 bg-card/90 p-6 shadow-sm backdrop-blur-xl">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-border/70 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Features
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                All the tools you need for fast, accurate translation.
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
                Keep your workflow flowing with instant translation, AI rewriting, speech output, and a clean workspace built around your text.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Instant translations across 20+ languages",
                "AI tone rewrites for professional or casual copy",
                "Copy, listen, and refine translations in one place",
                "Fast translation requests with smart retry handling",
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-xl">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-card/80 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            About
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built for people who translate every day.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            RealTime Translator is a lightweight experience for translators, learners, and communicators who want more than a simple dictionary. Everything from voice output to AI-driven rewrites is designed around your text.
          </p>
        </div>
      </section>
    </main>
  )
}
