import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content'; 
import { z } from 'astro/zod';

const works = defineCollection({
    loader: glob({pattern: "src/content/**/*.md"}),
    schema: ({image}) => z.object({
        title: z.string().max(80),
        slug: z.string(),
        client: z.string().max(80),
        category: z.string().max(60),
        services: z.string().max(120),
        year: z.string().max(4),
        featuredImage: image(),
        imageTwo: image().optional(),
        imageThree: image().optional(),
        imageFour: image().optional(),
        liveSite: z.string().url().optional().nullable().or(z.literal("")),
        github: z.string().url().optional(),
        description: z.string().max(500),
        isFeatured: z.boolean(),
        isDraft: z.boolean()
    })
});

export const collections = { works };
