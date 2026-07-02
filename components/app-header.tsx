import Link from "next/link"
import { Languages, Sparkles } from "lucide-react"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-card/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
            <Languages className="size-5" aria-hidden="true" />
          </div>
          <span className="text-lg font-semibold text-foreground">
            RealTime Translator
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground sm:flex">
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <Link href="/translate" className="transition hover:text-foreground">
            Translate
          </Link>
          <Link href="/pricing" className="transition hover:text-foreground">
            Pricing
          </Link>
          <Link href="/#features" className="transition hover:text-foreground">
            Features
          </Link>
          <Link href="/#about" className="transition hover:text-foreground">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/translate"
            className="rounded-full bg-gradient-to-r from-cyan-600 to-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  )
}
