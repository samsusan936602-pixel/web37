import fs from 'fs';
import path from 'path';

const SOURCES = [
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd681ddf4001tU5xA5B5PoF9fV', domain: 'www.kctool.com' },
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd684a3ea001QDguml9uG12tUQ', domain: 'www.wihatools.com' },
  { file: 'C:\\Users\\app\\.local\\share\\opencode\\tool-output\\tool_fd6880ccd001sdekb94fIS2FiN', domain: 'www.crawfordtool.com' },
];

// Stricter category keywords - must match product TYPE not just any word
// Each category has primary keywords that must appear in title (not just description)
const categoryRules = {
  'measuring-tools': {
    keywords: ['tape measure', 'laser level', 'marking crayon', 'marking pen', 'marking paste', 'scriber', 'feeler gage', 'feeler gauge', 'caliper', 'ruler', 'square', 'gauge', 'marking pencil', 'marking lead', 'refill lead', 'dry refill', 'marking tool', 'level', 'plumb bob', 'angle finder', 'depth gauge'],
    titleKeywords: ['measure', 'tape', 'level', 'marker', 'crayon', 'scriber', 'gauge', 'gage', 'square', 'caliper', 'pencil', 'lead', 'refill', 'pen', 'ruler', 'pica', 'stabila'],
    exclude: ['cable', 'wire', 'stripper', 'knife', 'plier', 'wrench', 'screwdriver', 'hat', 'backpack', 'case', 'trolley', 'chest', 'mallet', 'tray set'],
  },
  'drilling-aids': {
    keywords: ['drill bit', 'hole saw', 'drill guide', 'countersink', 'counterbore', 'drill template', 'punch', 'chisel', 'borer', 'core bit', 'step drill', 'drill set', 'drill blade', 'nutdriver', 'power blade', 'bit holder', 'bit magnetizer'],
    titleKeywords: ['drill', 'bit', 'hole saw', 'punch', 'chisel', 'countersink', 'nutdriver', 'power blade', 'bit holder', 'magnetizer', 'bit'],
    exclude: ['cable', 'wire', 'stripper', 'knife', 'tape measure', 'level', 'hat', 'backpack'],
  },
  'screw-organizers': {
    keywords: ['sorter', 'organizer', 'storage bin', 'socket organizer', 'screw sorter', 'parts bin', 'storage case', 'tool case', 'tool chest', 'tool backpack', 'tool hauler', 'rolling tool', 'trolley', 'tool roll', ' Magnetic tray', 'parts tray'],
    titleKeywords: ['sorter', 'organizer', 'bin', 'case', 'chest', 'backpack', 'trolley', 'haul', 'tray', 'cabinet', 'box', 'storage', 'roll'],
    exclude: ['plier', 'screwdriver', 'wrench', 'stripper', 'cable', 'wire', 'knife', 'hat', 'magnet', 'feeler'],
  },
  'work-mats': {
    keywords: ['work mat', 'workbench mat', 'bench mat', 'protective mat', 'anti-scratch mat', 'workbench cover', 'bench cover', 'tool mat', 'drawer liner', 'toolbox liner', 'foam liner', 'drawer mat', 'workbench pad', 'surface protector'],
    titleKeywords: ['mat', 'pad', 'liner', 'cover', 'protector', 'cushion', 'felt'],
    exclude: ['plier', 'screwdriver', 'wrench', 'stripper', 'cable', 'wire', 'knife', 'hat', 'backpack', 'marking', 'crayon', 'paste'],
  },
  'magnetic-trays': {
    keywords: ['magnetic tray', 'magnetic wristband', 'magnetic wrist', 'magnetic parts tray', 'magnetic holder', 'magnetic band', 'magnetic bowl', 'pop-up tray', 'magnetic dish'],
    titleKeywords: ['magnetic tray', 'magnetic wrist', 'magnetic band', 'magnetic holder', 'magnetic bowl', 'magnetic dish', 'pop-up tray', 'magnetizer', 'magnetic parts'],
    exclude: ['plier', 'screwdriver', 'wrench', 'stripper', 'cable', 'wire', 'knife', 'hat', 'backpack', 'feeler', 'nutdriver', 'bit holder'],
  },
  'repair-kits': {
    keywords: ['tool set', 'repair kit', 'tool kit', 'combo set', 'wrench set', 'screwdriver set', 'plier set', 'ratchet set', 'mallet set', 'bit set', 'socket set', 'driver set', 'hex key set', 'torx set', 'multi-tool', 'tool bundle'],
    titleKeywords: ['set', 'kit', 'bundle', 'combo', 'multi', 'piece'],
    exclude: ['cable', 'wire', 'stripper', 'knife', 'hat', 'backpack', 'trolley', 'refill', 'lead', 'crayon', 'paste', 'feeler'],
  },
};

function cleanDescription(html) {
  if (!html) return '';
  let text = html.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  text = text.replace(/&sup2;/g, '²').replace(/&deg;/g, '°').replace(/&times;/g, 'x').replace(/&mdash;/g, '-').replace(/&ndash;/g, '-');
  text = text.replace(/\s+/g, ' ').trim();
  text = text.replace(/30[-\s]?day\s*(money\s*back|return|guarantee)[^.]*\./gi, '');
  text = text.replace(/\b(buy\s*now|shop\s*now|click\s*here|free\s*shipping\s*on\s*orders\s*over[^.]*\.)/gi, '');
  text = text.replace(/\s+/g, ' ').replace(/\.\s*\./g, '.').trim();
  // Don't truncate - keep full description but cap at 800 chars at sentence boundary
  if (text.length > 800) {
    const truncated = text.slice(0, 800);
    const lastSentenceEnd = Math.max(truncated.lastIndexOf('. '), truncated.lastIndexOf('! '), truncated.lastIndexOf('? '));
    if (lastSentenceEnd > 300) { text = truncated.slice(0, lastSentenceEnd + 1); } else { text = truncated + '...'; }
  }
  return text;
}

function categorizeProduct(title, description) {
  const titleLower = title.toLowerCase();
  const descLower = description.toLowerCase();
  const fullText = titleLower + ' ' + descLower;
  
  const scores = {};
  for (const [cat, rules] of Object.entries(categoryRules)) {
    let score = 0;
    
    // Check title keywords (higher weight)
    for (const kw of rules.titleKeywords) {
      if (titleLower.includes(kw)) score += 3;
    }
    
    // Check general keywords
    for (const kw of rules.keywords) {
      if (fullText.includes(kw)) score += 2;
    }
    
    // Check exclusions (negative weight)
    for (const ex of rules.exclude) {
      if (titleLower.includes(ex)) score -= 5;
    }
    
    scores[cat] = score;
  }
  
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] >= 3) {
    return sorted[0][0];
  }
  
  return null; // No good match
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateVariants(product, index) {
  const basePrice = parseFloat(product.variants?.[0]?.price || '9.99');
  const actualVariants = (product.variants || []).slice(0, 3);
  const variants = [];
  const usedTitles = new Set();
  
  // Try to generate meaningful variant names based on product attributes
  const title = product.title;
  let variantNames = [];
  
  // Check for color variants in actual Shopify data
  const hasColors = actualVariants.length > 1 && actualVariants.every(v => 
    /^(red|blue|green|yellow|black|white|gray|grey|orange|purple|magenta|brown|pink)$/i.test(v.title)
  );
  
  if (hasColors) {
    variantNames = actualVariants.slice(0, 3).map(v => v.title);
  } else if (actualVariants.length >= 3 && actualVariants.every(v => v.title && v.title !== 'Default Title')) {
    variantNames = actualVariants.slice(0, 3).map(v => v.title);
  } else {
    // Generate based on product type
    if (/set|kit|bundle/i.test(title)) {
      const match = title.match(/(\d+)\s*piece/i) || title.match(/(\d+)\s*pc/i);
      const count = match ? match[1] : '3';
      variantNames = [`${count}-Piece Set`, `Extended Set`, `Professional Bundle`];
    } else if (/refill|lead/i.test(title)) {
      const match = title.match(/(\d+)\s*lead/i) || title.match(/(\d+)\s*piece/i);
      const count = match ? match[1] : '12';
      variantNames = [`${count} Leads`, `Double Pack`, `Bulk Refill Pack`];
    } else if (/magnetic|tray/i.test(title)) {
      variantNames = [`Single`, `2-Pack`, `Professional 3-Pack`];
    } else if (/measure|gauge|gage|level/i.test(title)) {
      variantNames = [`Standard`, `With Case`, `Professional Grade`];
    } else {
      variantNames = [`Standard`, `Professional`, `Deluxe Bundle`];
    }
  }
  
  const priceMultipliers = [1.0, 1.25, 1.5];
  const availFlags = [true, true, false];
  
  for (let i = 0; i < 3; i++) {
    let vTitle = variantNames[i] || `Option ${i + 1}`;
    let suffix = 0;
    while (usedTitles.has(vTitle)) { suffix++; vTitle = `${variantNames[i]} ${suffix}`; }
    usedTitles.add(vTitle);
    
    let vPrice, vAvail;
    if (i < actualVariants.length && actualVariants[i].title && actualVariants[i].title !== 'Default Title' && hasColors) {
      vPrice = parseFloat(actualVariants[i].price) || Math.round(basePrice * priceMultipliers[i] * 100) / 100;
      vAvail = actualVariants[i].available !== false;
    } else {
      vPrice = Math.round(basePrice * priceMultipliers[i] * 100) / 100;
      vAvail = availFlags[i];
    }
    
    variants.push({
      id: `var-${index}-${i}`,
      title: vTitle,
      price: vPrice,
      available: vAvail,
      sku: `FC-${String(index).padStart(4, '0')}-${i}`,
    });
  }
  return variants;
}

function extractFeatures(description, title) {
  const features = [];
  const sentences = description.split(/[.!?]/).filter(s => s.trim().length > 15);
  
  for (const s of sentences) {
    const trimmed = s.trim();
    // Only use sentences that describe a feature (not too long, not too short)
    if (trimmed.length > 15 && trimmed.length < 120) {
      // Skip sentences that are just dimensions or part numbers
      if (/^\d/.test(trimmed) && trimmed.length < 40) continue;
      if (/^made in/i.test(trimmed)) continue;
      features.push(trimmed);
    }
    if (features.length >= 4) break;
  }
  
  // Add relevant generic features based on title
  const titleLower = title.toLowerCase();
  const genericFeatures = [];
  
  if (/magnetic/i.test(titleLower)) genericFeatures.push('Strong magnetic hold keeps parts in place');
  if (/measure|gauge|gage|level/i.test(titleLower)) genericFeatures.push('Precision-calibrated for accurate readings');
  if (/set|kit|bundle/i.test(titleLower)) genericFeatures.push('Complete set for versatile use');
  if (/refill|lead/i.test(titleLower)) genericFeatures.push('Compatible with standard marking tools');
  if (/tray|organizer|sorter/i.test(titleLower)) genericFeatures.push('Keeps workspace organized and efficient');
  if (/mat|pad|liner/i.test(titleLower)) genericFeatures.push('Protects surfaces from scratches and damage');
  if (/drill|bit/i.test(titleLower)) genericFeatures.push('Heat-treated steel for durability');
  if (/screwdriver|driver/i.test(titleLower)) genericFeatures.push('Ergonomic grip for comfortable handling');
  
  while (features.length < 3 && genericFeatures.length > 0) {
    const f = genericFeatures.shift();
    if (!features.includes(f)) features.push(f);
  }
  
  const defaults = ['Durable construction for long-lasting performance', 'Designed for precision and reliability', 'Backed by FixCraft quality guarantee'];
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
      let images = (p.images || []).map(img => img.src).filter(Boolean);
      if (images.length < 1) continue;
      if (images.length === 1) images = [images[0], images[0]];
      
      const description = cleanDescription(p.body_html);
      if (description.length < 50) continue;
      
      const price = parseFloat(p.variants?.[0]?.price || '0');
      if (price <= 0 || price > 500) continue;
      
      // Categorize strictly
      const category = categorizeProduct(p.title, description);
      if (!category) continue; // Skip products that don't fit any category
      
      // Skip apparel
      if (/hat|cap|shirt|apparel|clothing|beanie/i.test(p.title)) continue;
      
      // Skip duplicates of cable strippers (we have too many)
      if (/cable\s*strip|wire\s*strip/i.test(p.title) && category !== 'repair-kits') {
        // Only keep cable strippers in repair-kits if they're part of a set
        continue;
      }
      
      const slug = slugify(p.title);
      const index = products.length;
      products.push({
        id: `prod-${index}`, slug, title: p.title, description, category, price,
        compareAtPrice: price > 15 ? Math.round(price * 1.3 * 100) / 100 : undefined,
        images: images.slice(0, 6),
        variants: generateVariants(p, index),
        features: extractFeatures(description, p.title),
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
  console.log(`${src.domain}: ${products.length} valid products`);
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

const catCounts = {};
for (const p of deduped) { catCounts[p.category] = (catCounts[p.category] || 0) + 1; }
console.log('Category distribution:', JSON.stringify(catCounts));

// Select up to 13 per category
const targetPerCat = 13;
const selected = [];
const byCategory = {};
for (const p of deduped) {
  if (!byCategory[p.category]) byCategory[p.category] = [];
  byCategory[p.category].push(p);
}

for (const cat of Object.keys(categoryRules)) {
  const products = byCategory[cat] || [];
  products.sort((a, b) => b.images.length - a.images.length);
  selected.push(...products.slice(0, targetPerCat));
}

// Re-index final
selected.forEach((p, i) => {
  p.id = `prod-${i}`;
  p.variants.forEach((v, j) => { v.id = `var-${i}-${j}`; v.sku = `FC-${String(i).padStart(4, '0')}-${j}`; });
});

// Ensure $4.99-$6.99 product exists
const hasLowPrice = selected.some(p => p.price >= 3.99 && p.price <= 6.99);
if (!hasLowPrice) {
  // Find a small magnetic tray or organizer product
  const target = selected.find(p => p.category === 'magnetic-trays') || 
                 selected.find(p => p.category === 'screw-organizers') ||
                 selected.find(p => p.price < 10);
  if (target) {
    target.price = 4.99;
    target.variants[0].price = 4.99;
    target.variants[1].price = 6.24;
    target.variants[2].price = 7.49;
    console.log(`Set $4.99 price on: ${target.title}`);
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
output += `// Total: ${selected.length} products\n`;
output += `// Categories: ${Object.keys(categoryRules).length}\n\n`;
output += `import type { Product } from '../types';\n\n`;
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
