const baseUrl = import.meta.env.BASE_URL || "/";
const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
const basePath = normalizedBase === "/" ? "" : normalizedBase.slice(0, -1);

export function assetPath(path) {
  return `${normalizedBase}${path.replace(/^\//, "")}`;
}

export function browserPath(route) {
  if (!route.startsWith("/")) return route;
  return `${basePath}${route}` || "/";
}

export function currentAppRoute() {
  const pathname = basePath && window.location.pathname.startsWith(`${basePath}/`)
    ? window.location.pathname.slice(basePath.length)
    : window.location.pathname;
  return `${pathname || "/"}${window.location.search}`;
}
