import fs from 'fs';

// Read config
const config = fs.readFileSync('src/config/site.ts', 'utf8');
const icons = [...config.matchAll(/icon: "([^"]+)"/g)].map(m => m[1]);
const slugs = [...config.matchAll(/slug: "([^"]+)"/g)].map(m => m[1]);
const uniqueIcons = [...new Set(icons)];

console.log('=== CONFIG AUDIT ===');
console.log('Categories:', slugs.length);
console.log('Icons:', JSON.stringify(icons));
console.log('Unique icons:', uniqueIcons.length);
console.log('All unique:', uniqueIcons.length === icons.length);

// Read products
const products = fs.readFileSync('src/lib/data/products.ts', 'utf8');
const prodCount = (products.match(/id: 'prod-/g) || []).length;
const catMatches = [...products.matchAll(/category: '([^']+)'/g)];
const cats = {};
catMatches.forEach(m => { cats[m[1]] = (cats[m[1]] || 0) + 1; });
const totalProducts = Object.values(cats).reduce((a, b) => a + b, 0);

console.log('\n=== PRODUCT AUDIT ===');
console.log('Total products:', totalProducts);
console.log('Distribution:', JSON.stringify(cats));
console.log('Meets 70+:', totalProducts >= 70);

// Check $3.99-$6.99 product
const prodBlocks = products.split("id: 'prod-");
let lowPriceFound = false;
for (let i = 1; i < prodBlocks.length; i++) {
  const block = prodBlocks[i];
  const pm = block.match(/price: ([0-9.]+)/);
  if (pm) {
    const p = parseFloat(pm[1]);
    if (p >= 3.99 && p <= 6.99) {
      const tm = block.match(/title: '([^']+)'/);
      console.log('Low-price product:', tm ? tm[1] : 'unknown', '- $' + p);
      lowPriceFound = true;
      break;
    }
  }
}
console.log('Has $3.99-$6.99 product:', lowPriceFound);

// Check for 30-day mentions
const has30day = /30[-\s]?day/i.test(products);
console.log('\n=== COMPLIANCE AUDIT ===');
console.log('No 30-day mentions:', !has30day);

// Check social media
const allSrc = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8') + fs.readFileSync('src/components/layout/Header.tsx', 'utf8');
const hasSocial = /facebook|twitter|instagram|tiktok|youtube|linkedin|pinterest/i.test(allSrc);
console.log('No social media buttons:', !hasSocial);

// Check footer links
const footerContent = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
console.log('Footer has Do Not Sell:', footerContent.includes('Do Not Sell'));
console.log('Footer has Prop 65:', footerContent.includes('Prop 65'));
console.log('Footer has Cookie Policy:', footerContent.includes('Cookie Policy'));
console.log('Footer has Accessibility:', footerContent.includes('Accessibility'));

// Check policy pages exist
const policies = ['shipping', 'returns', 'refund', 'privacy', 'terms', 'warranty', 'cookie', 'prop65', 'accessibility'];
policies.forEach(p => {
  const exists = fs.existsSync(`src/app/policies/${p}/page.tsx`);
  console.log(`Policy ${p}:`, exists ? 'EXISTS' : 'MISSING');
});

// Check return window
const returnsPage = fs.readFileSync('src/app/policies/returns/page.tsx', 'utf8');
console.log('Returns policy says 7-day:', returnsPage.includes('7-Day Return') || returnsPage.includes('7-day'));
console.log('Returns policy has 30-day:', /30[-\s]?day/i.test(returnsPage));

// Check payment icons
const paymentFile = fs.readFileSync('src/components/payment/PaymentIcons.tsx', 'utf8');
const payments = ['Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay', 'Discover'];
payments.forEach(p => {
  console.log(`Payment icon ${p}:`, paymentFile.includes(p) ? 'EXISTS' : 'MISSING');
});

// Check images
const imgMatches = [...products.matchAll(/images: \[([^\]]+)\]/g)];
let imgIssues = 0;
imgMatches.forEach((m, i) => {
  const imgs = m[1].split(',').map(s => s.trim().replace(/'/g, ''));
  if (imgs.length < 2) { console.log(`Product ${i}: only ${imgs.length} images`); imgIssues++; }
});
console.log('\n=== IMAGE AUDIT ===');
console.log('All products have 2+ images:', imgIssues === 0);

// Check variants
const varMatches = [...products.matchAll(/variants: \[([^\]]+)\]/g)];
let varIssues = 0;
varMatches.forEach((m, i) => {
  const block = m[1];
  const titles = [...block.matchAll(/title: '([^']+)'/g)].map(t => t[1]);
  if (titles.length < 3) { console.log(`Product ${i}: only ${titles.length} variants`); varIssues++; }
  const unique = new Set(titles);
  if (unique.size < titles.length) { console.log(`Product ${i}: duplicate variant titles`); varIssues++; }
});
console.log('All products have 3 unique variants:', varIssues === 0);

// Check for demo/development text
const checkoutFile = fs.readFileSync('src/components/checkout/CheckoutContent.tsx', 'utf8');
const loginFile = fs.readFileSync('src/components/auth/LoginContent.tsx', 'utf8');
const registerFile = fs.readFileSync('src/components/auth/RegisterContent.tsx', 'utf8');
const hasDemoText = /demo|development|preview|test mode/i.test(checkoutFile + loginFile + registerFile);
console.log('\n=== TEXT AUDIT ===');
console.log('No demo/development text:', !hasDemoText);

console.log('\n=== AUDIT COMPLETE ===');
