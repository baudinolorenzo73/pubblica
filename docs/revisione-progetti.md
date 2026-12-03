# Revisione e integrazioni 3.20.0 — 3 dicembre 2026

Revisione mirata dei file sotto indicati, non audit completo dei repository. Nessun workflow esterno viene scaricato o eseguito da Pubblica; nessuna pubblicazione è stata avviata.

| Progetto | File letti | Esito e integrazione |
|---|---|---|
| drsamonline/app-builder | README.md, LICENSE, .github/workflows/build.yml, tools/verify_exe.py | LICENSE PolyForm Noncommercial 1.0.0, non MIT. Nessun codice copiato. Aggiunto un controllo PE originale nel generatore EXE: intestazioni DOS/PE, flag eseguibile/non-DLL, limiti delle intestazioni. Non è un antivirus, non esegue il programma e non verifica Authenticode. SHA-256 già presente in Pubblica. Non adottata la chiave debug condivisa del progetto. |
| tbenitz/web2apk | index.html, LICENSE; README consultato online | MIT. Ripresa l'idea di distinguere file locali da servizi remoti: rimossa l'affermazione che qualsiasi HTML funzioni offline; segnalate richieste fetch/XHR/WebSocket. Nessun codice copiato. index.html richiama app.js, ma il recupero del file ha risposto 404 nella verifica: non è stato possibile revisionarne il motore JS o riutilizzarlo. Non introdotti mirroring di siti, comandi npm o nuove dipendenze. |
| Professional-X/AndroidForge | LICENSE, scripts/detect_project.py, scripts/diagnose_failure.py | MIT. Adattate alcune firme diagnostiche dal Python al JavaScript e tradotti i suggerimenti. Diagnosi locale nel monitor APK/EXE e nuova schermata per incollare anche i log Java. Non adottate migrazioni automatiche di Gradle/AGP: cambiare toolchain può rompere il progetto. Il workflow Java conserva log via tee senza nascondere l'exit code; verifica ZIP e firma degli APK prima degli artifact. |
| MicrosoftEdge/Demos | LICENSE, pwa-install-api/README.md, index.html, app.js | MIT. Adattata chiamata manifest + manifestId, gestione errori e blocco delle richieste concorrenti. L'ID viene letto dal manifest del repository quando possibile. La chiamata avviene nel click; non dopo letture asincrone che perderebbero il gesto utente. Supporto sperimentale rilevato a runtime; resta il link al sito e l'installazione dal browser. |

## Provenienza delle parti adattate

- AndroidForge `scripts/diagnose_failure.py`: blob `c421088560d6bce966acdea6800c20b0d7204fdd`.
- MicrosoftEdge/Demos `pwa-install-api/app.js`: blob `e1d730f97d346958ff1c6624b5bd50720834cb19`.
- Testi MIT e copyright conservati in THIRD_PARTY_NOTICES.md.
- Non viene dato per certo che una causa diagnostica sia quella reale; nessuna correzione distruttiva viene applicata.

## Uso

- Compila → Analizza log di compilazione: incolla il log, premi Analizza. L'analisi non usa rete o IA e mostra al massimo cinque cause possibili; Svuota rimuove il testo.
- Java: dopo la compilazione scarica `java-build-log` da Actions se serve. Il log viene conservato per sette giorni; non inserirvi segreti. La firma debug valida non equivale a firma release per lo store.
- Windows: il controllo PE si esegue nella prossima compilazione generata da questa versione, sia onefile sia onedir. Non modifica EXE già distribuiti.
- PWA: scegli il progetto attivo e usa Sito e PWA → Installa PWA del progetto. Il browser chiede conferma quando supporta Web Install API; altrimenti si apre il sito, non una falsa finestra di installazione.

## Limiti di verifica

Test automatici su sintassi, funzioni pure, handler PWA simulato, YAML/Bash e struttura dei pacchetti. Nessuna compilazione reale su GitHub e nessuna installazione effettiva Android/Windows. I controlli non certificano la sicurezza del sorgente caricato o degli eseguibili.
