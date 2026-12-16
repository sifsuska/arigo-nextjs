import fs from 'fs';
import path from 'path';

const LOCAL_DIR = './public/assets/img';
const BASE_URL = 'https://arigo-nextjs.vercel.app/assets/img';

// Recursively find all files inside public/image
function getFiles(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(getFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

const files = getFiles(LOCAL_DIR);
console.log(`Found ${files.length} files to replace...\n`);

for (const filePath of files) {
  // Convert local path (e.g., public\image\page-title\bg.jpg) to URL path
  const relativePath = path.relative(LOCAL_DIR, filePath).replace(/\\/g, '/');
  const url = `${BASE_URL}/${relativePath}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(`❌ [${res.status}] Skipped: ${relativePath}`);
      continue;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(filePath, buffer);
    console.log(`✅ Downloaded: ${relativePath}`);
  } catch (err) {
    console.log(`❌ Error on ${relativePath}: ${err.message}`);
  }
}

console.log('\nDone!');

