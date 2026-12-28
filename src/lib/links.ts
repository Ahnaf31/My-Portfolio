/** External web links open in a new tab (handoff doc, Interactions). mailto: and tel: do not. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function linkAttrs(href: string): Record<string, string> {
  return isExternal(href) ? { target: '_blank', rel: 'noopener' } : {};
}
