/**
 * SAFEKEY AI Investigation Service Adapter
 * ----------------------------------------
 * Configure VITE_AI_API_ENDPOINT in your hosting platform Environment Variables
 * (e.g., Vercel / Netlify) to connect a backend AI proxy endpoint.
 * NEVER expose private API keys in frontend source code.
 */

export const AI_CONFIG = {
  endpoint: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_AI_API_ENDPOINT) || '',
  mode: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_AI_API_ENDPOINT) ? 'LIVE' : 'DEMO'
};

export async function requestAIInvestigation(incidentLog, lang = 'id') {
  if (!AI_CONFIG.endpoint) {
    return { mode: 'DEMO', data: null };
  }
  const response = await fetch(AI_CONFIG.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ incidentLog, lang })
  });
  if (!response.ok) {
    throw new Error(`AI API request failed (${response.status})`);
  }
  return { mode: 'LIVE', data: await response.json() };
}
