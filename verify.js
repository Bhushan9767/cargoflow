const fs = require('fs');
const path = require('path');

const filesToCheck = [
  'index.html',
  'product.html',
  'pricing.html',
  'contact.html',
  'css/style.css',
  'js/main.js',
  'netlify.toml',
  'README.md',
  'assets/cargoflow-og.jpg'
];

let failed = false;

console.log('--- CargoFlow AI Verification Run ---');

// 1. File existence checks
filesToCheck.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    console.log(`[PASS] File exists: ${file} (${stats.size} bytes)`);
  } else {
    console.log(`[FAIL] File missing: ${file}`);
    failed = true;
  }
});

// 2. Reference & Footer content audits
const htmlFiles = ['index.html', 'product.html', 'pricing.html', 'contact.html'];
const footerNotice = 'Built for Digital Heroes Training Task';

htmlFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Check Footer Notice
    if (content.includes(footerNotice)) {
      console.log(`[PASS] ${file} contains mandatory footer notice.`);
    } else {
      console.log(`[FAIL] ${file} is missing mandatory footer notice.`);
      failed = true;
    }

    // Check stylesheet reference (css/style.css)
    if (content.includes('css/style.css')) {
      console.log(`[PASS] ${file} references css/style.css.`);
    } else {
      console.log(`[FAIL] ${file} does not reference css/style.css.`);
      failed = true;
    }

    // Check script reference (js/main.js)
    if (content.includes('js/main.js')) {
      console.log(`[PASS] ${file} references js/main.js.`);
    } else {
      console.log(`[FAIL] ${file} does not reference js/main.js.`);
      failed = true;
    }
  }
});

if (failed) {
  console.log('--- Verification Failed! ---');
  process.exit(1);
} else {
  console.log('--- All Verification Checks Passed! ---');
}
