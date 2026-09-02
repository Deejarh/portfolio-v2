import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { loadNuxtConfig } from "@nuxt/kit";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const config = await loadNuxtConfig({ cwd: projectRoot });
const i18n = config.i18n;
const locales = i18n.locales;
const siteUrl = i18n.baseUrl.replace(/\/$/, "");

const routeFor = (code) => (code === i18n.defaultLocale ? "/" : `/${code}`);
const pagePathFor = (code) =>
  fileURLToPath(
    new URL(
      code === i18n.defaultLocale
        ? "../.output/public/index.html"
        : `../.output/public/${code}/index.html`,
      import.meta.url,
    ),
  );
const localePathFor = (file) => fileURLToPath(new URL(`../i18n/locales/${file}`, import.meta.url));

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const flattenMessages = (value, prefix = "", output = {}) => {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;

    if (child && typeof child === "object" && !Array.isArray(child)) {
      flattenMessages(child, path, output);
    } else {
      output[path] = child;
    }
  }

  return output;
};

const parseTags = (html, tagName) =>
  [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "g"))].map(([raw]) => ({
    raw,
    attributes: Object.fromEntries(
      [...raw.matchAll(/([:\w-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]]),
    ),
  }));

const messagesByLocale = Object.fromEntries(
  await Promise.all(
    locales.map(async ({ code, file }) => [
      code,
      JSON.parse(await readFile(localePathFor(file), "utf8")),
    ]),
  ),
);

test("i18n configuration exposes every supported locale and route", () => {
  assert.equal(i18n.defaultLocale, "en");
  assert.equal(i18n.strategy, "prefix_except_default");
  assert.deepEqual(
    locales.map(({ code, language, file }) => ({ code, language, file })),
    [
      { code: "en", language: "en-GB", file: "en.json" },
      { code: "fr", language: "fr-FR", file: "fr.json" },
      { code: "es", language: "es-ES", file: "es.json" },
      { code: "de", language: "de-DE", file: "de.json" },
    ],
  );
  assert.deepEqual(config.nitro.prerender.routes, locales.map(({ code }) => routeFor(code)));
  assert.deepEqual(i18n.detectBrowserLanguage, {
    useCookie: true,
    cookieKey: "portfolio_locale",
    redirectOn: "root",
    fallbackLocale: "en",
  });
});

test("every locale has the complete, non-empty English message shape", () => {
  const englishMessages = flattenMessages(messagesByLocale.en);
  const englishKeys = Object.keys(englishMessages).sort();

  for (const { code } of locales) {
    const messages = flattenMessages(messagesByLocale[code]);

    assert.deepEqual(
      Object.keys(messages).sort(),
      englishKeys,
      `${code} must contain the same translation keys as English`,
    );

    for (const [key, value] of Object.entries(messages)) {
      assert.equal(typeof value, "string", `${code}.${key} must be a string`);
      assert.notEqual(value.trim(), "", `${code}.${key} must not be empty`);
    }
  }
});

test("localized production pages contain correct content, SEO, and language links", async () => {
  for (const { code, language, name } of locales) {
    const route = routeFor(code);
    const canonicalUrl = `${siteUrl}${route === "/" ? "" : route}`;
    const messages = messagesByLocale[code];
    const html = await readFile(pagePathFor(code), "utf8");
    const htmlTag = parseTags(html, "html")[0];
    const metaTags = parseTags(html, "meta");
    const linkTags = parseTags(html, "link");

    assert.equal(htmlTag.attributes.lang, language);
    assert.ok(html.includes(`<title>${escapeHtml(messages.meta.title)}</title>`));
    assert.ok(html.includes(escapeHtml(messages.hero.title)));
    assert.ok(html.includes(escapeHtml(messages.about.title)));
    assert.ok(
      metaTags.some(
        ({ attributes }) =>
          attributes.name === "description" &&
          attributes.content === escapeHtml(messages.meta.description),
      ),
      `${code} must render its translated meta description`,
    );
    assert.ok(
      linkTags.some(
        ({ attributes }) =>
          attributes.rel === "canonical" && attributes.href === canonicalUrl,
      ),
      `${code} must render a self-referencing canonical URL`,
    );
    assert.ok(
      linkTags.some(
        ({ attributes }) =>
          attributes.rel === "alternate" &&
          attributes.hreflang === "x-default" &&
          attributes.href === siteUrl,
      ),
      `${code} must point x-default to the English homepage`,
    );

    const menuStart = html.indexOf('<div class="language-options"');
    const menuEnd = html.indexOf("</div>", menuStart);
    const languageMenu = html.slice(menuStart, menuEnd);
    const menuLinks = parseTags(languageMenu, "a");

    assert.ok(menuStart >= 0, `${code} must render the language switcher`);
    for (const targetLocale of locales) {
      assert.ok(
        menuLinks.some(
          ({ attributes }) => attributes.href === routeFor(targetLocale.code),
        ),
        `${code} switcher must link to ${targetLocale.name}`,
      );
    }
    assert.ok(
      menuLinks.some(
        ({ attributes }) =>
          attributes.href === route && attributes["aria-current"] === "page",
      ),
      `${code} must mark its language option as current`,
    );

    for (const targetLocale of locales) {
      const targetRoute = routeFor(targetLocale.code);
      const targetUrl = `${siteUrl}${targetRoute === "/" ? "" : targetRoute}`;

      assert.ok(
        linkTags.some(
          ({ attributes }) =>
            attributes.rel === "alternate" &&
            attributes.hreflang === targetLocale.language &&
            attributes.href === targetUrl,
        ),
        `${code} must advertise the ${targetLocale.language} alternate`,
      );
    }
  }
});

test("all localized SEO text keeps the preferred name order", () => {
  for (const { code } of locales) {
    const { title, description } = messagesByLocale[code].meta;

    assert.ok(title.startsWith("Damola Badmus Taiwo"));
    assert.ok(description.startsWith("Damola Badmus Taiwo"));
    assert.doesNotMatch(JSON.stringify(messagesByLocale[code]), /Badmus Damola Taiwo/i);
  }
});

test("every localized page uses the official quiz brand and domain", async () => {
  for (const { code } of locales) {
    const html = await readFile(pagePathFor(code), "utf8");

    assert.ok(html.includes("A shop for quiz"));
    assert.ok(html.includes('href="https://ashopforquiz.com"'));
    assert.doesNotMatch(html, /Quiz App|quiz-app-two-topaz\.vercel\.app/i);
  }
});

test("the sitemap contains every localized URL and hreflang alternate", async () => {
  const sitemap = await readFile(
    fileURLToPath(new URL("../public/sitemap.xml", import.meta.url)),
    "utf8",
  );

  for (const { code, language } of locales) {
    const route = routeFor(code);
    const url = `${siteUrl}${route}`;

    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap must include ${url}`);
    assert.ok(
      sitemap.includes(`hreflang="${language}" href="${url}"`),
      `sitemap must advertise ${language}`,
    );
  }

  assert.ok(sitemap.includes(`hreflang="x-default" href="${siteUrl}/"`));
});
