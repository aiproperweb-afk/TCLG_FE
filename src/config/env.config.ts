/**
 * Backend addresses.
 * - `backendUrl` is used by the browser (admin panel, CMS editor).
 * - `cmsServerUrl` is used by the Next.js server to read published pages; set
 *   CMS_API_URL when the server reaches the API at another address (e.g. a private network).
 */
const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:5000/api/v1').replace(/\/$/, '');

export const ENV = {
  backendUrl,
  cmsApiUrl: backendUrl,
  cmsServerUrl: (process.env.CMS_API_URL ?? backendUrl).replace(/\/$/, ''),
} as const;
