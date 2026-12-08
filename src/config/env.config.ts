/**
 * Backend addresses.
 * - `backendUrl` is used by the browser (admin panel, CMS editor).
 * - `cmsServerUrl` is used by the Next.js server to read published pages; set
 *   CMS_API_URL when the server reaches the API at another address (e.g. a private network).
 */
/** The deployed TCLG API. Override with NEXT_PUBLIC_BACKEND_URL (e.g. http://localhost:5000/api/v1 for local work). */
export const DEFAULT_BACKEND_URL = 'https://api.tclgindia.com/api/v1';

const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || DEFAULT_BACKEND_URL).replace(/\/$/, '');

export const ENV = {
  backendUrl,
  cmsApiUrl: backendUrl,
  cmsServerUrl: (process.env.CMS_API_URL || backendUrl).replace(/\/$/, ''),
} as const;
