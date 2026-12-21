/**
 * Shared base URL resolver for all CLPAV4 integration and smoke tests.
 * Backward compatible with INTEGRATION_BASE_URL, SMOKE_BASE_URL, CLPAV4_BASE_URL,
 * and TEST_BASE_URL, defaulting to the isolated local preview server (127.0.0.1:3189).
 */
export function resolveIntegrationBaseUrl(): string {
  return (
    process.env.INTEGRATION_BASE_URL ||
    process.env.SMOKE_BASE_URL ||
    process.env.CLPAV4_BASE_URL ||
    process.env.TEST_BASE_URL ||
    'http://127.0.0.1:3189'
  ).replace(/\/+$/, '');
}

export const INTEGRATION_BASE_URL = resolveIntegrationBaseUrl();
