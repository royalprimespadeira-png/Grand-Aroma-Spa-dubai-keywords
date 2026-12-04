import arabic from "./arabic";

export function createTranslator(locale) {
  return (message, ...values) => {
    const text = locale === "ar" && Object.hasOwn(arabic, message) ? arabic[message] : message;
    return values.length ? text.replace(/\{(\d+)\}/g, (_, index) => String(values[index - 1])) : text;
  };
}

export function translateContent(locale, content) {
  if (locale !== "ar") return content;

  const t = createTranslator(locale);

  function translate(value) {
    if (typeof value === "string") return t(value);
    if (Array.isArray(value)) return value.map(translate);
    if (value && Object.getPrototypeOf(value) === Object.prototype) {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]));
    }
    return value;
  }

  return translate(content);
}

export function localizePath(path, locale) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return path;
  const englishPath = path.replace(/^\/ar(?=\/|$)/, "") || "/";
  return locale === "ar" ? `/ar${englishPath}` : englishPath;
}
