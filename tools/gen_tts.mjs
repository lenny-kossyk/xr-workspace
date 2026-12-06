import { CHAPTERS } from '../src/content.js';
import fs from 'fs';
fs.mkdirSync('tts/txt', { recursive: true });
CHAPTERS.forEach((c, i) => fs.writeFileSync(`tts/txt/k${String(i + 1).padStart(2, '0')}.txt`, c.say.replace(/\s+/g, ' ').trim() + '\n'));
console.log('ok', CHAPTERS.length);
