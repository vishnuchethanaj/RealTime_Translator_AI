export type Language = {
  code: string
  name: string
  // Native script name shown as a subtle label
  native: string
  // BCP-47 tag used by the Web Speech API for text-to-speech
  speechTag: string
}

export const LANGUAGES: Language[] = [
  // Global
  { code: "en", name: "English", native: "English", speechTag: "en-US" },
  { code: "es", name: "Spanish", native: "Español", speechTag: "es-ES" },
  { code: "fr", name: "French", native: "Français", speechTag: "fr-FR" },
  { code: "de", name: "German", native: "Deutsch", speechTag: "de-DE" },
  { code: "zh", name: "Chinese", native: "中文", speechTag: "zh-CN" },
  { code: "ar", name: "Arabic", native: "العربية", speechTag: "ar-SA" },
  { code: "ja", name: "Japanese", native: "日本語", speechTag: "ja-JP" },
  { code: "ru", name: "Russian", native: "Русский", speechTag: "ru-RU" },
  { code: "pt", name: "Portuguese", native: "Português", speechTag: "pt-PT" },
  // Indian languages
  { code: "hi", name: "Hindi", native: "हिन्दी", speechTag: "hi-IN" },
  { code: "te", name: "Telugu", native: "తెలుగు", speechTag: "te-IN" },
  { code: "mr", name: "Marathi", native: "मराठी", speechTag: "mr-IN" },
  { code: "ta", name: "Tamil", native: "தமிழ்", speechTag: "ta-IN" },
  { code: "bn", name: "Bengali", native: "বাংলা", speechTag: "bn-IN" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", speechTag: "kn-IN" },
  { code: "ml", name: "Malayalam", native: "മലയാളം", speechTag: "ml-IN" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", speechTag: "gu-IN" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", speechTag: "pa-IN" },
  { code: "ur", name: "Urdu", native: "اردو", speechTag: "ur-IN" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ", speechTag: "or-IN" },
]

export const MAX_CHARS = 500

export function getLanguage(code: string): Language | undefined {
  return LANGUAGES.find((l) => l.code === code)
}
