import fs from 'fs';

const c = fs.readFileSync('src/lib/data/products.ts', 'utf8');
const blocks = c.split("id: 'prod-");
const results = [];
for (let i = 1; i < blocks.length; i++) {
  const b = blocks[i];
  const tm = b.match(/title: '([^']+)'/);
  const cm = b.match(/category: '([^']+)'/);
  const pm = b.match(/price: ([0-9.]+)/);
  if (tm && cm && pm) {
    results.push({ id: i, title: tm[1].substring(0, 70), cat: cm[1], price: parseFloat(pm[1]) });
  }
}

const cats = {};
results.forEach(r => {
  if (!cats[r.cat]) cats[r.cat] = [];
  cats[r.cat].push(r);
});

for (const [cat, prods] of Object.entries(cats)) {
  console.log('\n=== ' + cat + ' (' + prods.length + ') ===');
  prods.forEach(p => console.log('  $' + p.price + ' | ' + p.title));
}

console.log('\n=== SUMMARY ===');
console.log('Total products:', results.length);
const lowPrice = results.filter(p => p.price >= 3.99 && p.price <= 6.99);
console.log('Low-price products ($3.99-$6.99):', lowPrice.length);
lowPrice.forEach(p => console.log('  $' + p.price + ' | ' + p.title + ' | ' + p.cat));

// Check for truncated descriptions
const descMatches = [...c.matchAll(/description: '([^']*)'/g)];
let truncated = 0;
descMatches.forEach(m => {
  const d = m[1];
  if (d.endsWith('...') && d.length < 150) {
    truncated++;
    console.log('TRUNCATED:', d.substring(0, 80));
  }
});
console.log('\nTruncated descriptions:', truncated);
