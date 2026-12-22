// The public health contract proves liveness only, not Neon readiness.
export type Health = { status: 'ok'; service: 'golfdb-developer-api' };

export function isHealthy(value: unknown): value is Health {
  if (!value || typeof value !== 'object') return false;
  const result = value as Record<string, unknown>;
  return result.status === 'ok' && result.service === 'golfdb-developer-api';
}

export async function checkHealth(signal: AbortSignal): Promise<Health> {
  const response = await fetch('/api/health', {
    signal,
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error('Health request failed');
  const data: unknown = await response.json();
  if (!isHealthy(data)) throw new Error('Unexpected health response');
  return data;
}
