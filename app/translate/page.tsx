import { AppHeader } from "@/components/app-header"
import { Translator } from "@/components/translator"

export default function TranslatePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-2xl shadow-black/5">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="w-full">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Translator
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Translate text with AI, tone edits, and voice output.
              </h1>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Use the full translator experience on its own page, with the same powerful AI enhancements and voice playback your app already supports.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] border border-border/70 bg-background/80 p-6 shadow-sm shadow-black/5">
            <Translator />
          </div>
        </div>
      </section>
    </main>
  )
}
