import fs from 'node:fs';
import path from 'node:path';

const source = 'C:\\Users\\ACER\\.gemini\\antigravity-ide\\brain\\1a3aa512-9489-440e-97c8-fd9af6d8a8dc\\media__1785177975525.jpg';
const targetDir = 'c:\\Users\\ACER\\OneDrive\\Desktop\\Gemini asist\\Personal Blog\\personal-hub\\public';
const target = path.join(targetDir, 'darsha.jpg');

try {
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.copyFileSync(source, target);
  console.log('Successfully copied photo to ' + target);
} catch (err) {
  console.error('Error copying photo:', err);
}
