import { describe, it, expect } from "vitest";
import {
    coverage,
    defaultLocale,
    getLocale,
    getLocalePath,
    hasLocaleRoute,
    matchLocale,
    stripLocalePrefix,
    t,
    tSource,
} from "../i18n";

describe("getLocale", () => {
    it("returns 'en' for 'en'", () => {
        expect(getLocale("en")).toBe("en");
    });

    it("is case-insensitive but keeps the canonical form", () => {
        expect(getLocale("EN")).toBe("en");
        expect(matchLocale("EN")).toBe("en");
    });

    it("returns defaultLocale for unknown locale", () => {
        expect(getLocale("xx")).toBe(defaultLocale);
        expect(matchLocale("xx")).toBeNull();
    });

    it("returns defaultLocale for empty string", () => {
        expect(getLocale("")).toBe(defaultLocale);
    });
});

describe("getLocalePath", () => {
    it("returns path without prefix for the default locale", () => {
        expect(getLocalePath(defaultLocale, "/blog/")).toBe("/blog/");
    });

    it("returns '/' for empty path in the default locale", () => {
        expect(getLocalePath(defaultLocale)).toBe("/");
    });
});

describe("stripLocalePrefix", () => {
    it("leaves unprefixed paths untouched", () => {
        expect(stripLocalePrefix("/blog/1/")).toBe("/blog/1/");
        expect(stripLocalePrefix("/")).toBe("/");
    });
});

describe("hasLocaleRoute", () => {
    it("accepts the five template routes", () => {
        expect(hasLocaleRoute("/")).toBe(true);
        expect(hasLocaleRoute("/blog/1/")).toBe(true);
        expect(hasLocaleRoute("/archives/")).toBe(true);
        expect(hasLocaleRoute("/tags/")).toBe(true);
        expect(hasLocaleRoute("/culture/")).toBe(true);
    });

    it("rejects routes the template set does not build", () => {
        expect(hasLocaleRoute("/talks/")).toBe(false);
        expect(hasLocaleRoute("/article/foo/")).toBe(false);
        expect(hasLocaleRoute("/douban/")).toBe(false);
        expect(hasLocaleRoute("/blog/")).toBe(false);
    });
});

describe("fallback chain", () => {
    it("uses the English dictionary for known keys", () => {
        expect(t("en", "blog.title")).toBe("Blog");
        expect(tSource("en", "blog.title")).toBe("en");
    });

    it("returns the key itself when even the default locale has nothing", () => {
        expect(t("en", "no.such.key")).toBe("no.such.key");
        expect(tSource("en", "no.such.key")).toBeNull();
    });

    it("interpolates params", () => {
        expect(t("en", "archives.postCount", { count: 12 })).toContain("12");
    });

    it("reports coverage per locale", () => {
        expect(coverage("en").ratio).toBe(1);
    });
});
