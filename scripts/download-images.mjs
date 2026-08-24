import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const PRODUCTS_FILE = 'E:/web/web37/src/lib/data/products.ts';
const IMG_DIR = 'E:/web/web37/public/images/products';
const HERO_DIR = 'E:/web/web37/public/images/hero';

fs.mkdirSync(IMG_DIR, { recursive: true });
fs.mkdirSync(HERO_DIR, { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const mod = url.startsWith('https') ? https : http;
    mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        download(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

function getExt(url) {
  const m = url.match(/\.(jpg|jpeg|png|webp|gif|svg)/i);
  return m ? m[1].toLowerCase() : 'jpg';
}

async function main() {
  const content = fs.readFileSync(PRODUCTS_FILE, 'utf8');
  
  // Extract all CDN image URLs
  const urlPattern = /'https:\/\/cdn\.shopify\.com\/[^']+'/g;
  const urls = [...new Set([...content.matchAll(urlPattern)].map(m => m[0].slice(1, -1)))];
  
  console.log(`Found ${urls.length} unique product image URLs`);
  
  // Download in batches of 10
  const urlToLocal = {};
  let downloaded = 0;
  let failed = 0;
  
  for (let i = 0; i < urls.length; i += 10) {
    const batch = urls.slice(i, i + 10);
    const results = await Promise.allSettled(
      batch.map(async (url) => {
        const ext = getExt(url);
        const filename = `img_${String(i + batch.indexOf(url)).padStart(4, '0')}.${ext}`;
        const dest = path.join(IMG_DIR, filename);
        if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
          urlToLocal[url] = `/images/products/${filename}`;
          return;
        }
        await download(url, dest);
        urlToLocal[url] = `/images/products/${filename}`;
        downloaded++;
      })
    );
    results.forEach(r => { if (r.status === 'rejected') { failed++; console.error('FAILED:', r.reason?.message?.substring(0, 80)); } });
    console.log(`Batch ${Math.floor(i/10)+1}/${Math.ceil(urls.length/10)} done. Downloaded: ${downloaded}, Failed: ${failed}`);
  }
  
  console.log(`\nProduct images: ${downloaded} downloaded, ${failed} failed, ${Object.keys(urlToLocal).length} total mapped`);
  
  // Download hero/brand images
  const heroImages = [
    { url: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&h=800&fit=crop', dest: path.join(HERO_DIR, 'hero-main.jpg') },
    { url: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=500&fit=crop', dest: path.join(HERO_DIR, 'story-1.jpg') },
    { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=500&fit=crop', dest: path.join(HERO_DIR, 'story-2.jpg') },
  ];
  
  for (const img of heroImages) {
    try {
      if (!fs.existsSync(img.dest) || fs.statSync(img.dest).size < 1000) {
        await download(img.url, img.dest);
        console.log(`Downloaded: ${path.basename(img.dest)}`);
      } else {
        console.log(`Already exists: ${path.basename(img.dest)}`);
      }
    } catch (e) {
      console.error(`Failed to download ${img.dest}: ${e.message}`);
    }
  }
  
  // Replace URLs in products.ts
  let updated = content;
  for (const [cdnUrl, localPath] of Object.entries(urlToLocal)) {
    // Escape special regex chars in URL
    const escaped = cdnUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    updated = updated.replace(new RegExp(`'${escaped}'`, 'g'), `'${localPath}'`);
  }
  
  fs.writeFileSync(PRODUCTS_FILE, updated, 'utf8');
  console.log(`\nUpdated products.ts with local image paths`);
  console.log(`Replacements made: ${Object.keys(urlToLocal).length}`);
  
  // Verify
  const remaining = (updated.match(/cdn\.shopify\.com/g) || []).length;
  console.log(`Remaining CDN references: ${remaining}`);
}

main().catch(console.error);
