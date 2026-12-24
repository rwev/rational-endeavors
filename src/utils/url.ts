const FILE_EXTENSION = /\.[a-z0-9]+$/i;

export function withBase(path: string): string {
  const prefix = import.meta.env.BASE_URL.replace(/\/$/, '');
  const hashAt = path.indexOf('#');
  const hash = hashAt === -1 ? '' : path.slice(hashAt);
  const beforeHash = hashAt === -1 ? path : path.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const query = queryAt === -1 ? '' : beforeHash.slice(queryAt);
  const pathname = queryAt === -1 ? beforeHash : beforeHash.slice(0, queryAt);

  if (pathname === '' || pathname === '/') {
    return `${prefix}/${query}${hash}`;
  }

  const rooted = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const slash =
    FILE_EXTENSION.test(rooted) || rooted.endsWith('/') ? rooted : `${rooted}/`;
  return `${prefix}${slash}${query}${hash}`;
}
