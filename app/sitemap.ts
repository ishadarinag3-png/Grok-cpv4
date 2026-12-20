import type {MetadataRoute} from 'next';
/** Draft/owner/account URLs must not enter a public sitemap. */
export default function sitemap():MetadataRoute.Sitemap {return [];}
