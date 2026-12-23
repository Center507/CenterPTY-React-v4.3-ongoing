const SUPPORTED_LANGUAGE_CODES = ["en", "es"];

export const normalizeLanguageCode = (value) => {
  const code = typeof value === "string" ? value.trim().toLowerCase().split("-")[0] : "";
  return SUPPORTED_LANGUAGE_CODES.includes(code) ? code : "en";
};

export const readStoredLanguage = () => {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem("language-setting");
  if (!stored) return "en";
  try {
    return normalizeLanguageCode(JSON.parse(stored));
  } catch {
    return normalizeLanguageCode(stored);
  }
};
