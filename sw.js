/* Service worker di Pubblica — by Lollo ®2026
   Compiti:
   1. tenere sul telefono i file dell'app, così si apre anche senza rete;
   2. accorgersi delle nuove versioni (cambia versione.js) e aspettare il pulsante «Aggiorna».
   Le richieste a GitHub (api.github.com) NON passano mai dalla cache: vanno sempre in rete. */
importScripts('versione.js'); // definisce self.VERSIONE

const SCOPE = self.registration.scope;
const START = new URL('index.html', SCOPE).href;
const SHARE = new URL('condividi', SCOPE).href;
const PREFISSO_CACHE = 'pubblica:' + SCOPE + ':';
const CACHE = PREFISSO_CACHE + self.VERSIONE;
const FILE = [
  'index.html',
  'manifest.webmanifest',
  'versione.js',
  'i18n.js',
  'icone/icona-pubblica-v2-192.png',
  'icone/icona-pubblica-v2-512.png',
  'icone/icona-pubblica-v2-maskable-512.png',
  'icone/logo-lollo.png'
];

/* Installazione: scarica tutti i file della nuova versione, saltando la cache del browser.
   La nuova versione resta «in attesa» finché non premi «Aggiorna» (vedi il messaggio «attiva»). */
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' })))));
});

/* Attivazione: cancella le cache delle versioni precedenti e prende il controllo delle pagine aperte. */
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nome of await caches.keys()) {
      if (nome.startsWith(PREFISSO_CACHE) && nome !== CACHE) await caches.delete(nome);
    }
    await self.clients.claim();
  })());
});

/* Messaggi dalla pagina: «versione» chiede il numero, «attiva» applica l'aggiornamento. */
self.addEventListener('message', (e) => {
  const tipo = e.data && e.data.tipo;
  if (tipo === 'versione' && e.ports[0]) e.ports[0].postMessage(self.VERSIONE);
  if (tipo === 'attiva') self.skipWaiting();
});

/* «Condividi» da un'altra app (Android): il file arriva qui, si mette da parte
   e si apre Pubblica, che chiede cosa farne. La cache non inizia con «pubblica-»: gli aggiornamenti non la cancellano. */
const CONDIVISI = 'condivisi-pubblica';
async function riceviCondivisi(req) {
  let n = 0;
  try {
    const dati = await req.formData();
    const file = dati.getAll('file').filter((f) => f && typeof f !== 'string').slice(0, 50);
    const c = await caches.open(CONDIVISI);
    for (const k of await c.keys()) await c.delete(k);
    for (const f of file) {
      await c.put(new Request('condiviso/' + n), new Response(f, { headers: {
        'content-type': f.type || 'application/octet-stream', 'x-nome': encodeURIComponent(f.name || 'file') } }));
      n++;
    }
  } catch (err) { /* si apre comunque l'app */ }
  return Response.redirect(new URL('./?condiviso=' + n, self.registration.scope).href, 303);
}

/* Tocco sulla notifica «APK/EXE pronto»: riporta in primo piano Pubblica (o la apre). */
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const aperte = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of aperte) if (c.url.startsWith(SCOPE) && 'focus' in c) return c.focus();
    return self.clients.openWindow(START);
  })());
});

/* Richieste: solo i file dell'app (stesso sito, GET) vengono serviti dalla cache. */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === 'POST' && url.href === SHARE) {
    e.respondWith(riceviCondivisi(req)); return;
  }
  if (req.method !== 'GET' || !url.href.startsWith(SCOPE) || req.cache === 'no-store') return; // Il collaudo live non deve usare la cache della PWA.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const chiave = req.mode === 'navigate' && url.pathname === new URL(SCOPE).pathname ? START : req;
    const inCache = await cache.match(chiave, { ignoreSearch: true });
    if (inCache) return inCache;
    try { return await fetch(req); }
    catch (e) {
      const offline = req.mode === 'navigate' && await cache.match(START);
      if (offline) return offline;
      throw e;
    }
  })());
});
