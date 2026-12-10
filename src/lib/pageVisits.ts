export const pageNameByPath: Readonly<Record<string, string>> = {
  "/": "home",
  "/about": "about",
  "/announcements": "announcements",
  "/be-a-josephian": "be-a-josephian",
  "/careers": "careers",
  "/data-privacy": "data-privacy",
  "/news": "news",
  "/privacy-policy": "privacy-policy",
  "/terms-of-service": "terms-of-service",
  "/what-we-offer": "what-we-offer",
};

const validPageNames = new Set(Object.values(pageNameByPath));

export function isPageName(value: string): boolean {
  return validPageNames.has(value);
}
