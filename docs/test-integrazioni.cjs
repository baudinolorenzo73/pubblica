'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const base = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
function run(cmd, args, input) {
  const r = spawnSync(cmd, args, { input, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr || r.stdout); return r.stdout;
}
function part(from, to) { const i = html.indexOf(from); assert.ok(i >= 0, from); const j = html.indexOf(to, i); assert.ok(j > i, to); return html.slice(i, j); }
for (const [i, m] of [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].entries()) {
  if (!/type="text\/plain"/.test(m[1])) new vm.Script(m[2], { filename: 'script-' + i });
}
const versione = JSON.parse(fs.readFileSync(path.join(base, 'versione.json'))).versione;
assert.equal(versione, '3.21.0');
const i18n = fs.readFileSync(path.join(base, 'i18n.js'), 'utf8');
new vm.Script(i18n, { filename: 'i18n.js' });
assert.match(html, /<script src="i18n.js" defer><\/script>/);
assert.match(fs.readFileSync(path.join(base, 'sw.js'), 'utf8'), /'i18n.js'/);
{
  const saved = new Map(), listeners = {}, selected = { value: 'it', addEventListener: (k, fn) => { listeners[k] = fn; } };
  const note = { hidden: true };
  const root = { nodeType: 1, tagName: 'DIV', childNodes: [], closest: () => null, hasAttribute: () => false };
  const button = { ...root, tagName: 'BUTTON', childNodes: [] };
  const label = { nodeType: 3, nodeValue: 'Pubblica su GitHub', parentElement: button };
  button.childNodes = [label];
  const body = { ...root, tagName: 'BODY', childNodes: [button] };
  let changed;
  const ic = { window: {}, navigator: { language: 'en-US' }, localStorage: {
    getItem: k => saved.get(k) || null, setItem: (k, v) => saved.set(k, v)
  }, document: { body, documentElement: { lang: 'it' },
    getElementById: id => id === 'lingua-ui' ? selected : note,
    addEventListener: (k, fn) => { listeners[k] = fn; }
  }, MutationObserver: class { constructor(fn) { changed = fn; } observe() {} } };
  vm.runInNewContext(i18n, ic);
  listeners.DOMContentLoaded();
  assert.equal(label.nodeValue, 'Publish to GitHub');
  assert.equal(selected.value, 'en');
  assert.equal(note.hidden, false);
  ic.window.PubblicaI18n.setLanguage('it');
  assert.equal(label.nodeValue, 'Pubblica su GitHub');
  assert.equal(saved.get('pubblica.ui.lang'), 'it');
  label.nodeValue = 'Controlla e ripara';
  changed([{ type: 'characterData', target: label }]);
  ic.window.PubblicaI18n.setLanguage('en');
  assert.equal(label.nodeValue, 'Check and repair');
}
const siteMenu = html.match(/<section id="v-g-sito"[\s\S]*?<\/section>/)?.[0] || '';
assert.match(siteMenu, /<div class="menu">[\s\S]*id="installa-repo-link" class="btn voce"[\s\S]*<\/div>/);
assert.equal((siteMenu.match(/id="installa-repo-link"/g) || []).length, 1);
assert.ok(html.includes("const VERSIONE = self.VERSIONE || '" + versione + "'"));
assert.ok(fs.readFileSync(path.join(base, 'versione.js'), 'utf8').includes("self.VERSIONE = '" + versione + "'"));

const elements = new Map(), handlers = new Map();
const $ = id => {
  if (!elements.has(id)) elements.set(id, { textContent: '', value: '', dataset: {}, addEventListener: (e, f) => handlers.set(id + ':' + e, f), setAttribute() {}, removeAttribute() {}, replaceChildren() {} });
  return elements.get(id);
};
const ctx = vm.createContext({ $, URL, console, CFG: { attivo: 'lollo/prova' }, TOKEN: 'mock', S: { occupato: false }, SITI: new Map(), navigator: { userAgent: 'Android' }, window: { open: (...a) => ctx.opened.push(a) }, opened: [], normRepo: s => s, aggiornaSito() {} });
vm.runInContext(part('function sitoHttps(url)', 'async function aggiornaSito(forza)'), ctx);
assert.equal(vm.runInContext(`identitaPwa('{"start_url":"../app?x=1#test"}', 'https://lollo.example/pkg/manifest.json')`, ctx), 'https://lollo.example/app?x=1');
assert.equal(vm.runInContext(`identitaPwa('{"id":"./","start_url":"index.html"}', 'https://lollo.example/pkg/manifest.json')`, ctx), 'https://lollo.example/pkg/');
assert.equal(vm.runInContext(`identitaPwa('{"start_url":"https://evil.example/"}', 'https://lollo.example/manifest.json')`, ctx), '');
assert.equal(vm.runInContext(`identitaPwa('invalid', 'https://lollo.example/manifest.json')`, ctx), '');
vm.runInContext(part("$('#voce-installa-repo').addEventListener", "$('#voce-sito').addEventListener"), ctx);
const click = handlers.get('#voce-installa-repo:click');
const site = { stato: 'attivo', url: 'https://lollo.example/app/', manifest: 'https://lollo.example/app/manifest.json', manifestId: 'https://lollo.example/app/', pwa: true };
ctx.SITI.set('lollo/prova', site);

(async () => {
  await click(); assert.equal(ctx.opened[0][0], site.url);
  assert.match($('#installa-repo-stato').textContent, /Chrome/);
  let calls = 0, options, done;
  ctx.navigator.install = o => { calls++; options = o; return new Promise(r => { done = r; }); };
  const waiting = click(); await click(); assert.equal(calls, 1); assert.equal(options.manifestId, site.manifestId);
  done(); await waiting;
  ctx.navigator.install = () => Promise.reject({ name: 'AbortError' });
  await click(); assert.match($('#installa-repo-stato').textContent, /annullata/);
  ctx.navigator.install = () => Promise.reject({ name: 'DataError' });
  await click(); assert.match($('#installa-repo-stato').textContent, /Manifest/);
  site.pwa = false; calls = 0; ctx.navigator.install = () => { calls++; };
  await click(); assert.equal(calls, 0);
  site.pwa = true; site.url = 'javascript:alert(1)'; await click(); assert.equal(calls, 0);

  vm.runInContext(part('const REGOLE_LOG =', '/* ---------- notifiche a fine compilazione'), ctx);
  for (const log of ['Unsupported class file major version 65', 'Minimum supported Gradle version is 8.11', 'org.gradle.wrapper.GradleWrapperMain', 'Manifest merger failed', 'java.lang.OutOfMemoryError', 'No space left on device', 'ModuleNotFoundError: No module named xyz', 'Could not GET \'https://repo.example\'']) {
    ctx.testLog = log; assert.ok(vm.runInContext('diagnosiLog(testLog).length', ctx) > 0, log);
  }
  assert.equal(vm.runInContext("diagnosiLog('BUILD SUCCESSFUL').length", ctx), 0);

  vm.runInContext(part('function workflowJava(modulo)', '\n(() => {'), Object.assign(ctx, { moduloJavaValido: s => /^[A-Za-z][A-Za-z0-9_-]*$/.test(s) }));
  const workflow = vm.runInContext("workflowJava('app')", ctx);
  assert.throws(() => vm.runInContext("workflowJava('app;exit')", ctx));
  const steps = JSON.parse(run('python3', ['-c', 'import sys,yaml,json; print(json.dumps(yaml.safe_load(sys.stdin)["jobs"]["build"]["steps"]))'], workflow));
  for (const s of steps.filter(s => s.run)) run('bash', ['-n'], s.run);
  const build = steps.find(s => s.name === 'Compila APK debug');
  assert.match(build.run, /set -o pipefail/); assert.match(build.run, /tee/);
  assert.ok(steps.find(s => s.if === 'always()' && s.with.name === 'java-build-log'));
  const collect = steps.find(s => s.name === 'Raccogli APK e impronte SHA-256');
  assert.match(collect.run, /z\.testzip\(\)/); assert.match(collect.run, /verify --verbose --print-certs/);
  const tmp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'pubblica-test-'));
  try {
    const fail = spawnSync('bash', ['-e', '-o', 'pipefail', '-c', 'gradle() { echo "fixture errore Gradle"; return 7; };\n' + build.run], { cwd: tmp, env: { ...process.env, RUNNER_TEMP: tmp }, encoding: 'utf8' });
    assert.equal(fail.status, 7, 'tee deve conservare il codice di uscita Gradle');
    assert.match(fs.readFileSync(path.join(tmp, 'pubblica-java-build.log'), 'utf8'), /fixture errore/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }

  const line = html.split('\n').find(l => l.startsWith('const SCRIPT = '));
  const py = JSON.parse(line.slice(15, -1));
  run('python3', ['-c', 'import sys,ast; ast.parse(sys.stdin.read())'], py);
  const pe = py.slice(py.indexOf('# Controllo strutturale indipendente'), py.indexOf('os.makedirs("uscita"'));
  // Synthetic PE fixtures: verifier checks format, never launches any binary.
  run('python3', ['-c', `import sys,os,struct,tempfile,types,pathlib
check=sys.stdin.read()
with tempfile.TemporaryDirectory() as d:
 p=pathlib.Path(d)/'app.exe'
 real=os
 fake=types.SimpleNamespace(name='nt',path=types.SimpleNamespace(join=lambda *a:str(p),getsize=real.path.getsize))
 data=bytearray(512);data[:2]=b'MZ';struct.pack_into('<I',data,60,64);data[64:68]=b'PE\\0\\0';struct.pack_into('<HHIIIHHH',data,68,0x8664,1,0,0,0,240,2,0x20b)
 for onefile in (True,False):
  p.write_bytes(data);exec(check,{'os':fake,'sys':sys,'c':{'unFile':onefile},'nome':'app'})
 for kind in ('empty','dll','offset'):
  bad=bytearray(data)
  if kind=='empty':bad=bytearray()
  if kind=='dll':struct.pack_into('<H',bad,86,0x2002)
  if kind=='offset':struct.pack_into('<I',bad,60,9999)
  p.write_bytes(bad)
  try:exec(check,{'os':fake,'sys':sys,'c':{},'nome':'app'})
  except SystemExit:pass
  else:raise AssertionError(kind)
`], pe);
  console.log('OK: syntax, versions, PWA ID/cancel/errors/double-click/fallback, log diagnosis, Java YAML/Bash, generated Python and PE fixtures.');
})().catch(e => { console.error(e); process.exitCode = 1; });
