const fs = require('fs');
const path = require('path');

const filesToVerify = [
  'index.html',
  'product.html',
  'pricing.html',
  'contact.html',
  'css/styles.css',
  'js/app.js',
  'netlify.toml',
  'README.md',
  'assets/cargoflow-og.jpg'
];

console.log('--- CargoFlow AI Verification Run ---');

let hasError = false;

filesToVerify.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    console.log(`[PASS] File exists: ${file} (${stats.size} bytes)`);
  } else {
    console.error(`[FAIL] File missing: ${file}`);
    hasError = true;
  }
});

// HTML basic check: check matching tags for critical blocks
const htmlFiles = ['index.html', 'product.html', 'pricing.html', 'contact.html'];
htmlFiles.forEach(htmlFile => {
  const filePath = path.join(__dirname, htmlFile);
  if (!fs.existsSync(filePath)) return;

  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Verify footer notice
  if (content.includes("Built for Digital Heroes Training Task")) {
    console.log(`[PASS] ${htmlFile} contains mandatory footer notice.`);
  } else {
    console.error(`[FAIL] ${htmlFile} is missing mandatory footer notice.`);
    hasError = true;
  }

  // Verify stylesheet reference
  if (content.includes('href="css/styles.css"')) {
    console.log(`[PASS] ${htmlFile} references css/styles.css.`);
  } else {
    console.error(`[FAIL] ${htmlFile} is missing styles.css link.`);
    hasError = true;
  }

  // Verify JS reference
  if (content.includes('src="js/app.js"')) {
    console.log(`[PASS] ${htmlFile} references js/app.js.`);
  } else {
    console.error(`[FAIL] ${htmlFile} is missing app.js script link.`);
    hasError = true;
  }
});

if (hasError) {
  process.exit(1);
} else {
  console.log('--- All Verification Checks Passed! ---');
}
