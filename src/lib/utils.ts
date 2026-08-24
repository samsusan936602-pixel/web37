export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function truncateDescription(text: string, maxChars: number = 500): string {
  if (text.length <= maxChars) return text;
  const truncated = text.slice(0, maxChars);
  const lastSentenceEnd = Math.max(
    truncated.lastIndexOf(". "),
    truncated.lastIndexOf("! "),
    truncated.lastIndexOf("? "),
  );
  if (lastSentenceEnd > maxChars * 0.5) {
    return truncated.slice(0, lastSentenceEnd + 1);
  }
  return truncated + "...";
}

export function cleanDescription(html: string): string {
  if (!html) return "";
  let text = html.replace(/<[^>]+>/g, " ");
  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  text = text.replace(/\s+/g, " ").trim();
  text = text.replace(/30[-\s]?day\s*(money\s*back|return|guarantee)[^.]*\./gi, "");
  text = text.replace(/\b(buy\s*now|shop\s*now|click\s*here|free\s*shipping\s*on\s*orders\s*over[^.]*\.)/gi, "");
  text = text.replace(/\s+/g, " ").replace(/\.\s*\./g, ".").trim();
  return truncateDescription(text, 600);
}
