export const siteUrl = "https://sjsfi.vercel.app";

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, siteUrl).toString();
}
