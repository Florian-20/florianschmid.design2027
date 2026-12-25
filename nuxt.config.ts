export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',

  modules: [
    '@nuxt/content',
    'nuxt-studio'
  ],

  content: {
    build: {
      markdown: {
        remarkPlugins: {
          'remark-unwrap-images': {},
        },
      },
    },
    // Nuxt Content v3 config lives in content.config.ts (collections/schemas).
    // Nothing extra needed here for a basic setup.
  },

  studio: {
    // Local editing (floating edit button in dev mode) works out of the box —
    // no config needed for that.
    //
    // To enable publishing from a deployed/production site, uncomment and
    // fill in your repo details:
    //
    // repository: {
    //   provider: 'github',
    //   owner: 'your-github-username',
    //   repo: 'your-repo-name',
    //   branch: 'main'
    // }
  },

  devtools: { enabled: true }
})
