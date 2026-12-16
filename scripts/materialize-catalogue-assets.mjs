import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'assets/snapper');
const manifest = JSON.parse(fs.readFileSync(path.join(source, 'manifest.json'), 'utf8'));
if (manifest.format !== 'gzip-json-base64-v1') throw new Error('Unsupported catalogue artwork format');
const archive = Buffer.concat(manifest.parts.map((part) => {
  if (!/^images\.part-\d+\.bin$/.test(part)) throw new Error('Invalid artwork part name');
  return fs.readFileSync(path.join(source, part));
}));
if (createHash('sha256').update(archive).digest('hex') !== manifest.sha256) throw new Error('Catalogue artwork checksum mismatch');
const files = JSON.parse(gunzipSync(archive));
if (Object.keys(files).length !== manifest.files) throw new Error('Catalogue artwork count mismatch');
const destination = path.join(root, 'public/images/snapper');
fs.mkdirSync(destination, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  if (!/^[a-z0-9-]+\.webp$/.test(name)) throw new Error('Invalid artwork filename');
  const image = Buffer.from(content, 'base64');
  if (image.subarray(0, 4).toString() !== 'RIFF' || image.subarray(8, 12).toString() !== 'WEBP') throw new Error(`Invalid WebP: ${name}`);
  fs.writeFileSync(path.join(destination, name), image);
}
console.log(`[catalogue] ${manifest.files} original catalogue images prepared`);
