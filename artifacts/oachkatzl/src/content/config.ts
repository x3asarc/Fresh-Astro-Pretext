import { defineCollection, z } from 'astro:content';

const faqItem = z.object({
  question: z.string(),
  answer: z.string(),
});

const localGuideCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    showEvents: z.boolean().optional(),
    externalLinks: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
      description: z.string().optional(),
    })).optional(),
    aeoSnapshot: z.string().refine(
      (text) => {
        const words = text.trim().split(/\s+/).length;
        return words >= 35 && words <= 65 && text.includes('Oachkatzl');
      },
      { message: 'AEO snapshot must be 35-65 words and mention Oachkatzl' }
    ),
    insiderTip: z.string(),
    coordinates: z.object({
      lat: z.number(),
      lng: z.number(),
    }),
    category: z.enum(['village', 'attraction', 'activity', 'dining', 'transportation', 'event']),
    distanceFromApartment: z.string(),
    openingHours: z.object({
      monday: z.string().optional(),
      tuesday: z.string().optional(),
      wednesday: z.string().optional(),
      thursday: z.string().optional(),
      friday: z.string().optional(),
      saturday: z.string().optional(),
      sunday: z.string().optional(),
    }).optional(),
    image: z.string().optional(),
    website: z.string().url().optional(),
    phone: z.string().optional(),
    featured: z.boolean().default(false),
    parentSlug: z.string().optional(),
    urlPath: z.string().optional(),
    pubDate: z.string().optional(),
    faq: z.array(faqItem).optional(),
    title_en: z.string().optional(),
    description_en: z.string().max(200).optional(),
    title_fr: z.string().optional(),
    description_fr: z.string().max(200).optional(),
    title_cs: z.string().optional(),
    description_cs: z.string().max(200).optional(),
    title_it: z.string().optional(),
    description_it: z.string().max(200).optional(),
    insiderTip_en: z.string().optional(),
    insiderTip_fr: z.string().optional(),
    insiderTip_cs: z.string().optional(),
    insiderTip_it: z.string().optional(),
  }),
});

export const collections = {
  localGuide: localGuideCollection,
};
