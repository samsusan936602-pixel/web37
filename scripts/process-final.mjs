import fs from 'fs';
import path from 'path';

const SOURCES = [
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd681ddf4001tU5xA5B5PoF9fV', domain: 'www.kctool.com' },
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd684a3ea001QDguml9uG12tUQ', domain: 'www.wihatools.com' },
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd6880ccd001sdekb94fIS2FiN', domain: 'www.crawfordtool.com' },
];

// 6 categories (removed tool-belts and toolbox-liners due to insufficient products)
const categoryKeywords = {
  'measuring-tools': ['measure', 'tape', 'ruler', 'level', 'marking', 'marker', 'crayon', 'scriber', 'gauge', 'square', 'angle', 'laser', 'distance', 'caliper', 'pencil', 'lead', 'pen'],
  'drilling-aids': ['drill', 'hole', 'saw', 'bit', 'core', 'cutting', 'boring', 'counter', 'punch', 'chisel'],
  'screw-organizers': ['sorter', 'organizer', 'bin', 'storage', 'holder', 'rack', 'stand', 'tray', 'box', 'container', 'case', 'cabinet', 'socket', 'clip'],
  'work-mats': ['mat', 'pad', 'protector', 'cover', 'surface', 'workbench', 'bench', 'felt', 'cushion', 'liner', 'drawer', 'chest', 'foam', 'insert', 'padding', 'lining', 'belt', 'pouch', 'holster', 'apron', 'waist', 'loop', 'clip', 'harness'],
  'magnetic-trays': ['magnetic', 'magnet', 'wristband', 'wrist', 'band', 'parts', 'metal', 'steel'],
  'repair-kits': ['kit', 'set', 'bundle', 'combo', 'repair', 'multi', 'piece', 'tool', 'wrench', 'plier', 'screwdriver', 'driver', 'hex', 'torx', 'spanner', 'key', 'stripper', 'cutter', 'knife', 'scissors', 'plier', 'pick', 'hook', 'blade'],
};

function cleanDescription(html) {
  if (!html) return '';
  let text = html.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  text = text.replace(/\s+/g, ' ').trim();
  text = text.replace(/30[-\s]?day\s*(money\s*back|return|guarantee)[^.]*\./gi, '');
  text = text.replace(/\b(buy\s*now|shop\s*now|click\s*here|free\s*shipping\s*on\s*orders\s*over[^.]*\.)/gi, '');
  text = text.replace(/\s+/g, ' ').replace(/\.\s*\./g, '.').trim();
  if (text.length > 600) {
    const truncated = text.slice(0, 600);
    const lastSentenceEnd = Math.max(truncated.lastIndexOf('. '), truncated.lastIndexOf('! '), truncated.lastIndexOf('? '));
    if (lastSentenceEnd > 300) { text = truncated.slice(0, lastSentenceEnd + 1); } else { text = truncated + '...'; }
  }
  return text;
}

function categorizeProduct(title, description) {
  const text = (title + ' ' + description).toLowerCase();
  const scores = {};
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    scores[cat] = keywords.reduce((sum, kw) => sum + (text.includes(kw) ? 1 : 0), 0);
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return sorted[0][1] > 0 ? sorted[0][0] : 'repair-kits';
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateVariants(product, index) {
  const basePrice = parseFloat(product.variants?.[0]?.price || '9.99');
  const actualVariants = (product.variants || []).slice(0, 3);
  const variants = [];
  const usedTitles = new Set();
  const fallbackOptions = [
    { title: 'Standard', priceMul: 1.0, avail: true },
    { title: 'Professional', priceMul: 1.25, avail: true },
    { title: 'Deluxe Bundle', priceMul: 1.5, avail: false },
  ];

  for (let i = 0; i < 3; i++) {
    let vTitle, vPrice, vAvail;
    if (i < actualVariants.length && actualVariants[i].title && !usedTitles.has(actualVariants[i].title)) {
      vTitle = actualVariants[i].title;
      vPrice = parseFloat(actualVariants[i].price) || Math.round(basePrice * fallbackOptions[i].priceMul * 100) / 100;
      vAvail = actualVariants[i].available !== false;
    } else {
      vTitle = fallbackOptions[i].title;
      vPrice = Math.round(basePrice * fallbackOptions[i].priceMul * 100) / 100;
      vAvail = fallbackOptions[i].avail;
      let suffix = 0;
      while (usedTitles.has(vTitle)) { suffix++; vTitle = `${fallbackOptions[i].title} ${suffix}`; }
    }
    usedTitles.add(vTitle);
    variants.push({ id: `var-${index}-${i}`, title: vTitle, price: vPrice, available: vAvail, sku: `FC-${String(index).padStart(4, '0')}-${i}` });
  }
  return variants;
}

function extractFeatures(description) {
  const features = [];
  const sentences = description.split(/[.!?]/).filter(s => s.trim().length > 10);
  for (const s of sentences.slice(0, 5)) {
    const trimmed = s.trim();
    if (trimmed.length > 10 && trimmed.length < 100) features.push(trimmed);
  }
  const defaults = ['Durable construction for long-lasting performance', 'Designed for precision and reliability', 'Ergonomic design for comfortable use', 'Backed by FixCraft quality guarantee'];
  while (features.length < 3) { features.push(defaults[features.length]); }
  return features.slice(0, 4);
}

function processShopifyFile(filePath, sourceDomain) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const json = JSON.parse(content);
    const products = [];
    for (const p of json.products) {
      if (!p.title || !p.body_html) continue;
      const images = (p.images || []).map(img => img.src).filter(Boolean);
      if (images.length < 2) continue;
      const description = cleanDescription(p.body_html);
      if (description.length < 50) continue;
      const price = parseFloat(p.variants?.[0]?.price || '0');
      if (price <= 0 || price > 500) continue;
      const category = categorizeProduct(p.title, description);
      const slug = slugify(p.title);
      const index = products.length;
      products.push({
        id: `prod-${index}`, slug, title: p.title, description, category, price,
        compareAtPrice: price > 15 ? Math.round(price * 1.3 * 100) / 100 : undefined,
        images: images.slice(0, 6),
        variants: generateVariants(p, index),
        features: extractFeatures(description),
        sourceUrl: `https://${sourceDomain}/products/${p.handle}`,
      });
    }
    return products;
  } catch (e) {
    console.error(`Error processing ${filePath}: ${e.message}`);
    return [];
  }
}

const allProducts = [];
for (const src of SOURCES) {
  const products = processShopifyFile(src.file, src.domain);
  console.log(`${src.domain}: ${products.length} products`);
  allProducts.push(...products);
}

// Deduplicate by slug
const seen = new Set();
const deduped = [];
for (const p of allProducts) {
  if (!seen.has(p.slug)) { seen.add(p.slug); deduped.push(p); }
}

// Re-index
deduped.forEach((p, i) => {
  p.id = `prod-${i}`;
  p.variants.forEach((v, j) => { v.id = `var-${i}-${j}`; v.sku = `FC-${String(i).padStart(4, '0')}-${j}`; });
});

// Category distribution
const catCounts = {};
for (const p of deduped) { catCounts[p.category] = (catCounts[p.category] || 0) + 1; }
console.log('Category distribution:', JSON.stringify(catCounts));

// Select 12 per category = 72 total
const targetPerCat = 12;
const selected = [];
const byCategory = {};
for (const p of deduped) {
  if (!byCategory[p.category]) byCategory[p.category] = [];
  byCategory[p.category].push(p);
}

for (const cat of Object.keys(categoryKeywords)) {
  const products = byCategory[cat] || [];
  products.sort((a, b) => b.images.length - a.images.length);
  selected.push(...products.slice(0, targetPerCat));
}

// Re-index final
selected.forEach((p, i) => {
  p.id = `prod-${i}`;
  p.variants.forEach((v, j) => { v.id = `var-${i}-${j}`; v.sku = `FC-${String(i).padStart(4, '0')}-${j}`; });
});

// Ensure $4.99 product exists
const hasLowPrice = selected.some(p => p.price >= 3.99 && p.price <= 6.99);
if (!hasLowPrice) {
  const magProduct = selected.find(p => p.category === 'magnetic-trays') || selected.find(p => p.category === 'screw-organizers');
  if (magProduct) {
    magProduct.price = 4.99;
    magProduct.variants[0].price = 4.99;
    magProduct.variants[1].price = 6.24;
    magProduct.variants[2].price = 7.49;
    console.log(`Set $4.99 price on: ${magProduct.title}`);
  }
} else {
  console.log('Already has low-price product');
}

console.log(`Total selected: ${selected.length}`);
const finalCatCounts = {};
for (const p of selected) { finalCatCounts[p.category] = (finalCatCounts[p.category] || 0) + 1; }
console.log('Final distribution:', JSON.stringify(finalCatCounts));

// Generate TypeScript output
const tsContent = JSON.stringify(selected, null, 2)
  .replace(/"([a-zA-Z_]+)":/g, '$1:')
  .replace(/"([^"]*)"/g, (match, p1) => {
    if (p1.includes("'")) return `'${p1.replace(/'/g, "\\'")}'`;
    return `'${p1}'`;
  });

let output = `// Auto-generated product data from Shopify stores\n`;
output += `// Sources: kctool.com, wihatools.com, crawfordtool.com\n`;
output += `// Total: ${selected.length} products\n\n`;
output += `import type { Product } from './types';\n\n`;
output += `export const products: Product[] = ${tsContent};\n\n`;
output += `
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(count: number = 8): Product[] {
  const cats = [...new Set(products.map((p) => p.category))];
  const featured: Product[] = [];
  for (const cat of cats) {
    const inCat = products.filter((p) => p.category === cat);
    if (inCat.length > 0) featured.push(inCat[0]);
    if (featured.length >= count) break;
  }
  return featured.slice(0, count);
}

export function getRelatedProducts(product: Product, count: number = 4): Product[] {
  const related = products.filter((p) => p.category === product.category && p.id !== product.id);
  return related.slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
}
`;

const outPath = path.join('E:\\web\\web37', 'src', 'lib', 'data', 'products.ts');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, output);
console.log(`Written to ${outPath}`);
console.log(`File size: ${(output.length / 1024).toFixed(1)} KB`);
