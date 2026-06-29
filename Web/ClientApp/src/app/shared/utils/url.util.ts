export function normalizeApiUrl(apiUrl: string): string {
  const cleaned = apiUrl
    .trim()
    .replace(/\/+$/, '') 
    .replace(/([^:]\/)\/+/g, '$1'); 
  const normalized = cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
  return normalized;
}

export function joinUrl(...parts: Array<string | undefined | null>): string {
  const segments = parts
    .filter((part): part is string => Boolean(part) || part === '0')
    .map((part) => part.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean);

  if (segments.length === 0) {
    return '';
  }

  const prefix = parts[0]?.toString().startsWith('/') ? '/' : '';
  return `${prefix}${segments.join('/')}`;
}
