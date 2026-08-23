<script setup lang="ts">
import DeejarhLogo from "@/assets/icons/DeejarhLogo.vue";

type Theme = "light" | "dark";

const { t, locale } = useI18n();
const i18nHead = useLocaleHead({ seo: true });
const siteUrl = "https://damola-badmus-taiwo.vercel.app";
const fullName = "Damola Badmus Taiwo";

const supportedLocales = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
] as const;

const theme = ref<Theme>("dark");
const themeActionLabel = computed(() =>
  t(theme.value === "dark" ? "theme.light" : "theme.dark"),
);

useHead(() => {
  const canonicalUrl = i18nHead.value.link?.find((link) => link.rel === "canonical")?.href;
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: fullName,
    alternateName: "Deejarh",
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/Deejarh.png`,
    jobTitle: t("hero.eyebrow"),
    description: t("meta.description"),
    sameAs: [
      "https://github.com/Deejarh/",
      "https://www.linkedin.com/in/badmus-damola-taiwo-643438158/",
      "https://twitter.com/kha_deejarh",
    ],
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: fullName,
    alternateName: ["Damola Taiwo", "Deejarh", "damola-badmus-taiwo.vercel.app"],
    url: `${siteUrl}/`,
  };

  return {
    htmlAttrs: i18nHead.value.htmlAttrs,
    title: t("meta.title"),
    link: i18nHead.value.link,
    meta: [
      ...(i18nHead.value.meta ?? []),
      { key: "description", name: "description", content: t("meta.description") },
      { key: "og-title", property: "og:title", content: t("meta.title") },
      { key: "og-description", property: "og:description", content: t("meta.description") },
      { key: "twitter-title", name: "twitter:title", content: t("meta.title") },
      { key: "twitter-description", name: "twitter:description", content: t("meta.description") },
      ...(canonicalUrl
        ? [{ key: "og-url", property: "og:url", content: canonicalUrl }]
        : []),
    ],
    script: [
      ...(locale.value === "en"
        ? [
            {
              key: "website-schema",
              type: "application/ld+json",
              innerHTML: JSON.stringify(websiteSchema),
            },
          ]
        : []),
      {
        key: "person-schema",
        type: "application/ld+json",
        innerHTML: JSON.stringify(personSchema),
      },
      {
        key: "theme-init",
        innerHTML: `(() => {
          try {
            const savedTheme = localStorage.getItem("portfolio-theme");
            const theme = savedTheme === "light" || savedTheme === "dark"
              ? savedTheme
              : window.matchMedia("(prefers-color-scheme: light)").matches
                ? "light"
                : "dark";
            document.documentElement.dataset.theme = theme;
            document.documentElement.style.colorScheme = theme;
          } catch {
            document.documentElement.dataset.theme = "dark";
          }
        })();`,
      },
    ],
  };
});

const applyTheme = (nextTheme: Theme, persist = true) => {
  theme.value = nextTheme;

  if (!import.meta.client) return;

  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.style.colorScheme = nextTheme;
  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", nextTheme === "dark" ? "#080a0d" : "#f4f2eb");
};

const toggleTheme = () => {
  applyTheme(theme.value === "dark" ? "light" : "dark");
};

onMounted(() => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark", false);
});

const navLinks = computed(() => [
  { label: t("nav.work"), href: "#work" },
  { label: t("nav.expertise"), href: "#expertise" },
  { label: t("nav.about"), href: "#about" },
  { label: t("nav.contact"), href: "#contact" },
]);

const capabilities = computed(() => [
  {
    number: "01",
    title: t("expertise.capabilities.architecture.title"),
    description: t("expertise.capabilities.architecture.description"),
    detail: t("expertise.capabilities.architecture.detail"),
  },
  {
    number: "02",
    title: t("expertise.capabilities.performance.title"),
    description: t("expertise.capabilities.performance.description"),
    detail: t("expertise.capabilities.performance.detail"),
  },
  {
    number: "03",
    title: t("expertise.capabilities.delivery.title"),
    description: t("expertise.capabilities.delivery.description"),
    detail: t("expertise.capabilities.delivery.detail"),
  },
]);

const projects = computed(() => [
  {
    title: "Quiz App",
    eyebrow: t("work.projects.quiz.eyebrow"),
    imgUrl: "/images/Quizapp.png",
    description: t("work.projects.quiz.description"),
    url: "https://quiz-app-two-topaz.vercel.app/",
    tools: ["Next.js", "TypeScript", "OpenAI", "Supabase", "PostgreSQL", "Realtime"],
  },
  {
    title: "Deejarh Bot",
    eyebrow: t("work.projects.bot.eyebrow"),
    imgUrl: "/images/Bot.png",
    description: t("work.projects.bot.description"),
    url: "https://deejarhbot.netlify.app/",
    tools: ["Nuxt", "TypeScript", "Node.js", "OpenAI", "Firebase"],
  },
  {
    title: "Omni",
    eyebrow: t("work.projects.omni.eyebrow"),
    imgUrl: "/images/Omni.png",
    description: t("work.projects.omni.description"),
    url: "https://www.torusmara.com/e-commerce",
    tools: ["Vue", "TypeScript", "REST APIs", "Tailwind CSS", "Payment SDKs"],
  },
  {
    title: "Send Money",
    eyebrow: t("work.projects.sendMoney.eyebrow"),
    imgUrl: "/images/SendMoney.png",
    description: t("work.projects.sendMoney.description"),
    url: "https://www.torusmara.com/global-settlement",
    tools: ["Vue", "JavaScript", "Vuex", "REST APIs", "Element UI"],
  },
  {
    title: "Trello Clone",
    eyebrow: t("work.projects.trello.eyebrow"),
    imgUrl: "/images/Trello.jpeg",
    description: t("work.projects.trello.description"),
    url: "https://deejarh-trello-clone.netlify.app/",
    tools: ["Nuxt", "Vue", "TypeScript", "VueUse", "CSS"],
  },
]);

const skills = [
  { name: "HTML", logo: "/images/Html.png" },
  { name: "CSS", logo: "/images/Css.png" },
  { name: "JavaScript", logo: "/images/JavaScript.png" },
  { name: "TypeScript", mark: "TS" },
  { name: "React", logo: "/images/React.png" },
  { name: "Vue", logo: "/images/Vue.png" },
  { name: "Next.js", mark: "N" },
  { name: "Nuxt", logo: "/images/Nuxt.png" },
  { name: "Node.js", logo: "/images/Node.png" },
  { name: "REST APIs", logo: "/images/Rest.png" },
  { name: "GraphQL", logo: "/images/Graphql.png" },
  { name: "PostgreSQL", logo: "/images/PostGress.png" },
  { name: "Datadog", logo: "/images/Datadog.svg" },
  { name: "BigQuery", logo: "/images/BigQuery.svg" },
];

const currentYear = new Date().getFullYear();
const contactMailto = computed(
  () => `mailto:KhadijahBadmus024@gmail.com?subject=${encodeURIComponent(t("contact.subject"))}`,
);
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">{{ t("a11y.skip") }}</a>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#hero" :aria-label="t('a11y.home')">
          <DeejarhLogo class="brand-logo" aria-hidden="true" />
        </a>

        <nav class="primary-nav" :aria-label="t('a11y.mainNav')">
          <a v-for="link in navLinks" :key="link.href" :href="link.href">
            {{ link.label }}
          </a>
        </nav>

        <div class="header-actions">
          <details class="language-menu">
            <summary :aria-label="t('language.choose')" :title="t('language.choose')">
              <span class="language-menu-icon" aria-hidden="true">文</span>
              <span>{{ locale.toUpperCase() }}</span>
            </summary>
            <div class="language-options" :aria-label="t('language.label')">
              <SwitchLocalePathLink
                v-for="item in supportedLocales"
                :key="item.code"
                :locale="item.code"
                :class="{ active: locale === item.code }"
                :aria-current="locale === item.code ? 'page' : undefined"
              >
                <span>{{ item.label }}</span>
                <span v-if="locale === item.code" aria-hidden="true">●</span>
              </SwitchLocalePathLink>
            </div>
          </details>

          <button
            class="theme-toggle"
            type="button"
            :aria-label="t('theme.switch', { theme: themeActionLabel })"
            :title="t('theme.switch', { theme: themeActionLabel })"
            @click="toggleTheme"
          >
            <span class="theme-toggle-icon" aria-hidden="true">
              {{ theme === "dark" ? "☀" : "☾" }}
            </span>
            <span class="theme-toggle-label">{{ themeActionLabel }}</span>
          </button>

          <a
            class="header-cta"
            :href="contactMailto"
          >
            {{ t("header.cta") }}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>

    <main id="main-content">
      <section id="hero" class="hero-section">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow"><span></span> {{ t("hero.eyebrow") }}</p>
            <h1>{{ t("hero.title") }}</h1>
            <p class="hero-intro">{{ t("hero.intro") }}</p>

            <div class="hero-actions">
              <a class="button button-primary" href="#work">
                {{ t("hero.primaryCta") }} <span aria-hidden="true">↓</span>
              </a>
              <a
                class="button button-secondary"
                href="https://deejarhbot.netlify.app/"
              >
                {{ t("hero.secondaryCta") }} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure class="hero-portrait">
            <div class="hero-portrait-frame">
              <nuxt-img
                src="/images/Deejarh.png"
                :alt="t('a11y.portraitAlt')"
                width="443"
                height="548"
                format="webp"
                quality="90"
                loading="eager"
                fetchpriority="high"
                sizes="260px sm:340px lg:420px"
              />
            </div>
          </figure>

          <dl class="hero-proof" :aria-label="t('a11y.professionalSnapshot')">
            <div>
              <dt>{{ t("hero.proof.experienceTitle") }}</dt>
              <dd>{{ t("hero.proof.experienceText") }}</dd>
            </div>
            <div>
              <dt>{{ t("hero.proof.frontendTitle") }}</dt>
              <dd>{{ t("hero.proof.frontendText") }}</dd>
            </div>
            <div>
              <dt>{{ t("hero.proof.productTitle") }}</dt>
              <dd>{{ t("hero.proof.productText") }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="expertise" class="section expertise-section deferred-section">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow"><span></span> {{ t("expertise.eyebrow") }}</p>
              <h2>{{ t("expertise.title") }}</h2>
            </div>
            <p>{{ t("expertise.intro") }}</p>
          </div>

          <div class="capability-grid">
            <article v-for="capability in capabilities" :key="capability.number" class="capability-card">
              <span class="capability-number">{{ capability.number }}</span>
              <h3>{{ capability.title }}</h3>
              <p>{{ capability.description }}</p>
              <div class="capability-detail">{{ capability.detail }}</div>
            </article>
          </div>
        </div>
      </section>

      <section id="work" class="section work-section deferred-section">
        <div class="container">
          <div class="section-heading work-heading">
            <div>
              <p class="eyebrow"><span></span> {{ t("work.eyebrow") }}</p>
              <h2>{{ t("work.title") }}</h2>
            </div>
            <p>{{ t("work.intro") }}</p>
          </div>

          <div class="project-grid">
            <article
              v-for="(project, index) in projects"
              :key="project.title"
              class="project-card"
              :class="{ 'project-card-featured': index === 0 }"
            >
              <a
                class="project-media"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="t('a11y.openProject', { project: project.title })"
              >
                <nuxt-img
                  :src="project.imgUrl"
                  :alt="t('a11y.interfacePreview', { project: project.title })"
                  format="webp"
                  quality="82"
                  loading="lazy"
                  sizes="100vw sm:90vw md:50vw lg:680px"
                />
              </a>

              <div class="project-content">
                <p class="project-eyebrow">{{ project.eyebrow }}</p>
                <div class="project-title-row">
                  <h3>{{ project.title }}</h3>
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="t('a11y.exploreProject', { project: project.title })"
                  >
                    ↗
                  </a>
                </div>
                <p class="project-description">{{ project.description }}</p>
                <ul
                  class="project-tools"
                  :aria-label="t('a11y.projectTechnologies', { project: project.title })"
                >
                  <li v-for="tool in project.tools" :key="tool">{{ tool }}</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="stack" class="section stack-section deferred-section">
        <div class="container stack-layout">
          <div class="stack-copy">
            <p class="eyebrow"><span></span> {{ t("stack.eyebrow") }}</p>
            <h2>{{ t("stack.title") }}</h2>
            <p>{{ t("stack.intro") }}</p>
          </div>

          <ul class="skill-grid" :aria-label="t('a11y.technologySkills')">
            <li v-for="skill in skills" :key="skill.name" class="skill-item">
              <img
                v-if="skill.logo"
                :src="skill.logo"
                width="28"
                height="28"
                loading="lazy"
                decoding="async"
                alt=""
              />
              <span v-else class="skill-mark" aria-hidden="true">{{ skill.mark }}</span>
              <span>{{ skill.name }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="about" class="section about-section deferred-section">
        <div class="container about-panel">
          <p class="about-index" aria-hidden="true">{{ t("about.index") }}</p>
          <div>
            <p class="eyebrow"><span></span> {{ t("about.eyebrow") }}</p>
            <h2>{{ t("about.title") }}</h2>
          </div>
          <div class="about-copy">
            <p>{{ t("about.paragraphOne") }}</p>
            <p>{{ t("about.paragraphTwo") }}</p>
          </div>
        </div>
      </section>

      <section id="contact" class="section contact-section deferred-section">
        <div class="container contact-panel">
          <p class="eyebrow"><span></span> {{ t("contact.eyebrow") }}</p>
          <h2>{{ t("contact.title") }}</h2>
          <p>{{ t("contact.intro") }}</p>
          <a
            class="contact-email"
            :href="contactMailto"
          >
            KhadijahBadmus024@gmail.com <span aria-hidden="true">↗</span>
          </a>

          <div class="contact-links">
            <a href="https://github.com/Deejarh/" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a
              href="https://www.linkedin.com/in/badmus-damola-taiwo-643438158/"
              target="_blank"
              rel="noopener noreferrer"
            >LinkedIn ↗</a>
            <a href="https://twitter.com/kha_deejarh" target="_blank" rel="noopener noreferrer">X / Twitter ↗</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© {{ currentYear }} Damola Badmus Taiwo</p>
        <p>{{ t("footer.role") }}</p>
        <a href="#hero">{{ t("footer.backToTop") }} ↑</a>
      </div>
    </footer>
  </div>
</template>
