const fs = require('node:fs');
const entry = 'Boss, after you promoted your nephew over me, should I train him—or does nepotism include onboarding?';
if (entry.length < 1 || entry.length > 200 || entry.trim() !== entry) throw new Error('Entry violates text gate');
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry, 'utf8');
