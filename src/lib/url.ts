const INTERNAL_ORIGIN = "http://internal.invalid";

function originOf(href: string) {
  try {
    const { protocol, origin } = new URL(href, INTERNAL_ORIGIN);
    return /^https?:$/.test(protocol) ? origin : undefined;
  } catch {
    return undefined;
  }
}

export function isExternalLink(href: string) {
  const origin = originOf(href);
  return origin !== undefined && origin !== INTERNAL_ORIGIN;
}

export function isInternalLink(href: string) {
  return originOf(href) === INTERNAL_ORIGIN;
}
