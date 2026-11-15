import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../../');
const htmlFile = path.join(rootDir, 'OpenPath_Roha_Pitch_Deck.html');
const pdfFile = path.join(rootDir, 'OpenPath_Roha_Pitch_Deck.pdf');

if (!fs.existsSync(htmlFile)) {
  console.error('HTML file not found at:', htmlFile);
  process.exit(1);
}

const htmlUrl = 'file:///' + htmlFile.replace(/\\/g, '/');
console.log('Loading deck from:', htmlUrl);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto(htmlUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);

await page.pdf({
  path: pdfFile,
  format: 'A4',
  landscape: true,
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await browser.close();
console.log('SUCCESS: Pitch Deck PDF generated at:', pdfFile);
