<script setup lang="ts">
import DeejarhLogo from "@/assets/icons/DeejarhLogo.vue";

type Theme = "light" | "dark";

const theme = ref<Theme>("dark");
const themeActionLabel = computed(() => (theme.value === "dark" ? "Light" : "Dark"));

useHead({
  script: [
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

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const capabilities = [
  {
    number: "01",
    title: "Frontend architecture",
    description:
      "I design maintainable frontend systems with clear boundaries, reusable patterns, and a strong path from prototype to production.",
    detail: "React · Vue · Next.js · Nuxt · TypeScript",
  },
  {
    number: "02",
    title: "Performance engineering",
    description:
      "I treat speed as a product feature—reducing unnecessary JavaScript, improving rendering, and building for real devices and networks.",
    detail: "Core Web Vitals · Observability · Accessibility",
  },
  {
    number: "03",
    title: "Product delivery",
    description:
      "I turn ambiguous requirements into dependable releases by aligning design, product, APIs, analytics, and engineering around the user journey.",
    detail: "Fintech · Payments · AI products · Design systems",
  },
];

const projects = [
  {
    title: "Quiz App",
    eyebrow: "AI product · Real-time multiplayer",
    imgUrl: "/images/Quizapp.png",
    description:
      "An AI-powered quiz platform for solo play and real-time multiplayer rooms, with synchronized rounds, authoritative scoring, reconnect support, live standings, and rematches.",
    url: "https://quiz-app-two-topaz.vercel.app/",
    tools: ["Next.js", "TypeScript", "OpenAI", "Supabase", "PostgreSQL", "Realtime"],
  },
  {
    title: "Deejarh Bot",
    eyebrow: "Conversational portfolio",
    imgUrl: "/images/Bot.png",
    description:
      "A conversational portfolio assistant that uses OpenAI to turn my professional journey into an interactive, personal experience.",
    url: "https://deejarhbot.netlify.app/",
    tools: ["Nuxt", "TypeScript", "Node.js", "OpenAI", "Firebase"],
  },
  {
    title: "Omni",
    eyebrow: "Fintech · Payment infrastructure",
    imgUrl: "/images/Omni.png",
    description:
      "A flexible payment product that helps businesses create shareable payment links with dynamic forms and gives customers a focused checkout experience.",
    url: "https://www.torusmara.com/e-commerce",
    tools: ["Vue", "TypeScript", "REST APIs", "Tailwind CSS", "Payment SDKs"],
  },
  {
    title: "Send Money",
    eyebrow: "Fintech · Cross-border payments",
    imgUrl: "/images/SendMoney.png",
    description:
      "A cross-border transfer experience covering live exchange rates, beneficiary management, transaction flows, and reliable API integration.",
    url: "https://www.torusmara.com/global-settlement",
    tools: ["Vue", "JavaScript", "Vuex", "REST APIs", "Element UI"],
  },
  {
    title: "Trello Clone",
    eyebrow: "Productivity · Interaction design",
    imgUrl: "/images/Trello.jpeg",
    description:
      "A responsive task board with smooth drag-and-drop interactions for creating, organising, and prioritising work.",
    url: "https://deejarh-trello-clone.netlify.app/",
    tools: ["Nuxt", "Vue", "TypeScript", "VueUse", "CSS"],
  },
];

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
</script>

<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">Skip to content</a>

    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#hero" aria-label="Deejarh, home">
          <DeejarhLogo class="brand-logo" aria-hidden="true" />
        </a>

        <nav class="primary-nav" aria-label="Main navigation">
          <a v-for="link in navLinks" :key="link.href" :href="link.href">
            {{ link.label }}
          </a>
        </nav>

        <div class="header-actions">
          <button
            class="theme-toggle"
            type="button"
            :aria-label="`Switch to ${themeActionLabel.toLowerCase()} mode`"
            :title="`Switch to ${themeActionLabel.toLowerCase()} mode`"
            @click="toggleTheme"
          >
            <span class="theme-toggle-icon" aria-hidden="true">
              {{ theme === "dark" ? "☀" : "☾" }}
            </span>
            <span class="theme-toggle-label">{{ themeActionLabel }}</span>
          </button>

          <a
            class="header-cta"
            href="mailto:KhadijahBadmus024@gmail.com?subject=Frontend%20engineering%20opportunity"
          >
            Let’s talk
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
            <p class="eyebrow"><span></span> Frontend engineer</p>
            <h1>I build systems that stay fast as products scale.</h1>
            <p class="hero-intro">
              I’m Damola, a product-minded engineer creating dependable web
              experiences across fintech, payments, consumer platforms, and AI products.
            </p>

            <div class="hero-actions">
              <a class="button button-primary" href="#work">
                Explore selected work <span aria-hidden="true">↓</span>
              </a>
              <a
                class="button button-secondary"
                href="https://deejarhbot.netlify.app/"
              >
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure class="hero-portrait">
            <div class="hero-portrait-frame">
              <nuxt-img
                src="/images/Deejarh.png"
                alt="Portrait of Damola Badmus Taiwo"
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

          <dl class="hero-proof" aria-label="Professional snapshot">
            <div>
              <dt>5+ years</dt>
              <dd>Building production web products</dd>
            </div>
            <div>
              <dt>Frontend first</dt>
              <dd>Architecture, UX, and performance</dd>
            </div>
            <div>
              <dt>Product minded</dt>
              <dd>From ambiguity to dependable delivery</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="expertise" class="section expertise-section deferred-section">
        <div class="container">
          <div class="section-heading">
            <div>
              <p class="eyebrow"><span></span> How I work</p>
              <h2>Frontend engineering is more than shipping screens.</h2>
            </div>
            <p>
              I connect product intent, design quality, frontend architecture,
              and operational insight to deliver software that teams can keep building on.
            </p>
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
              <p class="eyebrow"><span></span> Selected work</p>
              <h2>Products built for real people and real complexity.</h2>
            </div>
            <p>
              A selection of AI, fintech, payment, and productivity experiences
              shaped through thoughtful frontend engineering.
            </p>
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
                :aria-label="`Open ${project.title}`"
              >
                <nuxt-img
                  :src="project.imgUrl"
                  :alt="`${project.title} interface preview`"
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
                    :aria-label="`Explore ${project.title}`"
                  >
                    ↗
                  </a>
                </div>
                <p class="project-description">{{ project.description }}</p>
                <ul class="project-tools" :aria-label="`${project.title} technologies`">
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
            <p class="eyebrow"><span></span> Technology</p>
            <h2>A practical stack for modern product engineering.</h2>
            <p>
              Tools change. The principles do not: strong browser fundamentals,
              typed systems, accessible interfaces, reliable data flow, and visibility in production.
            </p>
          </div>

          <ul class="skill-grid" aria-label="Technology skills">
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
          <p class="about-index" aria-hidden="true">DBT / ABOUT</p>
          <div>
            <p class="eyebrow"><span></span> About me</p>
            <h2>Calm thinking for complicated product problems.</h2>
          </div>
          <div class="about-copy">
            <p>
              I’m a frontend engineer who enjoys the space between product,
              design, and engineering. I care about the small interaction details,
              but I’m equally interested in the system that keeps those details consistent at scale.
            </p>
            <p>
              My experience spans financial products, dynamic payment flows,
              API-led applications, AI interfaces, and the operational tools that
              help teams understand what happens after release.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" class="section contact-section deferred-section">
        <div class="container contact-panel">
          <p class="eyebrow"><span></span> Let’s work together</p>
          <h2>Have a frontend challenge that deserves thoughtful attention?</h2>
          <p>
            I’m always open to a thoughtful conversation about ambitious products,
            strong engineering teams, and the next useful thing to build.
          </p>
          <a
            class="contact-email"
            href="mailto:KhadijahBadmus024@gmail.com?subject=Frontend%20engineering%20opportunity"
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
        <p>Frontend engineer</p>
        <a href="#hero">Back to top ↑</a>
      </div>
    </footer>
  </div>
</template>
