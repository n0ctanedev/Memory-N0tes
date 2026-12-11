import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { topicSchema } from 'starlight-sidebar-topics/schema';
import { blogSchema } from 'starlight-blog/schema';
import { docsVersionsLoader } from 'starlight-versions/loader';
import { n0ctTagsSchema } from '@n0ctanedev/starlight-n0ct';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: (context) => blogSchema(context).merge(topicSchema).merge(n0ctTagsSchema) }),
  }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  // Required when versioning is enabled. Harmless while the Class XII-only site has no archive.
  versions: defineCollection({ loader: docsVersionsLoader() }),
};
