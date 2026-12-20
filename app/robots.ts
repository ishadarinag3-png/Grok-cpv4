import type { MetadataRoute } from 'next';
/** No reviewed indexable routes have been approved. This is not access control. */
export default function robots():MetadataRoute.Robots {
  return {rules:{userAgent:'*',disallow:'/'}};
}
