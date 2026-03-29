// useBreadcrumb.js
import useSWR from 'swr';

export function useBreadcrumb({
  getById,
  resources = ['clients', 'commissions', 'shoots', 'users'],
  pathname,
} = {}) {
  if (typeof getById !== 'function') {
    throw new Error('useBreadcrumb: options.getById (async) is required.');
  }

  const path = typeof pathname === 'string'
    ? pathname
    : (typeof window !== 'undefined' ? window.location.pathname : '/');

  const pathParts = path
    .split('/')
    .filter(Boolean)
    .map((p) => decodeURIComponent(p));

  const firstPart = pathParts[0] ?? '';

  const numIdx = pathParts
    .map((p, i) => (/^\d+$/.test(p) ? i : -1))
    .filter((i) => i >= 0);

  const pairs = [];
  const pushPair = (resource, idx) => {
    if (idx == null) return;
    const val = pathParts[idx];
    if (!/^\d+$/.test(val)) return;
    pairs.push({ resource, id: Number(val), index: idx });
  };

  if (firstPart === 'clients') {
    pushPair('clients', numIdx[0]);
    pushPair('commissions', numIdx[1]);
    pushPair('shoots', numIdx[2]);
  } else if (firstPart === 'commissions') {
    pushPair('commissions', numIdx[0]);
    pushPair('shoots', numIdx[1]);
  } else if (firstPart === 'shoots') {
    pushPair('shoots', numIdx[0]);
  } else if (firstPart === 'users') {
    pushPair('users', numIdx[0]);
  } else {
    for (const idx of numIdx) {
      const prev = pathParts[idx - 1];
      if (resources.includes(prev)) pushPair(prev, idx);
    }
  }

  const swrKey = pairs.length
    ? ['breadcrumbs', ...pairs.map((p) => `${p.resource}/${p.id}`)].join('|')
    : null;

  const { data: results, error, isLoading } = useSWR(
    swrKey,
    async () => {
      const out = await Promise.all(
        pairs.map((p) => getById(`${p.resource}/${p.id}`)),
      );
      return out;
    },
  );

  const breadcrumbParts = [...pathParts];
  if (results) {
    pairs.forEach((p, i) => {
      const obj = results[i];
      let name;
      if (p.resource === 'shoots') {
        name = obj?.commission?.name ?? obj?.name ?? obj?.title ?? obj?.label ?? null;
      } else {
        name = obj?.name ?? obj?.title ?? obj?.label ?? null;
      }
      if (name) breadcrumbParts[p.index] = name;
    });
  }

  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

  const breadcrumb = breadcrumbParts.length
    ? breadcrumbParts
      .filter((part, index) => {
        const lower = part.toLowerCase();
        // Keep leading resource segment, drop subsequent duplicates
        if (['clients', 'commissions', 'shoots'].includes(lower) && index !== 0) {
          return false;
        }
        return true;
      })
      .map(cap)
      .join(' > ')
    : 'Dashboard';

  return { breadcrumb, pairs, results, isLoading, error, swrKey, pathParts };
}

export default useBreadcrumb;
