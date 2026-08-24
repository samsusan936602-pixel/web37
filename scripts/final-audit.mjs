import fs from 'fs';

let pass = 0, fail = 0;
function check(name, ok, detail = '') {
  if (ok) { console.log(`PASS: ${name}`); pass++; }
  else { console.log(`FAIL: ${name} ${detail}`); fail++; }
}

// 1. Build check
console.log('=== BUILD ===');

// 2. Product count
const c = fs.readFileSync('src/lib/data/products.ts', 'utf8');
const prodCount = (c.match(/id: 'prod-/g) || []).length;
check('Products >= 70', prodCount >= 70, `(have ${prodCount})`);

// 3. Category distribution
const catMatches = [...c.matchAll(/category: '([^']+)'/g)];
const cats = {};
catMatches.forEach(m => { cats[m[1]] = (cats[m[1]] || 0) + 1; });
const catNames = Object.keys(cats);
check('6 categories', catNames.length === 6, `(have ${catNames.length})`);
check('Each category >= 4', Object.values(cats).every(v => v >= 4), JSON.stringify(cats));

// 4. $4.99 product
const prodBlocks = c.split("id: 'prod-");
let lowPrice = false;
for (let i = 1; i < prodBlocks.length; i++) {
  const pm = prodBlocks[i].match(/price: ([0-9.]+)/);
  if (pm && parseFloat(pm[1]) >= 3.99 && parseFloat(pm[1]) <= 6.99) { lowPrice = true; break; }
}
check('$3.99-$6.99 product exists', lowPrice);

// 5. Images local
const cdnRefs = (c.match(/cdn\.shopify\.com/g) || []).length;
check('No CDN image refs', cdnRefs === 0, `(have ${cdnRefs})`);
const localRefs = (c.match(/\/images\/products\//g) || []).length;
check('Has local image refs', localRefs > 0, `(have ${localRefs})`);

// 6. Hero images local
const heroFile = fs.readFileSync('src/components/home/Hero.tsx', 'utf8');
check('Hero image local', heroFile.includes('/images/hero/fixcraft-hero-planning.png'));
const storyFile = fs.readFileSync('src/components/home/BrandStory.tsx', 'utf8');
check('Story images local', storyFile.includes('/images/hero/fixcraft-story-organization.png') && storyFile.includes('/images/hero/fixcraft-story-home-repair.png'));

// 7. No 30-day
check('No 30-day mentions in products', !/30[-\s]?day/i.test(c));

// 8. No social media
const footer = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
const header = fs.readFileSync('src/components/layout/Header.tsx', 'utf8');
check('No social in footer', !/facebook|twitter|instagram|tiktok|youtube|linkedin|pinterest/i.test(footer));
check('No social in header', !/facebook|twitter|instagram|tiktok|youtube|linkedin|pinterest/i.test(header));

// 9. Footer links
check('Footer has footerExtraLinks', footer.includes('footerExtraLinks'));

// 10. Policy pages
const policies = ['shipping', 'returns', 'refund', 'privacy', 'terms', 'warranty', 'cookie', 'prop65', 'accessibility'];
policies.forEach(p => {
  check(`Policy ${p} exists`, fs.existsSync(`src/app/policies/${p}/page.tsx`));
});

// 11. Returns 7-day
const returnsPage = fs.readFileSync('src/app/policies/returns/page.tsx', 'utf8');
check('Returns says 7-day', returnsPage.includes('7-Day') || returnsPage.includes('7 day'));
check('Returns no 30-day', !/30[-\s]?day/i.test(returnsPage));

// 12. Terms
const termsPage = fs.readFileSync('src/app/policies/terms/page.tsx', 'utf8');
check('Terms JAMS', termsPage.includes('JAMS'));
check('Terms class action waiver', termsPage.includes('class action'));
check('Terms Delaware', termsPage.includes('Delaware'));

// 13. Privacy CCPA
const privPage = fs.readFileSync('src/app/policies/privacy/page.tsx', 'utf8');
check('Privacy CCPA', privPage.includes('CCPA'));
check('Privacy Do Not Sell', privPage.includes('Do Not Sell'));

// 14. Prop 65
const prop65Page = fs.readFileSync('src/app/policies/prop65/page.tsx', 'utf8');
check('Prop 65 warning', prop65Page.includes('Proposition 65'));

// 15. Accessibility
const accessPage = fs.readFileSync('src/app/policies/accessibility/page.tsx', 'utf8');
check('Accessibility WCAG 2.1', accessPage.includes('WCAG') && accessPage.includes('2.1'));

// 16. Warranty
const warPage = fs.readFileSync('src/app/policies/warranty/page.tsx', 'utf8');
check('Warranty electronics 1 year', warPage.includes('1 year'));
check('Warranty non-electronics 90 days', warPage.includes('90 days'));

// 17. Payment icons
const payFile = fs.readFileSync('src/components/payment/PaymentIcons.tsx', 'utf8');
['Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay', 'Discover'].forEach(p => {
  check(`Payment icon ${p}`, payFile.includes(p));
});

// 18. No demo text
const checkout = fs.readFileSync('src/components/checkout/CheckoutContent.tsx', 'utf8');
const login = fs.readFileSync('src/components/auth/LoginContent.tsx', 'utf8');
const register = fs.readFileSync('src/components/auth/RegisterContent.tsx', 'utf8');
check('No demo/development text', !/demo|development|preview/i.test(checkout + login + register));

// 19. SEO
check('sitemap.ts exists', fs.existsSync('src/app/sitemap.ts'));
check('robots.txt exists', fs.existsSync('public/robots.txt'));
check('icon.svg exists', fs.existsSync('src/app/icon.svg'));

// 20. Config
const config = fs.readFileSync('src/config/site.ts', 'utf8');
const icons = [...config.matchAll(/icon: "([^"]+)"/g)].map(m => m[1]);
check('Unique category icons', new Set(icons).size === icons.length, JSON.stringify(icons));
check('Return window 7 days', config.includes('returnWindowDays: 7'));

// 21. Local images on disk
const imgDir = fs.readdirSync('public/images/products').filter(f => fs.statSync('public/images/products/' + f).size > 1000).length;
check('303 images on disk', imgDir === 303, `(have ${imgDir})`);

const heroDir = fs.readdirSync('public/images/hero').length;
check('3 hero images', heroDir === 3, `(have ${heroDir})`);

// 22. next.config no remote patterns needed
const nextConfig = fs.readFileSync('next.config.ts', 'utf8');
check('No CDN remotePatterns needed', !nextConfig.includes('cdn.shopify.com'));

// 23. Truncated descriptions
let truncated = 0;
const descMatches = [...c.matchAll(/description: '((?:[^'\\]|\\.)*)'/g)];
descMatches.forEach(m => {
  if (m[1].endsWith('...') && m[1].length < 150) truncated++;
});
check('No severely truncated descriptions', truncated === 0, `(have ${truncated})`);

console.log(`\n=== RESULTS: ${pass} passed, ${fail} failed ===`);
process.exit(fail > 0 ? 1 : 0);
