const fs = require('fs');
const path = require('path');

const maiDataContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'maiData.js'), 'utf8');

// Extract PRODUCTS array string
const startToken = 'export const PRODUCTS = ';
const endToken = ';\n\nexport const GARDEN_HISTORY =';

const startIndex = maiDataContent.indexOf(startToken);
const endIndex = maiDataContent.indexOf(endToken, startIndex);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find tokens in maiData.js');
  process.exit(1);
}

const productsCode = maiDataContent.slice(startIndex + startToken.length, endIndex);
const products = eval(productsCode);

const outputPath = path.join(__dirname, '..', 'src', 'data', 'products.json');
fs.writeFileSync(outputPath, JSON.stringify(products, null, 2), 'utf8');
console.log(`Successfully synced ${products.length} products to ${outputPath}`);
