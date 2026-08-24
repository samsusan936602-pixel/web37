import fs from 'fs';
import path from 'path';
import https from 'https';

const PRODUCTS_FILE = 'E:/web/web37/src/lib/data/products.ts';
const IMG_DIR = 'E:/web/web37/public/images/products';
const HERO_DIR = 'E:/web/web37/public/images/hero';

fs.mkdirSync(IMG_DIR, { recursive: true });
fs.mkdirSync(HERO_DIR, { recursive: true });

function download(url, dest, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      const file = fs.createWriteStream(dest);
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }, timeout: 15000 }, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          file.close();
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          download(response.headers.location, dest, remaining).then(resolve).catch(reject);
          return;
        }
        if (response.statusCode !== 200) {
          file.close();
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          if (remaining > 0) { setTimeout(() => attempt(remaining - 1), 1000); }
          else { reject(new Error(`HTTP ${response.statusCode}`)); }
          return;
        }
        response.pipe(file);
        file.on('finish', () => { file.close(); resolve(); });
      }).on('error', (err) => {
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        if (remaining > 0) { setTimeout(() => attempt(remaining - 1), 2000); }
        else { reject(err); }
      }).on('timeout', function() {
        this.destroy();
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        if (remaining > 0) { setTimeout(() => attempt(remaining - 1), 2000); }
        else { reject(new Error('timeout')); }
      });
    };
    attempt(retries);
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
  
  // Build URL -> local path mapping
  const urlToLocal = {};
  let needDownload = [];
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const ext = getExt(url);
    const filename = `img_${String(i).padStart(4, '0')}.${ext}`;
    const dest = path.join(IMG_DIR, filename);
    const localPath = `/images/products/${filename}`;
    
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
      urlToLocal[url] = localPath;
    } else {
      needDownload.push({ url, dest, localPath, index: i });
    }
  }
  
  console.log(`Already downloaded: ${Object.keys(urlToLocal).length}, Need to download: ${needDownload.length}`);
  
  // Download missing images
  for (let i = 0; i < needDownload.length; i++) {
    const item = needDownload[i];
    try {
      await download(item.url, item.dest);
      urlToLocal[item.url] = item.localPath;
      console.log(`Downloaded [${i+1}/${needDownload.length}]: ${path.basename(item.dest)}`);
    } catch (e) {
      console.error(`FAIL [${i+1}]: ${e.message}`);
      urlToLocal[item.url] = item.url; // fallback to CDN
    }
    await new Promise(r => setTimeout(r, 100));
  }
  
  // Download hero images
  const heroImages = [
    { url: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&h=800&fit=crop', dest: path.join(HERO_DIR, 'hero-main.jpg') },
    { url: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=500&fit=crop', dest: path.join(HERO_DIR, 'story-1.jpg') },
    { url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=500&fit=crop', dest: path.join(HERO_DIR, 'story-2.jpg') },
  ];
  
  for (const img of heroImages) {
    try {
      if (!fs.existsSync(img.dest) || fs.statSync(img.dest).size < 1000) {
        await download(img.url, img.dest);
        console.log(`Downloaded hero: ${path.basename(img.dest)}`);
      } else {
        console.log(`Hero exists: ${path.basename(img.dest)}`);
      }
    } catch (e) {
      console.error(`Hero fail: ${e.message}`);
    }
  }
  
  // Replace URLs in products.ts
  let updated = content;
  let replacements = 0;
  for (const [cdnUrl, localPath] of Object.entries(urlToLocal)) {
    if (cdnUrl === localPath) continue;
    const escaped = cdnUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const before = updated;
    updated = updated.replace(new RegExp(`'${escaped}'`, 'g'), `'${localPath}'`);
    if (updated !== before) replacements++;
  }
  
  fs.writeFileSync(PRODUCTS_FILE, updated, 'utf8');
  console.log(`\nUpdated products.ts: ${replacements} URL mappings applied`);
  
  const remaining = (updated.match(/cdn\.shopify\.com/g) || []).length;
  console.log(`Remaining CDN references: ${remaining}`);
  console.log(`Local image references: ${(updated.match(/\/images\/products\//g) || []).length}`);
  
  // Count total images on disk
  const totalImages = fs.readdirSync(IMG_DIR).filter(f => fs.statSync(path.join(IMG_DIR, f)).size > 1000).length;
  console.log(`Total images on disk: ${totalImages}`);
}

main().catch(console.error);
