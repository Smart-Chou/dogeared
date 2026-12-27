import en from "~/data/i18n/en.json";

/**
 * i18n registry (English-only public export)
 * ------------------------------------------------------------------
 * This layer does two things: language registry + missing-key fallback.
 * The public theme ships a single English dictionary; the locale plumbing stays so a site can add
 * dictionaries without touching call sites.
 */

export const defaultLocale = "en";

/** Language registry: order = display order in language switcher. */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];

/** Languages with independent content (value range of the `lang` field in article collection). */
export const contentLocales = ["en"] as const;
export type ContentLocale = (typeof contentLocales)[number];

const defaultBuildLocales = ["en"] as const;

interface LocaleMeta {
    label: string;
    tag: string;
    hreflang: string;
    name: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
    en: { label: "EN", tag: "en", hreflang: "en", name: "English" },
};

type Dict = typeof en;
type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]>;
};

const translations: Record<Locale, DeepPartial<Dict>> = {
    en,
};

/* ─────────────────── Build Switches ─────────────────── */

function readLocalesEnv(): string {
    try {
        return String(process.env?.I18N_LOCALES ?? "").trim();
    } catch {
        return "";
    }
}

/** Languages enabled for this build (single source for route generation, switcher, hreflang). */
export function enabledLocales(): Locale[] {
    const raw = readLocalesEnv();
    if (!raw) return [...defaultBuildLocales];
    if (raw.toLowerCase() === "all") return [...locales];
    const wanted = raw
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean);
    const picked = locales.filter((locale) =>
        wanted.includes(locale.toLowerCase() as Lowercase<Locale>),
    );
    return picked.length > 0 ? picked : [...defaultBuildLocales];
}

/** Languages taken over by `src/pages/[locale]/**`: every enabled language except the default one. */
export function templateLocales(): Locale[] {
    return enabledLocales().filter((locale) => locale !== defaultLocale);
}

/* ─────────────────── Resolution / Fallback ─────────────────── */

export function matchLocale(value: string | undefined | null): Locale | null {
    if (!value) return null;
    const probe = value.trim().toLowerCase();
    return locales.find((locale) => locale.toLowerCase() === probe) ?? null;
}

export function getLocale(locale: string | undefined | null): Locale {
    return matchLocale(locale) ?? defaultLocale;
}

export function fallbackChain(locale: Locale): Locale[] {
    return locale === defaultLocale ? [defaultLocale] : [locale, defaultLocale];
}

export function contentLocaleOf(_locale: Locale): ContentLocale {
    return "en";
}

export function isFallbackContent(locale: Locale): boolean {
    return contentLocaleOf(locale) !== locale;
}

export function articleLangOf(_locale: Locale): ContentLocale {
    return "en";
}

export function htmlLangOf(locale: Locale): string {
    return localeMeta[locale].tag;
}

export function hreflangOf(locale: Locale): string {
    return localeMeta[locale].hreflang;
}

export function localeLabelOf(locale: Locale): string {
    return localeMeta[locale].label;
}

/* ─────────────────── Routing Capabilities ─────────────────── */

export function hasLocaleRoute(path: string): boolean {
    const clean = (path.split(/[?#]/)[0] || "/").replace(/\/{2,}/g, "/");
    if (clean === "/" || clean === "") return true;
    if (clean === "/archives/" || clean === "/tags/" || clean === "/culture/") return true;
    if (/^\/blog\/\d+\/$/.test(clean)) return true;
    return false;
}

export function stripLocalePrefix(path: string): string {
    const prefixed: string | undefined = (locales as readonly string[])
        .filter((locale) => locale !== defaultLocale)
        .sort((a, b) => b.length - a.length)
        .map((locale) => `/${locale}`)
        .find((prefix) => path === `${prefix}/` || path.startsWith(`${prefix}/`));
    if (!prefixed) return path || "/";
    const rest = path.slice(prefixed.length);
    return rest === "" ? "/" : rest;
}

export function getLocalePath(locale: Locale, path: string = ""): string {
    const suffix = path && path !== "/" ? (path.startsWith("/") ? path : `/${path}`) : "/";
    if (locale === defaultLocale) {
        return suffix;
    }
    return `/${locale}${suffix === "/" ? "/" : suffix}`;
}

/* ─────────────────── Dictionary Lookup ─────────────────── */

function lookup(dict: unknown, keys: string[]): unknown {
    let value: unknown = dict;
    for (const key of keys) {
        if (value && typeof value === "object" && key in (value as Record<string, unknown>)) {
            value = (value as Record<string, unknown>)[key];
        } else {
            return undefined;
        }
    }
    return value;
}

function format(template: string, params?: Record<string, string | number>): string {
    if (!params) return template;
    return template.replace(
        /\{\{?(\w+)\}\}?/g,
        (_, paramKey) => params[paramKey]?.toString() ?? `{${paramKey}}`,
    );
}

export function t(locale: Locale, key: string, params?: Record<string, string | number>): string {
    const keys = key.split(".");
    for (const candidate of fallbackChain(locale)) {
        const value = lookup(translations[candidate], keys);
        if (typeof value === "string") {
            return format(value, params);
        }
    }
    return key;
}

export function tSource(locale: Locale, key: string): Locale | null {
    const keys = key.split(".");
    for (const candidate of fallbackChain(locale)) {
        if (typeof lookup(translations[candidate], keys) === "string") return candidate;
    }
    return null;
}

/* ─────────────────── Dictionary Health Check (Gate Consumer) ─────────────────── */

function flatten(dict: unknown, prefix = ""): string[] {
    if (!dict || typeof dict !== "object") return [];
    return Object.entries(dict as Record<string, unknown>).flatMap(([key, value]) =>
        typeof value === "object" && value !== null
            ? flatten(value, `${prefix}${key}.`)
            : [`${prefix}${key}`],
    );
}

/** All keys of the default language dictionary (baseline set). */
export const allKeys: string[] = flatten(en);

/** Keys directly translated for a language (excluding fallback). */
export function translatedKeys(locale: Locale): string[] {
    return flatten(translations[locale]);
}

/** Missing key in a language (= fallback key). */
export function missingKeys(locale: Locale): string[] {
    const own = new Set(translatedKeys(locale));
    return allKeys.filter((key) => !own.has(key));
}

/** Coverage (relative to default language). */
export function coverage(locale: Locale): { translated: number; total: number; ratio: number } {
    const total = allKeys.length;
    const translated = allKeys.length - missingKeys(locale).length;
    return { translated, total, ratio: total === 0 ? 1 : translated / total };
}

/** A key appears in the dictionary that is not in the baseline set (misspelled / expired), gate must be red. */
export function unknownKeys(locale: Locale): string[] {
    const base = new Set(allKeys);
    return translatedKeys(locale).filter((key) => !base.has(key));
}
