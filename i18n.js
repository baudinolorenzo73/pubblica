/* Pubblica: traduzione locale, senza servizi esterni e senza modificare i progetti dell'utente. */
(() => {
  'use strict';
  const KEY = 'pubblica.ui.lang';
  const EN = {
    'Impostazioni': 'Settings',
    "Lingua dell'interfaccia": 'Interface language',
    "Versione": 'Version',
    "Versione e aggiornamenti dell'app": 'App version and updates',
    'Installa': 'Install',
    '📲 Installa': '📲 Install',
    '📲 Installa Pubblica': '📲 Install Pubblica',
    'Aggiorna': 'Update',
    '⬆ Aggiorna': '⬆ Update',
    'Controlla aggiornamenti': 'Check for updates',
    '↻ Controlla aggiornamenti': '↻ Check for updates',
    'Progetto attivo': 'Active project',
    'Escludi repository -exe dal menu': 'Hide -exe repositories from the menu',
    'Progetto:': 'Project:',
    '(nessuno)': '(none)',
    'Pubblica su GitHub': 'Publish to GitHub',
    'Scegli i file, controlla l’anteprima e pubblica': 'Choose files, check the preview and publish',
    'Compila': 'Build',
    'APK Android · EXE Windows': 'Android APK · Windows EXE',
    'Sito e PWA · Repository · Termux': 'Site & PWA · Repositories · Termux',
    'Utility': 'Utilities',
    '← Utility': '← Utilities',
    'Sito e PWA': 'Site & PWA',
    'Sito': 'Site',
    'Repository': 'Repositories',
    'Scegli il tipo di app. La compilazione avviene su GitHub.': 'Choose an app type. GitHub runs the build.',
    'APK da Python o HTML': 'APK from Python or HTML',
    'Script .py, progetto ZIP o app HTML → app Android': 'Python script, ZIP project or HTML app → Android app',
    'APK con Kivy': 'Kivy APK',
    'App Kivy già pronta (con buildozer.spec o main.py che usa kivy): Buildozer, senza console': 'Existing Kivy app (buildozer.spec or Kivy main.py): Buildozer, no console',
    'APK da Java Android': 'Android Java APK',
    'Progetto Android Studio ZIP (build.gradle + AndroidManifest.xml) → APK con Gradle su GitHub': 'Android Studio ZIP (build.gradle + AndroidManifest.xml) → Gradle APK on GitHub',
    'EXE per Windows': 'Windows EXE',
    'Script .py, app HTML o progetto ZIP → programma .exe, compilato su GitHub': 'Python script, HTML app or ZIP project → Windows EXE built on GitHub',
    'Quale scegliere?': 'Which one should I choose?',
    'Scegli il file del progetto: ti dico quale pulsante usare': 'Choose a project file to find the right build option',
    'Analizza log di compilazione': 'Analyze build log',
    'Incolla il log APK/EXE: cause probabili e passi da verificare, senza inviarlo online': 'Paste an APK/EXE log for local troubleshooting; nothing is uploaded',
    "La pagina online del progetto (GitHub Pages) e l'installazione come app.": 'Your project on GitHub Pages and how to install it as an app.',
    'Apri il sito (HTML)': 'Open site (HTML)',
    'Vedi il progetto online': 'View the project online',
    'Sito non attivo: tocca per attivarlo': 'Site inactive: select to enable it',
    'Installa sul dispositivo': 'Install on this device',
    'Installa il progetto attivo come app': 'Install the active project as an app',
    'Controllo il sito. Riprova tra un istante.': 'Checking the site. Try again in a moment.',
    'Controlla e ripara': 'Check and repair',
    'Verifica il sito e la PWA; mostra le correzioni prima di applicarle': 'Check the site and PWA; review proposed fixes before applying them',
    'Analizza pubblicazione, avvio, PWA e file mancanti': 'Check deployment, startup, PWA and missing files',
    'ZIP e link': 'ZIP and links',
    'Scarica i sorgenti o copia il link del progetto': 'Download source files or copy the project link',
    'Repository privato? Accedi a GitHub nel browser per scaricare lo ZIP.': 'Private repository? Sign in to GitHub in your browser to download the ZIP.',
    'ZIP non disponibile: verifica l’accesso al repository.': 'ZIP unavailable: check access to the repository.',
    'L’installazione richiede conferma. L’uso offline dipende dall’app.': 'Installation requires confirmation. Offline support depends on the app.',
    'Verifica i file, la PWA e il sito online. Nessuna modifica senza conferma.': 'Check files, PWA and live site. No changes without confirmation.',
    'Risultato online': 'Live site result',
    'Gestione dei repository su GitHub e copia in Termux.': 'Manage GitHub repositories and copy them to Termux.',
    'Apri repository': 'Open repository',
    'Vedi i file del progetto su GitHub': 'View the project files on GitHub',
    'Crea un repository': 'Create repository',
    'Nome e conferma, il resto è automatico': 'Choose a name and confirm; the rest is automatic',
    'Svuota un repository': 'Empty repository',
    'Cancella i file, tiene la cronologia': 'Delete files but keep history',
    'Installa in Termux': 'Install in Termux',
    'Un comando per scaricare i tuoi repository nel terminale': 'One command to download your repositories in Termux',
    'Elimina un repository': 'Delete repository',
    'Definitivo, serve conferma scritta': 'Permanent; requires typed confirmation',
    'Menu': 'Menu',
    '← Menu': '← Menu',
    '← Compila': '← Build',
    'Seleziona progetto ZIP': 'Choose project ZIP',
    'Modulo Android da compilare': 'Android module to build',
    'Prepara e apri anteprima': 'Prepare and preview',
    'Scarica ZIP preparato': 'Download prepared ZIP',
    'Scarica APK Java (ZIP)': 'Download Java APK (ZIP)',
    'Riprova il download APK': 'Retry APK download',
    'Apri dettagli compilazione': 'Open build details',
    'Carica file .py o .html': 'Upload .py or .html file',
    'Carica progetto ZIP': 'Upload project ZIP',
    'Usa progetto selezionato nel menu': 'Use project selected in menu',
    'Il programma': 'The program',
    'Opzioni': 'Options',
    'Nome del programma': 'Program name',
    'Titolo della finestra': 'Window title',
    'Larghezza': 'Width',
    'Altezza': 'Height',
    'Apri a schermo intero': 'Open full screen',
    'Tipo di programma': 'Program type',
    'Con console (testo: print e input)': 'Console (text: print and input)',
    'Solo finestra (tkinter, PyQt, pygame…)': 'Window only (tkinter, PyQt, pygame…)',
    'Un solo file .exe': 'Single .exe file',
    'Crea installer Windows': 'Create Windows installer',
    'Librerie da installare (pip, una per riga)': 'Libraries to install (pip, one per line)',
    'Icona (facoltativa: PNG o ICO)': 'Icon (optional: PNG or ICO)',
    'Scegli icona…': 'Choose icon…',
    'Automatica: iniziali del nome': 'Automatic: program initials',
    'Compila su GitHub': 'Build on GitHub',
    'Repository dedicato': 'Dedicated repository',
    'Se non esiste viene creato. Usane uno solo per questo programma.': 'If missing, a new repository is created. Use one per program.',
    'Se va creato, il repository sarà': 'If created, the repository will be',
    "Pubblico (download diretto dell'EXE)": 'Public (direct EXE download)',
    'Privato': 'Private',
    'Pubblica e compila EXE': 'Publish and build EXE',
    '🚀 Pubblica e compila EXE': '🚀 Publish and build EXE',
    'Ricompila senza modifiche': 'Rebuild without changes',
    'Ferma': 'Stop',
    'Trascina qui i file oppure usa i pulsanti': 'Drop files here or use the buttons',
    'Scegli ZIP o file…': 'Choose ZIP or files…',
    'Scegli una cartella…': 'Choose a folder…',
    'Da Google Drive: nel selettore di Android apri «Drive».': 'For Google Drive, choose Drive in the Android file picker.',
    'Più ZIP trovati: quale pubblicare?': 'Multiple ZIPs found: which one should be published?',
    'Anteprima': 'Preview',
    'Per confermare, scrivi proprietario/nome del repository:': 'To confirm, type the repository owner/name:',
    'Il progetto sembra compatibile. Controlla il repository qui sopra.': 'The project appears to match. Check the repository above.',
    'Il nome dello ZIP o della cartella non coincide con il repository.': 'The ZIP or folder name does not match the repository.',
    'Non riesco a riconoscere il progetto dai file.': 'I cannot identify the project from these files.',
    'Se la destinazione non è quella giusta, torna al menu e cambia progetto.': 'If the destination is wrong, go back to the menu and change the project.',
    'Destinazione non confermata: controlla il repository nell’anteprima.': 'Destination not confirmed: check the repository in the preview.',
    'Pubblica subito solo i file singoli, senza rimozioni né nota. ZIP e cartelle richiedono sempre la conferma.': 'Auto-publish individual files only, with no deletions or commit note. ZIPs and folders always require confirmation.',
    'Per caricare una cartella usa «Scegli una cartella…».': 'To upload a folder, use Choose a folder…',
    'File interessati': 'Affected files',
    'Nota per il commit': 'Commit note',
    'Pubblica ora': 'Publish now',
    'Annulla': 'Cancel',
    "Interrompi l'invio": 'Stop upload',
    'Per i repository privati il browser deve aver fatto l\'accesso a GitHub.': 'For private repositories, sign in to GitHub in your browser.',
    'Analizza log APK / EXE': 'Analyze APK / EXE log',
    'Analizza il log': 'Analyze log',
    'Svuota': 'Clear',
    'Controlla e ripara repository': 'Check and repair repository',
    '🩺 Controlla tutto': '🩺 Check everything',
    'Applica correzioni sicure': 'Apply safe fixes',
    '🛠️ Applica correzioni sicure': '🛠️ Apply safe fixes',
    'Collauda il sito online': 'Test site online',
    'Apri il sito': 'Open site',
    'Scarica workflow Playwright': 'Download Playwright workflow',
    'Cosa può correggere': 'What it can fix',
    'Seleziona tutti': 'Select all',
    'Nessuno': 'None',
    'Comando da incollare in Termux': 'Command to paste into Termux',
    'Copia il comando': 'Copy command',
    '📋 Copia il comando': '📋 Copy command',
    'Nome (lettere, numeri, trattini, punti)': 'Name (letters, digits, hyphens, periods)',
    'Descrizione (facoltativa)': 'Description (optional)',
    'Per confermare scrivi CREA': 'To confirm, type CREA',
    'Crea repository': 'Create repository',
    'Per confermare scrivi SVUOTA': 'To confirm, type SVUOTA',
    'Elimina tutti i file del ramo principale (anche sito, workflow e submodule). Repository e cronologia restano: recuperabile da GitHub.': 'Delete all files from the default branch, including the website and workflows. The repository and history remain recoverable on GitHub.',
    'Per confermare scrivi esattamente:': 'To confirm, type exactly:',
    'Non si può annullare.': 'This cannot be undone.',
    'Elimina per sempre': 'Delete permanently',
    'Manca il token GitHub: inseriscilo in ⚙ Impostazioni (in alto a sinistra) → Accesso. Serve una volta sola.': 'GitHub token missing: open ⚙ Settings (top left) → Access. You only need to do this once.',
    'Nessun repository: aggiungine uno in ⚙ Impostazioni (in alto a sinistra).': 'No repository selected: add one in ⚙ Settings (top left).',
    'Scegli prima un progetto attivo nel menu principale.': 'Choose an active project in the main menu first.',
    'Inserisci prima il token in Impostazioni → Accesso per verificare GitHub Pages.': 'Set your token in Settings → Access to check GitHub Pages.',
    'Sto controllando il sito: attendi un istante e ripremi Installa.': 'Checking the site: wait a moment, then press Install again.',
    'Il sito non dichiara una PWA: usa prima «Controlla e ripara».': 'The site is not configured as a PWA: use Check and repair first.',
    'Conferma l’installazione nella finestra del browser…': 'Confirm installation in the browser dialog…',
    'Installazione annullata. Riprova o usa «Apri il sito (HTML)» per installare dal menu del browser.': 'Installation cancelled. Retry or open the website and install from the browser menu.',
    'Il sito non è attivo: tocca per attivarlo (GitHub Pages, gratis)': 'Site inactive: tap to enable GitHub Pages',
    'Controlla installabilità e configurazione PWA': 'Check PWA installability and configuration',
    'Impostazioni dell’app': 'App settings',
    'Accesso a GitHub': 'GitHub access',
    'I tuoi repository': 'Your repositories',
    'Salva': 'Save',
    'Chiudi': 'Close',
    'Riprova': 'Retry',
    'Scarica ZIP': 'Download ZIP',
    '1 · Accesso a GitHub': '1 · GitHub access',
    '🔑 Non hai ancora il token? Chiedilo a GitHub': '🔑 No token yet? Request one on GitHub',
    'Pubblicare e leggere i repository': 'Publish and read repositories',
    'Compilare APK ed EXE': 'Build APKs and EXEs',
    'Eliminare repository': 'Delete repositories',
    'Scegli le funzioni che ti servono, poi apri GitHub.': 'Choose the features you need, then open GitHub.',
    'Usa un token con i soli permessi necessari. Non salvarlo se sullo stesso dominio ospiti app di cui non ti fidi.': 'Use a token with only the permissions you need. Do not save it if you host untrusted apps on the same domain.',
    '🔑 Chiedi il token a GitHub': '🔑 Request GitHub token',
    '✔ Controlla il mio token': '✔ Check my token',
    'Passo per passo (la prima volta)': 'Step by step (first time)',
    'Opzione più sicura: token «fine-grained» (limitato a certi repository)': 'More secure option: fine-grained token (limited to selected repositories)',
    'Apri il token fine-grained': 'Open fine-grained token page',
    'Account GitHub': 'GitHub account',
    'Token personale': 'Personal access token',
    'Ricorda il token su questo dispositivo (se tolto, vale solo finché la scheda resta aperta)': 'Remember token on this device (otherwise only until this tab closes)',
    'Salva e verifica': 'Save and verify',
    'Dimentica il token': 'Forget token',
    'Come creare il token': 'How to create a token',
    'I tuoi repository': 'Your repositories',
    'Regole': 'Rules',
    'Il token resta nel browser di questo dispositivo. La pagina parla solo con': 'Your token stays in this device’s browser. This page talks only to',
  };

  let lang = 'it';
  try { lang = localStorage.getItem(KEY) || ((navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'it'); }
  catch { lang = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'it'; }
  if (lang !== 'en') lang = 'it';
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const translate = original => {
    const trimmed = original.trim();
    if (!trimmed || !Object.hasOwn(EN, trimmed)) return original;
    return original.slice(0, original.indexOf(trimmed)) + EN[trimmed] + original.slice(original.indexOf(trimmed) + trimmed.length);
  };
  function textNode(node) {
    const parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|CODE|PRE|TEXTAREA)$/.test(parent.tagName) || parent.closest('[contenteditable="true"]')) return;
    const current = node.nodeValue;
    const previous = originals.get(node);
    const original = previous !== undefined && (current === previous || current === translate(previous)) ? previous : current;
    originals.set(node, original);
    const target = lang === 'en' ? translate(original) : original;
    if (current !== target) node.nodeValue = target;
  }
  const ATTRS = ['aria-label', 'title', 'placeholder'];
  function element(el) {
    if (el.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|CODE|PRE)$/.test(el.tagName) || el.closest('[contenteditable="true"]')) return;
    let originalAttrs = attributes.get(el);
    if (!originalAttrs) { originalAttrs = {}; attributes.set(el, originalAttrs); }
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const current = el.getAttribute(attr);
      const previous = originalAttrs[attr];
      const original = previous !== undefined && (current === previous || current === translate(previous)) ? previous : current;
      originalAttrs[attr] = original;
      const target = lang === 'en' ? translate(original) : original;
      if (current !== target) el.setAttribute(attr, target);
    }
    for (const child of el.childNodes) {
      if (child.nodeType === 3) textNode(child);
      else if (child.nodeType === 1) element(child);
    }
  }
  function refresh() {
    document.documentElement.lang = lang;
    if (document.body) element(document.body);
    const select = document.getElementById('lingua-ui');
    if (select) select.value = lang;
    const note = document.getElementById('lingua-nota');
    if (note) note.hidden = lang !== 'en';
  }
  function setLanguage(next) {
    lang = next === 'en' ? 'en' : 'it';
    try { localStorage.setItem(KEY, lang); } catch { /* private browsing */ }
    refresh();
  }
  window.PubblicaI18n = { refresh, setLanguage, get language() { return lang; } };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('lingua-ui').addEventListener('change', e => setLanguage(e.target.value));
    refresh();
    new MutationObserver(changes => {
      for (const change of changes) {
        if (change.type === 'characterData') textNode(change.target);
        else if (change.type === 'attributes') element(change.target);
        else for (const node of change.addedNodes) {
          if (node.nodeType === 3) textNode(node);
          else if (node.nodeType === 1) element(node);
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  });
})();
