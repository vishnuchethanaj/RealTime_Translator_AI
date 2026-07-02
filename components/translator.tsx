"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  ArrowLeftRight,
  Check,
  Copy,
  Loader2,
  Volume2,
  AlertCircle,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { LANGUAGES, MAX_CHARS, getLanguage } from "@/lib/languages"

type LanguageSelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}

function LanguageSelect({ id, label, value, onChange }: LanguageSelectProps) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-input bg-card/80 px-3.5 pr-9 text-sm font-medium text-foreground outline-none backdrop-blur transition focus:border-primary focus:ring-2 focus:ring-ring/30"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name} — {lang.native}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}

export function Translator() {
  const [sourceLang, setSourceLang] = useState("en")
  const [targetLang, setTargetLang] = useState("hi")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)
  const [swapSpin, setSwapSpin] = useState(false)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const translate = useCallback(
    async (text: string, from: string, to: string) => {
      const trimmed = text.trim()
      if (!trimmed) {
        setOutput("")
        setError("")
        setIsLoading(false)
        return
      }

      // Cancel any in-flight request
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      setIsLoading(true)
      setError("")

      try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          trimmed,
        )}&langpair=${from}|${to}`
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error("Request failed")
        const data = await res.json()
        const translated = data?.responseData?.translatedText
        if (!translated || data?.responseStatus >= 400) {
          throw new Error("No translation")
        }
        setOutput(String(translated))
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        setError("Translation failed, please try again")
        setOutput("")
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    },
    [],
  )

  // Debounced auto-translate as the user types
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!input.trim()) {
      setOutput("")
      setError("")
      setIsLoading(false)
      return
    }
    debounceRef.current = setTimeout(() => {
      translate(input, sourceLang, targetLang)
    }, 500)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [input, sourceLang, targetLang, translate])

  const handleSwap = () => {
    setSwapSpin(true)
    setTimeout(() => setSwapSpin(false), 400)
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setInput(output)
    setOutput(input)
  }

  const handleInputChange = (value: string) => {
    if (value.length <= MAX_CHARS) setInput(value)
  }

  const handleCopy = async () => {
    if (!output) return
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setError("Translation failed, please try again")
    }
  }

  const getSpeechVoice = (speechTag: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return null

    const voices = window.speechSynthesis.getVoices()
    const normalizedTag = speechTag.toLowerCase()
    const langPrefix = normalizedTag.split("-")[0]

    return (
      voices.find((voice) => voice.lang.toLowerCase() === normalizedTag) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith(langPrefix)) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ||
      null
    )
  }

  const handleListen = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return

    const text = output || input
    if (!text) return

    const language = output ? getLanguage(targetLang) : getLanguage(sourceLang)
    const speechTag = language?.speechTag || "en-US"
    const voice = getSpeechVoice(speechTag)

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = speechTag
    if (voice) utterance.voice = voice
    window.speechSynthesis.speak(utterance)
  }

  const charCount = input.length
  const nearLimit = charCount >= MAX_CHARS * 0.9

  return (
    <div className="flex flex-col gap-6">
      {/* Language controls */}
      <div className="flex items-end gap-2 rounded-2xl border border-border/60 bg-card/60 p-3 shadow-sm backdrop-blur-xl sm:gap-3 sm:p-4">
        <LanguageSelect
          id="source-lang"
          label="From"
          value={sourceLang}
          onChange={setSourceLang}
        />
        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap languages"
          className="mb-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition hover:bg-primary hover:text-primary-foreground active:scale-95"
        >
          <ArrowLeftRight
            className={`size-4 transition-transform duration-300 ${
              swapSpin ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
        <LanguageSelect
          id="target-lang"
          label="To"
          value={targetLang}
          onChange={setTargetLang}
        />
      </div>

      {/* Text areas */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Input */}
        <div className="group flex flex-col rounded-3xl border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur-xl transition focus-within:border-primary/50 focus-within:shadow-md">
          <label
            htmlFor="input-text"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground"
          >
            <span className="flex size-6 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <span className="text-xs font-bold">A</span>
            </span>
            Enter text
          </label>
          <textarea
            id="input-text"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Type something to translate..."
            rows={7}
            className="w-full flex-1 resize-none bg-transparent text-lg leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/70"
          />
          <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
            <span className="text-xs text-muted-foreground">
              {getLanguage(sourceLang)?.native}
            </span>
            <span
              className={`text-xs font-medium tabular-nums ${
                charCount >= MAX_CHARS
                  ? "text-destructive"
                  : nearLimit
                    ? "text-primary"
                    : "text-muted-foreground"
              }`}
            >
              {charCount}/{MAX_CHARS}
            </span>
          </div>
        </div>

        {/* Output */}
        <div className="relative flex flex-col overflow-hidden rounded-3xl border border-primary/25 bg-card/80 p-5 shadow-sm backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="size-3.5" aria-hidden="true" />
              </span>
              Translation
            </span>
            {isLoading && (
              <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                Translating...
              </span>
            )}
          </div>

          <div className="min-h-[180px] flex-1">
            {error ? (
              <p className="flex items-center gap-2 text-base text-destructive">
                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                {error}
              </p>
            ) : (
              <p className="whitespace-pre-wrap text-lg leading-relaxed text-foreground">
                {output || (
                  <span className="text-muted-foreground/70">
                    Translation will appear here...
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
            <span className="text-xs text-muted-foreground">
              {getLanguage(targetLang)?.native}
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={!output}
                className="gap-1.5 bg-transparent"
              >
                {copied ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleListen}
                disabled={!output && !input}
                className="gap-1.5 bg-transparent"
              >
                <Volume2 className="size-4" aria-hidden="true" />
                Listen
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Manual translate button */}
      <div className="flex justify-center">
        <Button
          type="button"
          onClick={() => translate(input, sourceLang, targetLang)}
          disabled={!input.trim() || isLoading}
          size="lg"
          className="min-w-48 gap-2 rounded-full shadow-lg shadow-primary/25"
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="size-4" aria-hidden="true" />
          )}
          Translate
        </Button>
      </div>
    </div>
  )
}
