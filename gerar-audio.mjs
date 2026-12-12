// Gera a narração (voz Kokoro pf_dora) de cada fala da aula em audio/<hash>.mp3.
// Uso: node aula-teste-t-abelhas/gerar-audio.mjs   (na pasta "Edição com IA")
// Só gera as falas que ainda não têm arquivo; rode de novo depois de mudar textos.
import { readFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const html = readFileSync(join(here, 'index.html'), 'utf8');
const outDir = join(here, 'audio');
mkdirSync(outDir, { recursive: true });
process.env.HYPERFRAMES_PYTHON ||= join(homedir(), '.venvs/kokoro-tts/Scripts/python.exe');

const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };

const lines = [];
for (const m of html.matchAll(/say:\[(.*?)\]\}/gs)) lines.push(...eval('[' + m[1] + ']'));
for (const m of html.matchAll(/quiz\('.*?',\[.*?\],\d,'(.*?)'\)/g)) lines.push(m[1]);

const falar = t => t
  .replace(/\bH0\b/g, 'H zero').replace(/\bH1\b/g, 'H um')
  .replace(/\bgl\b/g, 'graus de liberdade')
  .replace(/\bn([AB])\b/g, 'n $1')
  .replace(/μ/g, 'mi ').replace(/σ/g, 'sigma')
  .replace(/≠/g, ' diferente de ').replace(/≤/g, ' menor ou igual a ')
  .replace(/\s>\s/g, ' maior que ').replace(/\s<\s/g, ' menor que ')
  .replace(/\s=\s/g, ' igual a ').replace(/\s[−-]\s/g, ' menos ').replace(/\s\+\s/g, ' mais ')
  .replace(/\s\/\s/g, ' dividido por ').replace(/[“”]/g, '');

const cli = join(root, '.claude/skills/hyperframes/scripts/plugin-cli.mjs');
let made = 0;
for (const t of [...new Set(lines)]) {
  const mp3 = join(outDir, fnv(t) + '.mp3');
  if (existsSync(mp3)) continue;
  const wav = mp3.replace(/\.mp3$/, '.wav');
  execFileSync('node', [cli, 'tts', falar(t), '--voice', 'pf_dora', '--lang', 'pt-br', '-o', wav], { stdio: 'ignore' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-b:a', '64k', mp3]);
  rmSync(wav);
  made++;
  console.log(`${made}: ${t.slice(0, 60)}`);
}
const keep = new Set([...new Set(lines)].map(t => fnv(t) + '.mp3'));
const gone = readdirSync(outDir).filter(f => f.endsWith('.mp3') && !keep.has(f));
for (const f of gone) rmSync(join(outDir, f));
console.log(`pronto: ${made} novos, ${gone.length} apagados (${gone.join(' ')}), ${keep.size} falas no total`);
