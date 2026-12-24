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
assert.match(versione, /^\d+\.\d+\.\d+$/);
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
const siteMenu = html.match(/<section id="v-g-utility"[\s\S]*?<\/section>/)?.[0] || '';
assert.equal((siteMenu.match(/id="voce-installa-repo"/g) || []).length, 1);
assert.doesNotMatch(siteMenu, /id="voce-pwa"|Rendi il sito installabile/);
assert.match(siteMenu, /data-vai="diagnosi"/);
for (const destination of ['link', 'crea', 'svuota', 'installa', 'elimina']) assert.match(siteMenu, new RegExp('data-vai="' + destination + '"'));
assert.doesNotMatch(html, /id="v-g-sito"|id="v-g-repo"|data-vai="g-sito"|data-vai="g-repo"/);
assert.match(html, /const VISTE = \[[^\]]*'g-utility'[^\]]*'log'/);
assert.match(html, /const PADRE = \{[^}]*diagnosi: 'g-utility'[^}]*elimina: 'g-utility'/);
assert.match(html, /id="btn-installa"[^>]*>📲 Installa Pubblica<\/button>/);
assert.doesNotMatch(html, /id="online-controlla"|id="online-apri"/);
assert.doesNotMatch(html.match(/<section id="v-link"[\s\S]*?<\/section>/)?.[0] || '', /Apri il sito e scarica lo ZIP/);
assert.doesNotMatch(part('async function pannelloApri(', '/* ----------'), /riga\.append\(bottoneApri\('🗺️ Apri il sito'/);
async function provaDiagnosi() {
  const calls = [];
  const rapporto = { repo: 'lollo/prova' };
  const check = { CFG: { attivo: rapporto.repo }, DIAG: { occupato: false }, S: { occupato: false },
    azzeraCollaudo: () => { calls.push('azzera'); },
    controllaRepository: async () => { calls.push('repository'); return rapporto; },
    collaudaOnline: async x => { assert.equal(x, rapporto); calls.push('online'); },
    $: () => ({ addEventListener() {} }) };
  vm.runInNewContext(part('async function controllaTutto()', "$('#diag-ripara').addEventListener"), check);
  await check.controllaTutto();
  assert.deepEqual(calls, ['azzera', 'repository', 'online']);
  calls.length = 0;
  check.controllaRepository = async () => undefined;
  await check.controllaTutto();
  assert.deepEqual(calls, ['azzera']);
}
function provaAnteprima() {
  const wf = '.github/workflows/', java = wf + 'build-java-apk.yml';
  const stato = { src: { completo: true, files: new Map([['index.html', { sha: 'nuovo' }], ['app.js', { sha: 'nuovo-js' }]]) },
    ctx: { tree: ['index.html', 'vecchio.js', '.nojekyll', wf + 'build-apk.yml', 'firma/chiave.jks'].map(path => ({ path, sha: 'vecchio', type: 'blob' })) } };
  const sim = { S: stato, WF: wf, WF_JAVA: java, listaProtetti: () => ['.nojekyll'], TextDecoder };
  vm.runInNewContext(part('function calcola(includiWf)', '/* Impedisce di pubblicare'), sim);
  const completo = sim.calcola(false);
  assert.deepEqual([...completo.aggiunti], ['app.js']);
  assert.deepEqual([...completo.modificati], ['index.html']);
  assert.deepEqual([...completo.eliminati], ['vecchio.js']);
  assert.deepEqual([...completo.conservati], ['.nojekyll']);
  stato.src.completo = false;
  assert.equal(sim.calcola(false).eliminati.length, 0);
  stato.src.java = 'app'; stato.src.completo = true; stato.src.files.set(java, { sha: 'workflow-java' });
  const pacchettoJava = sim.calcola(false);
  assert.ok(pacchettoJava.aggiunti.includes(java));
  assert.equal(pacchettoJava.eliminati.length, 0);
  vm.runInNewContext(part('const ESEMPI_ENV', '/* Preflight sul contenuto'), sim);
  assert.throws(() => sim.verificaVoce('../index.html'));
  assert.throws(() => sim.verificaVoce('app/.env'));
  assert.throws(() => sim.verificaVoce('app/credentials.json'));
  assert.doesNotThrow(() => sim.verificaVoce('app/.env.example'));
}
async function provaDestinazione() {
  const repo = 'lollo/pubblica';
  const c = { aggiunti: ['index.html'], modificati: [], eliminati: [] };
  const ctx = { repo, ramo: 'main', id: 17 };
  const zip = { tipoOrigine: 'zip', nomeOrigine: 'Pubblica-v3.21.9-destinazione.zip' };
  const campi = new Map(), messaggi = [], richieste = [];
  const sim = {
    CFG: { attivo: repo }, S: { src: zip, ctx, calc: c, perRepo: repo }, TOKEN: 'mock', AbortController,
    $: id => { if (!campi.has(id)) campi.set(id, { value: '' }); return campi.get(id); },
    pulisci() {}, msg: (_id, _tipo, msg) => messaggi.push(msg), occupato: si => { sim.S.occupato = si; },
    gh: async (url, opts) => { richieste.push([url, opts.metodo || 'GET']); return { dati: { id: 18, full_name: repo, default_branch: 'main' } }; },
    inviaBlob: () => assert.fail('Nessuna scrittura deve partire con una destinazione cambiata')
  };
  vm.runInNewContext(part('function destinazioneSorgente(', 'async function sorgenteDa('), sim);
  vm.runInNewContext(part('function verificaIdentitaRepo(', 'const verNum'), sim);
  vm.runInNewContext(part('function aggiornaPulsantePubblica()', 'function mostra()'), sim);
  const inizio = html.indexOf('async function pubblica(automatica');
  vm.runInNewContext(html.slice(inizio, html.indexOf('\n}\n', inizio) + 2), sim);
  assert.equal(sim.destinazioneSorgente(zip, repo), 'compatibile');
  assert.equal(sim.destinazioneSorgente({ tipoOrigine: 'cartella', nomeOrigine: 'Pubblica' }, repo), 'compatibile');
  assert.equal(sim.destinazioneSorgente({ tipoOrigine: 'cartella', nomeOrigine: 'Spesa' }, repo), 'nome-diverso');
  assert.equal(sim.destinazioneSorgente({ ...zip, cartellaProgetto: 'Spesa' }, repo), 'nome-diverso');
  assert.equal(sim.destinazioneSorgente({ tipoOrigine: 'zip', nomeOrigine: 'backup.zip' }, repo), 'libero');
  assert.equal(sim.destinazioneSorgente({ ...zip, repoDichiarato: 'altra-persona/pubblica' }, repo), 'dichiarato-diverso');
  assert.equal(sim.destinazioneAttivaValida(repo, 'lollo/spesa', repo), false);
  assert.equal(sim.destinazioneAttivaValida(repo, repo, repo), true);
  assert.doesNotMatch(html, /id="in-destinazione"|id="box-destinazione"/);
  assert.match(html, /Il nome dello ZIP o della cartella è diverso dal repository\. Puoi pubblicare comunque\./);
  assert.equal(sim.invioRapidoConsentito({ tipoOrigine: 'file' }, 'file'), true);
  assert.equal(sim.invioRapidoConsentito({ tipoOrigine: 'file' }, 'dichiarato-diverso'), false);
  assert.equal(sim.invioRapidoConsentito({ tipoOrigine: 'cartella' }, 'compatibile'), false);
  assert.doesNotThrow(() => sim.verificaIdentitaRepo(repo, { ...ctx, full_name: 'Lollo/Pubblica', default_branch: 'main' }, ctx));
  assert.throws(() => sim.verificaIdentitaRepo(repo, { ...ctx, full_name: repo, default_branch: 'dev' }, ctx));
  await sim.pubblica(true); // ZIP compatibile: neppure con invio rapido parte una richiesta.
  assert.equal(richieste.length, 0);
  sim.S.src = { ...zip, nomeOrigine: 'spesa.zip' };
  sim.aggiornaPulsantePubblica();
  assert.equal(sim.$('#btn-pubblica').disabled, false);
  sim.CFG.attivo = 'lollo/spesa';
  sim.aggiornaPulsantePubblica();
  assert.equal(sim.$('#btn-pubblica').disabled, true);
  await sim.pubblica();
  assert.equal(richieste.length, 0);
  assert.match(messaggi.at(-1), /non confermata/);
  sim.CFG.attivo = repo;
  sim.aggiornaPulsantePubblica();
  assert.equal(sim.$('#btn-pubblica').disabled, false);
  await sim.pubblica(); // ID del repository cambiato: resta una sola lettura, nessuna scrittura.
  assert.deepEqual(richieste, [['/repos/lollo/pubblica', 'GET']]);
  assert.match(messaggi.at(-1), /non conferma la destinazione/);
  richieste.length = 0;
  sim.S.src = { ...zip, repoDichiarato: 'altra-persona/pubblica' };
  sim.aggiornaPulsantePubblica();
  assert.equal(sim.$('#btn-pubblica').disabled, false);
  await sim.pubblica();
  assert.deepEqual(richieste, [['/repos/lollo/pubblica', 'GET']]);

  const enc = new TextEncoder();
  const contenuto = [{ path: 'index.html', dati: enc.encode('<title>Pubblica</title>') },
    { path: 'versione.json', dati: enc.encode('{"repository":"lollo/pubblica"}') }];
  const acquisizione = { window: { crypto: {} }, crypto: { subtle: {} }, CFG: sim.CFG, S: {}, $: sim.$,
    leggiZip: async () => contenuto, leggiLoose: async () => contenuto, radice: voci => ({ voci }),
    normRepo: s => s, testoUtf8: s => new TextDecoder().decode(s), shaBlob: async () => 'sha', MARCATORE_JAVA: '__java__' };
  vm.runInNewContext(part('async function sorgenteDa(', '/* ---------- stato del repository'), acquisizione);
  const daZip = await acquisizione.sorgenteDa([{ name: 'pubblica-v3.21.9.zip' }]);
  const daDir = await acquisizione.sorgenteDa([{ name: 'risorsa.zip', webkitRelativePath: 'pubblica/risorsa.zip' }]);
  assert.equal(daZip.tipoOrigine, 'zip'); assert.equal(daZip.repoDichiarato, repo);
  assert.equal(daDir.tipoOrigine, 'cartella'); assert.equal(daDir.nomeOrigine, 'pubblica');
}
assert.doesNotMatch(siteMenu, /installa-repo-link|Apri il sito per installarlo/);
assert.match(siteMenu, /L’uso offline dipende dall’app/);
assert.match(siteMenu, /ZIP e link/);
assert.match(html, /pannelloApri\(repo, '', undefined, false\)/);
{
  const elenco = html.match(/const VISTE = \[([^\]]+)\]/)[1];
  const viste = new Set([...elenco.matchAll(/'([^']+)'/g)].map(m => m[1]));
  for (const [, destinazione] of html.matchAll(/data-vai="([a-z-]+)"/g)) assert.ok(viste.has(destinazione), destinazione);
  for (const vista of viste) assert.equal((html.match(new RegExp(`id="v-${vista}"`, 'g')) || []).length, 1, vista);
}
assert.ok(html.includes("const VERSIONE = self.VERSIONE || '" + versione + "'"));
assert.ok(fs.readFileSync(path.join(base, 'versione.js'), 'utf8').includes("self.VERSIONE = '" + versione + "'"));
async function provaJavaCorrente() {
  const repo = 'lollo/android', sha = 'a'.repeat(40), runId = 42;
  const handlers = {}, fields = new Map(), calls = [], navigazioni = [];
  const node = id => {
    if (!fields.has(id)) fields.set(id, { value: id === 'java-modulo' ? 'app' : '', disabled: false,
      style: {}, files: [], addEventListener: (event, fn) => { handlers[id + ':' + event] = fn; },
      replaceChildren() { this.children = []; this.textContent = ''; },
      append(child) { (this.children ||= []).push(child); } });
    return fields.get(id);
  };
  class ZipMock {
    constructor() { this.files = {}; }
    file(p, bytes) {
      if (bytes) this.files[p] = { dir: false, async: async () => bytes };
      return this.files[p];
    }
  }
  const files = [
    ['settings.gradle', 'include(":app")'],
    ['app/build.gradle', 'plugins { id "com.android.application" }'],
    ['app/src/main/AndroidManifest.xml', '<manifest/>']
  ];
  const sim = { WF_JAVA: '.github/workflows/build-java-apk.yml', WRAPPER_JAVA: [], JSZip: ZipMock,
    window: { location: { assign: url => navigazioni.push(url) } },
    document: { getElementById: node, createElement: tag => ({ tagName: tag }) },
    repoScelto: () => repo, rifRamo: x => x, segreto: () => false, verificaVoce: () => {},
    verificaIdentitaRepo: (r, info) => { assert.equal(info.full_name, r); },
    daBase64: x => Buffer.from(x, 'base64'),
    gh: async url => {
      calls.push(url);
      if (url === '/repos/' + repo) return { dati: { id: 1, full_name: repo, default_branch: 'main' } };
      if (url.includes('/git/ref/heads/')) return { dati: { object: { sha } } };
      if (url.includes('/actions/runs?')) return { dati: { workflow_runs: [
        { id: 41, path: '.github/workflows/build-java-apk.yml', head_sha: 'b'.repeat(40), head_branch: 'main', status: 'completed', conclusion: 'success', created_at: '2026-01-02' },
        { id: runId, path: '.github/workflows/build-java-apk.yml', head_sha: sha, head_branch: 'main', status: 'completed', conclusion: 'success', created_at: '2026-01-01' }
      ] } };
      if (url.endsWith('/actions/runs/' + runId + '/artifacts?per_page=100')) return { dati: { artifacts: [
        { id: 7, name: 'java-android-debug-apk', expired: false, workflow_run: { id: runId } }
      ] } };
      if (url.includes('/git/blobs/')) return { dati: { encoding: 'base64', content: files.find((_, i) => url.endsWith('/' + (i + 1)))?.[1] && Buffer.from(files[+url.slice(-1) - 1][1]).toString('base64') } };
      throw Error(url);
    },
    leggiRamo: async () => ({ tree: files.map(([path], i) => ({ path, sha: String(i + 1), type: 'blob', size: 50, mode: '100644' })) })
  };
  vm.runInNewContext(part('function scegliRunJava(', '\n</script>'), sim);
  await handlers['java-carica-repo:click']();
  assert.match(node('java-esito').textContent, /Progetto caricato: lollo\/android\.zip/);
  assert.equal(node('java-pubblica').disabled, false);
  await handlers['java-trova-apk:click']();
  assert.match(node('java-apk-esito').textContent, /Avvio il download/);
  assert.equal(node('java-apk-esito').children[0].href, 'https://github.com/lollo/android/actions/runs/42/artifacts/7');
  assert.deepEqual(navigazioni, ['https://github.com/lollo/android/actions/runs/42/artifacts/7']);
  assert.equal(calls.filter(x => x.includes('/git/blobs/')).length, files.length);
  assert.equal(sim.scegliRunJava([
    { id: 55, path: sim.WF_JAVA, head_sha: sha, head_branch: 'main', created_at: '2026-01-03', conclusion: 'failure' },
    { id: 54, path: sim.WF_JAVA, head_sha: sha, head_branch: 'main', created_at: '2026-01-02', conclusion: 'success' }
  ], sha, 'main').id, 55);
  assert.equal(sim.scegliArtifactJava([{ id: 7, name: 'java-android-debug-apk', workflow_run: { id: 41 } }], 42), null);
}
{
  const options = [];
  const menu = { replaceChildren: (...items) => options.push(...items) };
  const cfg = { repo: [
    { id: 'lollo/pubblica', nome: 'Il mio programma' },
    { id: 'lollo/mappa-exe', nome: '' },
    { id: 'altro/pubblica', nome: '' }
  ] };
  const code = part('  const visibili = CFG.escludiExe ?', '  sel.value = CFG.attivo;');
  vm.runInNewContext(code, { CFG: cfg, sel: menu, Option: class { constructor(text, value) { this.text = text; this.value = value; } } });
  assert.deepEqual(options.map(x => x.text), ['lollo/pubblica', 'mappa-exe', 'altro/pubblica']);
  assert.deepEqual(options.map(x => x.value), cfg.repo.map(x => x.id));
  options.length = 0;
  cfg.escludiExe = true;
  vm.runInNewContext(code, { CFG: cfg, sel: menu, Option: class { constructor(text, value) { this.text = text; this.value = value; } } });
  assert.deepEqual(options.map(x => x.value), ['lollo/pubblica', 'altro/pubblica']);
  const clean = { CFG_DEF: { repo: [], utente: 'lollo', nota: 'nota', protetti: '', ricordaToken: true },
    PROPRIETARIO: 'lollo', normRepo: s => s };
  vm.runInNewContext(part('function pulisciCfg(c)', 'let CFG ='), clean);
  const updated = clean.pulisciCfg({ ...cfg, attivo: 'lollo/mappa-exe', escludiExe: true });
  assert.equal(updated.attivo, 'lollo/pubblica');
  assert.equal(updated.escludiExe, true);
  assert.equal(updated.repo.length, 3);
  const onlyExe = clean.pulisciCfg({ repo: [{ id: 'lollo/mappa-exe' }], attivo: 'lollo/mappa-exe', escludiExe: true });
  assert.equal(onlyExe.escludiExe, false);
  assert.equal(onlyExe.attivo, 'lollo/mappa-exe');
}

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

async function provaPagine() {
  const richieste = [];
  const base = { TOKEN: 'mock', URL, sitoHttps: x => new URL(x).protocol === 'https:', cartellaPages: () => 'docs',
    leggiFileRepo: async () => null,
    gh: async url => {
      richieste.push(url);
      if (url.endsWith('/pages')) return { dati: { html_url: 'https://lollo.github.io/prova/', source: { branch: 'pubblicato' } } };
      if (url.endsWith('?ref=pubblicato')) return { dati: [{ type: 'file', name: 'index.htm' }] };
      throw new Error('richiesta imprevista: ' + url);
    } };
  vm.runInNewContext(part('const SITI = new Map()', 'function applicaSito('), base);
  const repo = 'lollo/prova';
  const primo = base.infoSito(repo), secondo = base.infoSito(repo);
  assert.equal(primo, secondo);
  assert.equal((await primo).url, 'https://lollo.github.io/prova/index.htm');
  assert.equal((await base.infoSito(repo)).stato, 'attivo');
  assert.equal(richieste.length, 2);
  base.invalidaSito(repo);
  await base.infoSito(repo);
  assert.equal(richieste.length, 4);
  base.gh = async () => { throw new Error('offline'); };
  assert.equal((await base.infoSito(repo, true)).stato, 'errore');
}

async function provaCachePwa() {
  const sw = fs.readFileSync(path.join(base, 'sw.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(base, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.id, './'); assert.equal(manifest.start_url, './index.html'); assert.equal(manifest.scope, './');
  for (const icona of manifest.icons) assert.ok(fs.existsSync(path.join(base, icona.src)), icona.src);
  const scope = 'https://esempio.invalid/pubblica/', start = scope + 'index.html';
  const handlers = {}, rimossi = [], file = [];
  const cache = { addAll: async items => { file.push(...items.map(x => x.url)); }, match: async req => (req.url || req) === start ? 'copia offline' : undefined };
  vm.runInNewContext(sw, { URL, Request: class { constructor(url) { this.url = url; } }, importScripts() {},
    self: { VERSIONE: versione, registration: { scope }, clients: { claim() {} }, addEventListener: (k, cb) => { handlers[k] = cb; } },
    caches: { open: async () => cache, keys: async () => ['pubblica:' + scope + ':vecchia', 'pubblica:https://esempio.invalid/altra/:vecchia', 'condivisi-pubblica'], delete: async k => { rimossi.push(k); } },
    fetch: async req => { if (req.url.endsWith('/disponibile')) return 'online'; throw new Error('offline'); } });
  let esito;
  for (const name of ['install', 'activate']) { handlers[name]({ waitUntil: p => { esito = p; } }); await esito; }
  assert.ok(file.includes('index.html')); assert.ok(!file.includes('./'));
  for (const f of file) assert.ok(fs.existsSync(path.join(base, f)), f);
  assert.deepEqual(rimossi, ['pubblica:' + scope + ':vecchia']);
  function navigate(url, tipo = 'default', method = 'GET') {
    let response;
    handlers.fetch({ request: { url, mode: 'navigate', method, cache: tipo }, respondWith: p => { response = p; } });
    return response;
  }
  assert.equal(await navigate(scope), 'copia offline');
  assert.equal(await navigate(start), 'copia offline');
  assert.equal(await navigate(scope + 'mancante'), 'copia offline');
  assert.equal(await navigate(scope + 'disponibile'), 'online');
  assert.equal(navigate(start, 'no-store'), undefined);
  assert.equal(navigate('https://api.github.com/repos/lollo/prova'), undefined);
  assert.equal(navigate('https://esempio.invalid/altra/condividi', 'default', 'POST'), undefined);
}

async function provaHttp() {
  const { createServer } = require('node:http');
  const { once } = require('node:events');
  const manifest = JSON.parse(fs.readFileSync(path.join(base, 'manifest.webmanifest'), 'utf8'));
  const URLs = ['index.html', 'sw.js', 'versione.js', 'versione.json', 'i18n.js', 'manifest.webmanifest', 'docs/collaudo-online.cjs', ...manifest.icons.map(i => i.src)];
  const server = createServer((req, res) => {
    const file = req.url === '/pubblica/' ? 'index.html' : URLs.find(s => req.url === '/pubblica/' + s);
    if (!file) return res.writeHead(404).end();
    fs.createReadStream(path.join(base, file)).on('error', () => res.destroy()).pipe(res);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const indirizzo = `http://127.0.0.1:${server.address().port}/pubblica/`;
    for (const file of ['', ...URLs]) {
      const r = await fetch(indirizzo + file);
      assert.equal(r.status, 200, file);
      assert.ok((await r.arrayBuffer()).byteLength, file);
    }
  } finally { server.close(); }
}

async function provaElimina() {
  const repo = 'lollo/prova';
  const sandbox = { URL };
  vm.runInNewContext(part('function verificaIdentitaRepo(', 'const verNum =') + part('async function eliminaConConferma(', 'async function eliminaRepo()'), sandbox);
  assert.match(html, /id="elimina-atteso">ELIMINA<\/code>/);
  for (const scenario of ['ok', 'wrong-word', 'cancel', 'wrong-name', 'no-admin', 'no-scope', 'changed', 'bad-response', 'network']) {
    let reads = 0, deletes = 0, confirmations = 0;
    const api = async (p, o) => {
      assert.equal(p, '/repos/' + repo);
      if (o?.metodo === 'DELETE') {
        deletes++; assert.equal(o.ripeti, false);
        if (scenario === 'network') throw new Error('network');
        return { r: { status: scenario === 'bad-response' ? 200 : 204 } };
      }
      reads++;
      return { dati: { id: scenario === 'changed' && reads === 2 ? 99 : 12, full_name: scenario === 'wrong-name' ? 'lollo/altro' : repo, default_branch: 'main', permissions: { admin: scenario !== 'no-admin' } }, r: { headers: { get: () => scenario === 'no-scope' ? 'repo, workflow' : 'repo, delete_repo' } } };
    };
    const run = () => sandbox.eliminaConConferma(repo, scenario === 'wrong-word' ? 'ELIMINA ' + repo : 'ELIMINA', s => { confirmations++; assert.match(s, /lollo\/prova/); return scenario !== 'cancel'; }, api);
    if (scenario === 'ok') { assert.equal(await run(), true); assert.equal(reads, 2); }
    else if (scenario === 'cancel') assert.equal(await run(), false);
    else await assert.rejects(run());
    assert.equal(deletes, ['ok', 'bad-response', 'network'].includes(scenario) ? 1 : 0, scenario);
    assert.equal(confirmations, ['ok', 'cancel', 'changed', 'bad-response', 'network'].includes(scenario) ? 1 : 0, scenario);
  }
  const fake = { URL, API: 'https://api.github.com' };
  vm.runInNewContext(part('async function gh(percorso,', '/* ---------- controlli di sicurezza'), fake);
  await assert.rejects(() => fake.gh('https://example.com/'), /Indirizzo API/);
  console.log('OK: eliminazione con ELIMINA, identità, permessi, annullamento, nessun retry e blocco URL esterno.');
}

async function provaSvuota() {
  const empty = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';
  const blob = 'e69de29bb2d1d6434b8b29ae775ad8c2e48c5391';
  const old = 'a'.repeat(40), initial = 'b'.repeat(40), next = 'c'.repeat(40), markerTree = 'd'.repeat(40);
  const repo = 'lollo/prova', ctx = { repo, id: 12, ramo: 'main', head: old, treeSha: initial, tree: [{path:'icone/a.png', type:'blob'}] };
  const sandbox = { rifRamo: s => s, gh: null };
  vm.createContext(sandbox);
  vm.runInContext(part('const ALBERO_VUOTO =', '/* Carica i contenuti'), sandbox);
  vm.runInContext(part('function verificaIdentitaRepo(', 'const verNum'), sandbox);
  vm.runInContext(part('async function svuotaConCommit(', 'async function svuotaRepo()'), sandbox);
  vm.runInContext(part('async function scriviCommit(', '/* GitHub Pages del repository'), sandbox);
  for (const scenario of ['empty', 'fallback', 'cancel', 'denied', 'changed', 'bad-tree', 'verify']) {
    let head = old, finalTree = initial, patched = 0, tries = 0, confirmed = 0;
    const marker = [{path:'.gitkeep',type:'blob',sha:blob}];
    const calls = [];
    const api = async (p, o = {}) => {
      assert.ok(p.startsWith('/repos/' + repo)); calls.push([p, o]);
      if (p.endsWith('/git/trees')) {
        tries++; assert.equal(o.metodo, 'POST'); assert.equal('base_tree' in o.corpo, false);
        if (tries === 1) {
          assert.equal(o.corpo.tree.length, 0);
          if (['fallback','cancel','denied'].includes(scenario)) throw Object.assign(new Error('Not Found'), { status: scenario === 'denied' ? 403 : 404, dati:{message:'Not Found'} });
          finalTree = scenario === 'bad-tree' ? initial : empty; return { dati:{sha:finalTree,tree:[]} };
        }
        assert.equal(o.corpo.tree[0].path, '.gitkeep'); assert.equal(o.corpo.tree[0].content,'');
        finalTree = markerTree; return {dati:{sha:markerTree,tree:marker}};
      }
      if (p.endsWith('/git/commits')) { assert.equal(o.corpo.parents[0], old); assert.equal(o.corpo.tree, finalTree); return {dati:{sha:next}}; }
      if (p.endsWith('/git/refs/heads/main')) { assert.equal(o.corpo.force,false); assert.equal(o.corpo.sha,next); patched++; head=next; return {dati:{}}; }
      if (p.endsWith('/git/ref/heads/main')) return {dati:{object:{sha:scenario==='changed' || (scenario==='verify' && patched) ? 'f'.repeat(40) : head}}};
      if (p.includes('/git/commits/')) return {dati:{tree:{sha:finalTree}}};
      if (p.includes('/git/trees/')) { assert.equal(finalTree,markerTree); return {dati:{tree:marker}}; }
      assert.equal(p, '/repos/'+repo); return {dati:{id:12,full_name:repo,default_branch:'main',permissions:{push:true}}};
    };
    const run = () => sandbox.svuotaConCommit(repo,ctx,()=>{confirmed++;return scenario!=='cancel';},api);
    if (['denied','changed','bad-tree','verify'].includes(scenario)) {
      await assert.rejects(run()); assert.equal(patched,scenario==='verify'?1:0);
    } else if (scenario==='cancel') { assert.equal(await run(),null); assert.equal(patched,0); assert.equal(tries,1); }
    else { const result=await run(); assert.equal(result.sha,next); assert.equal(result.segnaposto,scenario==='fallback'); assert.equal(patched,1); }
    assert.equal(confirmed,['fallback','cancel'].includes(scenario)?1:0);
  }
  // Ripubblicazione su un ramo davvero vuoto: nessun base_tree inesistente.
  await sandbox.scriviCommit(repo,{...ctx,treeSha:empty},[{path:'index.html',sha:blob}], 'Ripubblica', {api: async (p,o)=> {
    if(p.endsWith('/git/trees')) {assert.equal('base_tree' in o.corpo,false); return {dati:{sha:markerTree}};}
    if(p.endsWith('/git/commits')) return {dati:{sha:next}};
    assert.equal(o.corpo.force,false); return {dati:{}};
  }});
  console.log('OK: svuotamento atomico, fallback .gitkeep, annullamento, errore, ramo cambiato, verifica e ripubblicazione.');
}

(async () => {
  await provaElimina();
  await provaSvuota();
  provaAnteprima();
  await provaDestinazione();
  await provaJavaCorrente();
  await provaDiagnosi();
  await provaPagine();
  await provaCachePwa();
  await provaHttp();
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
  console.log('OK: HTML/JS, navigazione/lingua/filtro, destinazione ZIP/cartella, anteprima ZIP/patch/Java, Pages/diagnosi, PWA/HTTP locale, log, workflow Java, Python e file PE di prova.');
})().catch(e => { console.error(e); process.exitCode = 1; });
