import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/projects'
	}),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.coerce.date(),
		category: z.enum(['Professional', 'Big Project', 'Hobby']).default('Hobby'),
		role: z.string().optional(),
		youtube_url: z.string().url().optional(),
		media_images: z.array(z.string()).default([]),
		engine: z.string(),
		api: z.enum(['Vulkan', 'OpenGL', 'DirectX', 'Metal', 'WebGPU']).optional(),
		features: z.array(z.string()).min(1),
		domain: z.enum(['Graphics', 'Networking', 'Gameplay', 'Tools', 'Engine', 'Research', 'Applications']),
		performance_metrics: z.array(z.string()).default([]),
		problem: z.string().optional(),
		approach: z.array(z.string()).default([]),
		outcomes: z.array(z.string()).default([]),
		external_url: z.string().url().optional(),
		external_label: z.string().optional(),
		evidence_links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
		build_mode: z.enum(['Hand-written', 'Agent-directed']).default('Hand-written'),
		build_note: z.string().optional(),
		// The part of a shipped game I worked on, in one line.
		part: z.string().optional()
	})
});

export const collections = {
	projects
};
