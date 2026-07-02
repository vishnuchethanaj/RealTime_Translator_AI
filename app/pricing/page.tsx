import Link from "next/link"
import { AppHeader } from "@/components/app-header"
import { Sparkles, Lock } from "lucide-react"

const plans = [
  {
    title: "Free",
    price: "$0",
    period: "/mo",
    features: [
        "AI enhancement buttons",
        "Voice output for supported languages",
        "20+ language support",
        "limited listen option for supported languages",
      "Instant text input and output",
    ],
    buttonText: "Get started",
    buttonHref: "/translate",
    variant: "bg-card/95 text-foreground border border-border shadow-lg shadow-black/5",
    buttonClass:
      "mt-8 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90",
    iconColor: "text-primary",
  },
  {
    title: "Pro",
    price: "$9",
    period: "/mo",
    features: [
      "Everything in Free",
      "Priority translation processing",
      "Improved AI tone rewrites",
      "Can get the listen option for all languages",
      "Future voice input support",
    ],
    buttonText: "Upgrade soon",
    buttonHref: "",
    disabled: true,
    variant: "bg-gradient-to-br from-cyan-600 to-sky-700 text-white shadow-2xl shadow-cyan-500/20",
    buttonClass:
      "mt-8 inline-flex w-full items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white/90 cursor-not-allowed",
    iconColor: "text-white/80",
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background">
      <AppHeader />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <Sparkles className="size-4" aria-hidden="true" />
            Built for translators and learners
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Simple pricing for every language journey
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Choose the plan that fits your translation flow. Our app already includes fast AI translations, enhancement tools, and voice output for supported languages.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.title} className={`rounded-[2rem] p-8 ${plan.variant}`}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
                    {plan.title}
                  </p>
                  <div className="mt-4 flex items-end gap-2">
                    <span className="text-5xl font-semibold leading-none">{plan.price}</span>
                    <span className="pb-1 text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                </div>
                <Sparkles className={`size-10 ${plan.iconColor}`} aria-hidden="true" />
              </div>

              <ul className="mt-8 space-y-3 text-sm leading-6 text-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.disabled ? (
                <button type="button" className={plan.buttonClass} disabled>
                  <span className="inline-flex items-center gap-2">
                    <Lock className="size-4" aria-hidden="true" />
                    {plan.buttonText}
                  </span>
                </button>
              ) : (
                <Link href={plan.buttonHref} className={plan.buttonClass}>
                  {plan.buttonText}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-border/70 bg-card/80 p-6 text-sm text-muted-foreground shadow-sm backdrop-blur-xl">
          <h2 className="text-base font-semibold text-foreground">Why this pricing fits the project</h2>
          <p className="mt-3">
            This app is designed around real-time translation, AI rewriting, and voice output. The free plan covers the core translator experience, while the pro plan points at advanced features and future expansion.
          </p>
        </div>
      </section>
    </main>
  )
}
