import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        color: z.string(),
        year: z.number(),
        tags: z.array(z.string()).optional(),
        shortDescription: z.string(),
        description: z.string().optional(),
        vectorImage: z.string()
      })
    })
  }
})
