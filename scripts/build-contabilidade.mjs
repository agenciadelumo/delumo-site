// Publica o site da Zambon Contabilidade (pasta contabilidade/, projeto Next.js próprio)
// em delumo.com.br/contabilidade: gera o export estático com caminho base /contabilidade
// e copia para dist/contabilidade. O formulário envia para /api/zambon-contato (Neon).
import { execFileSync } from 'node:child_process';
import { cp, readFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const app = path.join(root, 'contabilidade');
const output = path.join(root, 'dist', 'contabilidade');
if (!existsSync(path.join(app, 'package.json'))) throw new Error('Pasta contabilidade/ sem package.json');
if (!existsSync(path.join(root, 'dist'))) throw new Error('Rode package-site.mjs antes (dist/ inexistente)');

const env = {
  ...process.env,
  ZAMBON_STATIC_EXPORT: '1',
  NEXT_PUBLIC_BASE_PATH: '/contabilidade',
  NEXT_PUBLIC_NOINDEX: '1',
  NEXT_PUBLIC_CONTACT_ENDPOINT: '/api/zambon-contato',
  NEXT_TELEMETRY_DISABLED: '1',
};
const run = (args) => execFileSync('npm', args, { cwd: app, env, stdio: 'inherit' });

if (!existsSync(path.join(app, 'node_modules', 'next'))) run(['ci', '--no-audit', '--no-fund']);
await rm(path.join(app, 'out'), { recursive: true, force: true });
run(['run', 'build:static']);

await rm(output, { recursive: true, force: true });
await cp(path.join(app, 'out'), output, { recursive: true });
for (const route of ['index.html', 'contato.html', 'servicos.html', 'servicos/deixar-de-ser-mei.html', 'servicos/folha-de-pagamento.html', 'troca-de-contador-erechim.html', 'escala-6x1-x-4x2.html', 'politica-de-privacidade.html', 'llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml', 'videos/edison-zambon.mp4']) {
  if (!existsSync(path.join(output, route))) throw new Error(`Rota ausente em dist/contabilidade: ${route}`);
}
const html = await readFile(path.join(output, 'index.html'), 'utf8');
if (!html.includes('/contabilidade/_next/')) throw new Error('Export sem o caminho base /contabilidade');
console.log('Zambon Contabilidade publicado em dist/contabilidade.');
