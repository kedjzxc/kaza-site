// Run from VS Code with the system Node, or use the installed desktop runtime on Windows.
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,delimiter,dirname} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const desktop=join(homedir(),'.cache','codex-runtimes','codex-primary-runtime','dependencies','node','bin','node.exe');
const [major,minor]=process.versions.node.split('.').map(Number);
const supported=major>20||(major===20&&minor>=9);
const node=(!supported||major<22)&&process.platform==='win32'&&existsSync(desktop) ? desktop : process.execPath;
if (node===process.execPath && !supported) throw new Error('Установите Node.js 24 для проекта KAZA.');
const next=join(root,'node_modules','next','dist','bin','next');
if(!existsSync(next)) throw new Error('Сначала установите зависимости командой npm ci.');
const tasks={
  dev:[next,'dev','--webpack','-H','127.0.0.1','-p','3478'],
  build:[next,'build','--webpack'],
  test:['--experimental-strip-types','--test','tests/brief.test.mjs','tests/schedule.test.mjs'],
  preview:[join(root,'scripts','serve.mjs'),'--port','3477'],
};
const domain = process.argv[2] === 'domain';
const key = domain ? 'build' : process.argv[2] || 'dev';
if (domain) Object.assign(process.env, {
  SITE_URL: 'https://kazaagency.by', ALLOW_INDEXING: 'true',
  GITHUB_PAGES: 'false', NEXT_PUBLIC_BASE_PATH: '',
});
if(!Object.hasOwn(tasks,key)) throw new Error('Выберите dev, build, preview или test.');
const r=spawnSync(node,tasks[key],{cwd:root,env:{...process.env,PATH:dirname(node)+delimiter+process.env.PATH,NEXT_TELEMETRY_DISABLED:'1'},stdio:'inherit'});
if(r.error) throw r.error;
process.exitCode=r.status??1;
if (key === 'build' && process.exitCode === 0) {
  const hints = spawnSync(node, ['scripts/font-hints.mjs'], { cwd: root, stdio: 'inherit' });
  if (hints.error) throw hints.error;
  process.exitCode = hints.status ?? 1;
}
