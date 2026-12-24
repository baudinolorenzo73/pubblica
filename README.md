<div align="center">

<img src="icone/icona-pubblica-v2-512.png" width="128" alt="Icona di Pubblica: una P ciano con freccia di caricamento">

# PUBBLICA

**GitHub dal telefono · APK ed EXE senza un PC**

[English overview](README_EN.md) · [Guida in italiano](README.md)

![PWA](https://img.shields.io/badge/PWA-installabile-00f0ff?style=flat-square&labelColor=0b0b1a)
![Offline](https://img.shields.io/badge/funziona-offline-39ff88?style=flat-square&labelColor=0b0b1a)
![Lingua](https://img.shields.io/badge/lingua-italiano-ff2bd6?style=flat-square&labelColor=0b0b1a)
![Marchio](https://img.shields.io/badge/by%20Lollo-%C2%AE2026-ffd23f?style=flat-square&labelColor=0b0b1a)

</div>

---

Pubblica è **una sola pagina web** che si installa come app sul telefono. Con lei:

- **pubblichi** i tuoi progetti su GitHub scegliendo uno ZIP;
- **compili** script Python e app HTML in **app Android (APK)** e **programmi Windows (EXE)**; prepari anche progetti Android Java/Kotlin per la compilazione Gradle;
- **controlli e ripari** il sito GitHub Pages di un progetto;
- **gestisci** i repository: li crei, li svuoti, li elimini o li installi in Termux.

Il lavoro pesante lo fa GitHub, gratis: il telefono invia solo i file e ti mostra l'avanzamento.

## Il menu

| | Voce | Cosa fa |
|---|---|---|
| 🚀 | **Pubblica su GitHub** | Scegli uno ZIP, dei file o una cartella. Pubblica mostra cosa aggiunge, modifica e toglie, poi invia tutto in **un solo commit** (tutto o niente). |
| 🛠️ | **Compila** | 📱 APK da Python o HTML · 🐍 APK con Kivy · ☕ APK Java Android · 🪟 EXE per Windows |
| 🧰 | **Utility** | Sito e PWA: apri, installa, controlla · Repository: apri, crea, svuota, elimina, Termux |
| ⚙ | **Impostazioni** | L'icona in alto a sinistra: token, repository, preferenze |

## In 30 secondi

```mermaid
flowchart LR
    T["📱 Telefono<br/>Pubblica"] -- "file in un commit" --> G["GitHub<br/>repository"]
    G -- "sito" --> P["🌐 GitHub Pages<br/>app installabile"]
    G -- "compilazione" --> A["⚙️ GitHub Actions<br/>Ubuntu · Windows"]
    A -- "APK · EXE" --> R["📦 Releases"]
    R -- "Scarica" --> T
```

1. **⚙ Impostazioni → Accesso**: tocca «Chiedi il token a GitHub». Si apre GitHub con nome e permessi già compilati: crea il token e incollalo. Serve una volta sola.
2. **⚙ Impostazioni → I tuoi repository**: aggiungi i progetti (per esempio `baudinolorenzo73/lollolab`).
3. Dal menu scegli cosa fare. Ogni passaggio ti dice cosa sta succedendo e, se qualcosa va storto, come rimediare.

## Le funzioni

### 🚀 Pubblica su GitHub
- Accetta ZIP, file sparsi o una cartella (anche da Google Drive, dal selettore di Android).
- **Anteprima** delle differenze prima di inviare; nota per il commit facoltativa.
- Controlla la versione: se lo ZIP è **più vecchio** di quello online, la pubblicazione si ferma.
- Rifiuta i file con **chiavi segrete** (`.env`, `.pem`, keystore…) e non tocca mai `CNAME`, `.nojekyll` e la cartella `firma/`.
- Prima del commit controlla anche il contenuto dei file testuali modificati (fino a 2 MB per file) per alcune firme di token e chiavi private; il risultato non include mai il valore trovato.
- Con `__patch_only__.txt` nello ZIP invia solo i file modificati e lascia gli altri.

### 🛠️ Compila

**Non sai quale pulsante usare?** Tocca **🔎 Quale scegliere?** e scegli il file del progetto: Pubblica guarda dentro (AndroidManifest + Gradle → ☕ Java, `buildozer.spec` o `import kivy` → 🐍 Kivy, altri `.py` → 📱 Python, pagine web → 🌐 HTML) e mette in cima la voce consigliata.
| | Da | A | Dove compila |
|---|---|---|---|
| 📱 | Script Python (print/input), progetto ZIP, app HTML | APK Android | GitHub Actions · Ubuntu (Buildozer / Capacitor) |
| 🐍 | App con interfaccia Kivy | APK Android | GitHub Actions · Ubuntu (Buildozer) |
| ☕ | Progetto ZIP Android Studio Java/Kotlin | APK debug Android | GitHub Actions · Ubuntu (Gradle) |
| 🪟 | Script `.py`, app HTML (`.html` o ZIP) | EXE Windows | GitHub Actions · Windows (PyInstaller; le app HTML con pywebview + WebView2) |

**☕ APK Java Android:** seleziona nel menu il repository Android di destinazione. Vai in **Compila → APK da Java Android**, scegli lo ZIP del progetto e il modulo (di solito `app`), poi premi **Prepara e apri anteprima → Pubblica ora**. La patch aggiunge solo `.github/workflows/build-java-apk.yml` come workflow, anche con l'impostazione generale «Conserva»: lascia invariati gli altri workflow e non rimuove file. Serve un token con scrittura su Contents e Workflows. GitHub avvia Gradle dal commit; l'APK debug e la sua impronta si scaricano da **Actions → Build Java APK → esecuzione riuscita → Artifacts → java-android-debug-apk**. Se non ci sono modifiche da inviare, usa «Run workflow» su GitHub. Per aggiornamenti distribuiti serve una firma stabile. Non funziona su Vega OS.

**🪟 EXE per Windows** in dettaglio:
- accetta **script Python** e **app HTML**: capisce da solo cos'è (con `index.html` è un'app HTML; se nello ZIP ci sono sia pagine sia `.py`, te lo chiede);
- le **app HTML** si aprono in una **finestra di Windows** con il motore di Edge (WebView2): titolo dalla `<title>` della pagina, larghezza e altezza a scelta, schermo intero facoltativo. Un piccolo server interno serve le pagine su `http://127.0.0.1`, così moduli JavaScript, `fetch` e salvataggi (`localStorage`) funzionano come online, e i dati restano tra un avvio e l'altro. Se sul PC manca WebView2 (raro: c'è in Windows 10 e 11 aggiornati), l'app si apre nel browser predefinito;
- legge il codice e trova da solo le **librerie** (`import PIL` → `pillow`, `import cv2` → `opencv-python`…) e se il programma apre una **finestra** (tkinter, PyQt, pygame…) o usa la **console**;
- **un solo `.exe`** oppure ZIP con la cartella; icona tua (PNG/ICO) o automatica con le iniziali;
- l'EXE ha le **proprietà di Windows** compilate (nome, versione, «by Lollo ®2026») e un file **`.sha256`** per controllare che il download sia integro;
- crea da solo il **repository dedicato** (`utente/nome-exe`); la **versione sale da sola** se ricompili con il programma cambiato;
- le librerie restano in **cache** su GitHub, quindi le ricompilazioni sono più veloci;
- a fine compilazione: **Scarica EXE**, «Copia il link per il PC» o **📤 Manda il link al PC** (WhatsApp, Telegram, email). Se fallisce, vedi il passaggio sbagliato, un suggerimento e il log.

> Sul PC, al primo avvio Windows può dire «Windows ha protetto il PC»: **Ulteriori informazioni → Esegui comunque**. Succede con tutti i programmi non firmati.

### 🧰 Utility

#### 🌐 Sito e PWA
- **Apri il sito**: apre la pagina GitHub Pages del progetto (se Pages è spento, lo attiva).
- **Installa sul dispositivo**: chiede la conferma al browser per il progetto attivo oppure apre il sito per installarlo dal menu. Occorre usare l'indirizzo HTTPS, non un file HTML locale. L'icona compare sul dispositivo in uso; verifica l'uso senza rete con la modalità aereo dopo aver aperto l'app almeno una volta online. La sola installazione non garantisce che dati e funzioni del progetto siano offline.
- **🩺 Controlla e ripara**: con «Controlla tutto» verifica ramo, Pages, pagina iniziale, riferimenti, manifest, service worker, icone e sito online. Può rendere il sito installabile aggiungendo i file PWA mancanti. Mostra le **correzioni sicure** e le applica solo dopo conferma, senza mai cancellare file.

#### 🗂️ Repository
- Crea, svuota, elimina (per eliminare scrivi solo «ELIMINA» e conferma il nome completo nel riepilogo finale).
- **💻 Installa in Termux**: spunti i repository e Pubblica prepara il comando `installa-repo`, che li scarica in `~/progetti`, installa `requirements.txt` e crea un comando per avviarli.

### 📥 Condividi con Pubblica
Da qualsiasi app (file manager, Telegram, Gmail, Drive) tocca **Condividi → Pubblica** su uno ZIP, un `.py` o una pagina `.html`. Pubblica si apre e chiede cosa farne:

| File | Scelte |
|---|---|
| `.zip` | Pubblica · EXE · APK da progetto Python · APK da sito HTML |
| `.py` | Pubblica · EXE · APK da Python |
| `.html` | Pubblica · EXE · APK da app HTML |

*Pubblica compare nel menu «Condividi» solo dopo averla installata come app.*

### 🔔 Notifiche
Al primo tocco su «Compila», Pubblica chiede il permesso per le notifiche. Puoi uscire dall'app: quando l'APK o l'EXE è pronto (o se la compilazione non riesce) arriva una notifica, e toccandola torni a Pubblica.

## Il token GitHub

| Per… | Token classico | Token fine-grained |
|---|---|---|
| Pubblicare | `repo` | Contents: Read and write |
| Creare / eliminare repository | `repo`, `delete_repo` | Administration: Read and write |
| Compilare APK ed EXE | `repo`, `workflow` | Contents, Workflows, Actions: Read and write |

In **⚙ Impostazioni → Accesso**, il pulsante «Controlla il mio token» dice cosa manca.

## Installare Pubblica (una volta sola)

1. Su GitHub crea il repository `pubblica` e attiva **Pages** sul ramo principale, cartella `/ (root)`.
2. Carica lì il contenuto di questo ZIP.
3. Dopo 1–3 minuti apri `https://baudinolorenzo73.github.io/pubblica/` e tocca **📲 Installa Pubblica**.

## Aggiornare Pubblica

1. Aumenta il numero in `versione.js` **e** in `versione.json` (e il numero di riserva in `index.html`). Senza questo passo i dispositivi potrebbero non vedere l'aggiornamento.
2. Pubblica il nuovo ZIP con Pubblica stessa.
3. Alla riapertura compare **⬆ Aggiorna** con il nuovo numero (oppure tocca **↻ Controlla aggiornamenti**).

## Come è fatta

| File | A cosa serve |
|---|---|
| `index.html` | Tutta l'app: interfaccia, Pubblica, Crea APK, EXE, Controlla e ripara (CSS e JavaScript inclusi, nessuna libreria da internet) |
| `versione.js` | Il numero di versione: lo leggono la pagina e il service worker |
| `versione.json` | Lo stesso numero, per il controllo «origine più vecchia» |
| `sw.js` | Service worker: uso senza rete, aggiornamenti, file ricevuti da «Condividi», tocco sulle notifiche |
| `manifest.webmanifest` | Nome, colori, icone e voce «Condividi» per l'installazione |
| `icone/` | Icone dell'app (anche la versione «maskable» per Android) |

Le richieste a GitHub non passano mai dalla cache: Pubblica vede sempre lo stato reale del repository.

## Sicurezza e privacy

- Pubblica parla **solo con GitHub** (e con PyPI, per cercare i nomi delle librerie Python): nessun altro server, nessuna statistica.
- Il token resta **sul tuo telefono**.
- ⚠ Tutte le tue app su `baudinolorenzo73.github.io` condividono la memoria del browser: se fai ricordare il token, anche le altre pagine di quel dominio potrebbero leggerlo. Pubblica i siti di altri su un altro account o dominio.
- Le regole di sicurezza della pagina (Content-Security-Policy) permettono connessioni solo verso GitHub, i suoi server di file e PyPI.

## Novità

### 3.21.14

- I nomi di ZIP e cartelle sono liberi: se differiscono dal repository, appare solo un avviso. Anche un diverso repository indicato in `versione.json` è segnalato senza richiedere di scrivere il nome. L'anteprima mostra la destinazione, e rimangono i controlli dell'identità GitHub e le conferme per le rimozioni.

### 3.21.13

- Per eliminare un repository basta scrivere `ELIMINA`. Pubblica verifica identità e permessi, mostra il nome completo per la conferma finale e ricontrolla la destinazione prima di inviare la cancellazione, senza tentativi automatici.
- Le conferme vengono azzerate al cambio del progetto o della schermata. Gli errori HTTP 404 indicano la risorsa e l'operazione; le richieste API con token sono limitate al dominio GitHub API.

### 3.21.12

- «Svuota un repository» costruisce un nuovo albero Git senza le richieste di cancellazione dei singoli file che potevano fallire con HTTP 404. Se GitHub rifiuta l'albero vuoto, una conferma aggiuntiva permette di lasciare solo `.gitkeep` vuoto.
- Ricontrolla identità e ramo prima di aggiornare il riferimento, conserva la cronologia e verifica il risultato. Gli errori indicano la fase, il codice HTTP e la risposta di GitHub, senza mostrare il token.
- Un ramo con un albero realmente vuoto può essere utilizzato per pubblicare nuovamente senza dipendere dalla lettura dell'albero vuoto.

### 3.21.11

- In «Compila → APK da Java Android», «Scarica APK Java (ZIP)» trova l'artifact della build riuscita per l'ultimo commit del repository attivo e apre direttamente il download con un solo tocco. Non serve cercarlo nella pagina GitHub Actions.
- Serve essere collegati a GitHub nel browser con accesso al repository. Se il download non parte, appare un link per riprovare. Se la build è in corso, fallita o l'artifact è scaduto, Pubblica mostra lo stato e non scarica un APK precedente. Lo ZIP contiene l'APK debug: non installa nulla in silenzio.

### 3.21.10

- In «Compila → APK da Java Android», «Usa progetto selezionato nel menu» legge il repository attivo senza richiedere uno ZIP locale. Esclude file generati, chiavi e impostazioni locali; verifica che sia un progetto Android Studio.
- «Trova APK compilato» controlla l'ultima esecuzione Java relativa al commit corrente. Se è riuscita e l'artifact esiste, apre la pagina esatta della compilazione: sotto Artifacts premi `java-android-debug-apk` e apri lo ZIP per ottenere l'APK. Non mostra build di commit precedenti come se fossero aggiornate.
- Per leggere le esecuzioni e gli artifact di repository privati, il token deve poter leggere GitHub Actions e il browser deve avere accesso al repository. L'APK debug non sostituisce una build firmata per aggiornamenti distribuiti.

### 3.21.9

- Prima di pubblicare uno ZIP o una cartella, l’anteprima mostra il repository e il ramo. Pubblica confronta i nomi e, se presente, il campo `repository` (`proprietario/nome`) in `versione.json`. Se la destinazione è dubbia o diversa, richiede il nome completo. ZIP e cartelle non partono mai in automatico.
- Prima dell’invio Pubblica verifica che GitHub confermi lo stesso repository e lo stesso ramo dell’anteprima.

### 3.21.8

- Menu e guide più brevi. In Utility, «ZIP e link» non ripete «Apri repository».
- «Controlla tutto» riusa i dati del repository e aggiorna entrambi i risultati dopo una riparazione. Pubblica rilegge lo stato di Pages dopo l'invio.
- La PWA usa `index.html` per l'avvio offline e limita la propria cache alla cartella in cui è installata.
- [Report del controllo finale](docs/controllo-finale.md).

### 3.21.7

- I sottomenu «Sito e PWA» e «Repository» sono ora una sola schermata «Utility», con due gruppi di comandi. Tutti i pulsanti restano disponibili e il tasto Indietro delle schermate interne torna a Utility.
- Corretta la navigazione verso «Analizza log di compilazione», che prima non mostrava la schermata.

### 3.21.6

- Nel menu principale, «Escludi repository -exe dal menu» nasconde le destinazioni EXE senza eliminarle da GitHub o dall'elenco delle impostazioni. La preferenza resta salvata sul dispositivo ed è esportata con le impostazioni.
- Se il progetto attivo è un `-exe`, il filtro sceglie un altro progetto disponibile. Se esistono soltanto repository `-exe`, il filtro non si attiva e avvisa.

### 3.21.5

- Il menu «Progetto attivo» mostra solo il nome del repository, senza ripetere il proprietario o il soprannome. L'identificativo completo resta nel valore selezionato e nelle impostazioni; se due proprietari hanno un repository con lo stesso nome, il menu li mostra per intero per evitare errori.
- I repository con suffisso `-exe` sono destinazioni separate create automaticamente quando scegli «Pubblica e compila EXE» per un nuovo programma; non vengono rinominati né eliminati da questa modifica.

### 3.21.4

- Unico «Apri il sito (HTML)» in Sito e PWA: «Collegamenti» conserva repository, ZIP e copia del link, senza ripetere l'apertura del sito.
- «Controlla tutto» esegue in sequenza il controllo del repository e del sito online; la riparazione rimane separata e richiede conferma.
- «Installa» in alto è ora «Installa Pubblica», per distinguerlo dall'installazione del progetto selezionato.

### 3.21.3

- Eliminato «Rendi il sito installabile»: apriva lo stesso controllo di «Controlla e ripara». Quest'ultimo verifica anche la PWA e propone le correzioni prima di applicarle, con conferma esplicita.
- Aggiornati i messaggi del pulsante di installazione e del sito: indicano l'unico percorso di riparazione rimasto.

### 3.21.2

- Nel menu «Sito e PWA» resta un solo pulsante «Installa sul dispositivo» per il progetto attivo. Se il browser non consente l'installazione diretta, apre il sito e spiega come confermarla. Il pulsante «Apri il sito (HTML)» resta disponibile per la navigazione e come ripiego.
- Chiarito che l'installazione non è silenziosa e che il funzionamento offline dipende dalla cache del singolo progetto. Pubblica stessa apre l'interfaccia offline, ma operazioni GitHub e compilazioni richiedono la rete.

### 3.21.1

- Nuova icona ciano e magenta di Pubblica: P con freccia di caricamento. Inclusi PNG 192, 512 e maskable per Android/PWA; logo di Lollo invariato.

### 3.21.0

- Selettore **IT / EN** nell'intestazione: al primo avvio propone la lingua del dispositivo e conserva la scelta sul dispositivo. Nessun servizio di traduzione remoto.
- Anteprima inglese per menu, navigazione e azioni principali; alcune schermate avanzate e i messaggi tecnici restano in italiano. Le parole di conferma `CREA`, `SVUOTA` ed `ELIMINA` non cambiano.
- `i18n.js` incluso nella cache offline della PWA. Repository, token e dati salvati non vengono modificati dal cambio lingua.

### 3.20.1

- Il collegamento «Apri il sito per installarlo» è una scheda del menu «Sito e PWA», allineata agli altri comandi.
- Aggiunta una presentazione inglese del progetto in `README_EN.md`.

### 3.20.0

- Compila → Analizza log: diagnosi locale con suggerimenti per Java, Gradle, SDK/NDK, dipendenze, rete, memoria e librerie Python; integrata anche negli errori del monitor APK/EXE.
- APK Java: log recuperabile anche a compilazione fallita; verifica ZIP e firma prima di consegnare gli APK.
- EXE: controllo strutturale PE prima del confezionamento.
- PWA progetto: identità manifest, errori distinti e protezione dai doppi clic; resta l'installazione dal sito per i browser non compatibili.
- Analisi HTML più prudente sull'offline. Dettagli e limiti in [docs/revisione-progetti.md](docs/revisione-progetti.md); licenze in [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).

### 3.19.3

- In «Sito e PWA» trovi «Installa PWA del progetto»: usa il repository attivo, chiede l'installazione diretta dove il browser supporta la Web Install API e altrimenti apre il suo sito HTTPS con istruzioni per la conferma in Android, Windows o iOS. Non installa altri siti senza conferma e non crea in modo forzato un collegamento desktop Windows.

### 3.19.2

- Il pulsante «Installa» resta visibile sul sito HTTPS anche quando il browser non invia la richiesta di installazione: spiega come aggiungere la PWA alla schermata Home Android/iPhone o installarla da Edge/Chrome su Windows. Il collegamento desktop Windows si crea dalle opzioni del browser, non può essere forzato dalla pagina.
- Per vedere una nuova versione su tablet e PC occorre pubblicare **tutti** i file sul repository GitHub Pages, compresi `versione.js`, `versione.json`, `sw.js` e `index.html`; lo ZIP scaricato da solo non aggiorna l'app installata.

### 3.19.1

- Java Android: passaggio diretto all’anteprima, workflow Java incluso senza modificare le preferenze, nessuna eliminazione e link alla compilazione.
- Gradle: controllo del wrapper e raccolta ricorsiva degli APK debug, inclusi quelli con varianti di prodotto; messaggio esplicito quando non viene prodotto nessun APK.

### 3.19.0

- **Sito e PWA → Controlla e ripara → Collauda il sito online**: confronta l’ultimo deploy riuscito di Pages con il ramo di riferimento e legge lo stato HTTP quando il browser lo permette. Non modifica il repository. Per workflow con ambiente diverso da `github-pages` o con permessi insufficienti il commit può non essere confrontabile. Per HTTP su un dominio personalizzato, apri il sito o usa il test Playwright.
- **Collaudo Playwright opzionale**: scarica lo ZIP patch, pubblicalo nello stesso repository includendo i workflow, poi apri **Actions → Collaudo sito Pubblica → Run workflow**. Il test usa Chromium con schermo mobile, controlla errori JavaScript, fino a 20 collegamenti interni senza login e ricarica offline delle PWA rilevate. Non pubblica il sito e non verifica tutte le funzioni o i dati offline.
- **APK ed EXE**: «Riprova job falliti sullo stesso commit» ripete l’esecuzione originale, anche se il ramo è avanzato. Non crea commit; serve Actions → Read and write. «Nuova compilazione dal ramo» resta un’opzione separata.

### 3.18.2

- Preflight locale: più firme di token, file di testo grandi segnalati esplicitamente e controlli strutturali dei workflow; non sostituisce una scansione completa con Gitleaks o actionlint.
- Errori di compilazione: estratto vicino all'ultima riga di errore, log oscurato per alcuni token e pulsante per ricompilare senza modifiche.
- APK: file `.sha256` allegato a artifact e release; APK ed EXE mostrano download dell'impronta, se presente, e link al commit di origine.

### 3.18.1
- Logo ufficiale «Oltre il Sentiero — con Lollo» nell'intestazione, incluso offline. L'icona di Pubblica resta distinta.
- Prima del commit controlla il contenuto dei file modificati per firme riconoscibili di token GitHub, chiavi Google API e chiavi private. Verifica inoltre che i workflow modificati contengano `on` e `jobs`. Il controllo è locale e non sostituisce Gitleaks o actionlint completi.

### 3.18.0
- EXE Windows: selezione automatica dei sorgenti dal repository attivo nel menu; pulsante per ricaricare il repository senza scegliere uno ZIP.
- Compilazione Windows: opzionale installer `Setup.exe` con icona sul desktop, voce Start e disinstallazione (Inno Setup, installazione per utente).
- Modalità EXE: disattiva registrazione della PWA locale ed evita l'avviso `sw.js`; versione di riserva visibile senza `versione.js`.

### 3.17.4
- Controllo finale del codice: tolta una costante rimasta inutilizzata in Crea APK. Nessun cambiamento visibile.

### 3.17.3
- **Un solo modo di scrivere su GitHub:** Pubblica, Svuota, Controlla e ripara, EXE e Crea APK usano le stesse funzioni per leggere il ramo, caricare i file, fare il commit «tutto o niente» e attivare GitHub Pages (prima c'erano 4 versioni del commit e 3 dell'attivazione di Pages).
- **📲 Rendi il sito installabile** ora usa il motore di **🩺 Controlla e ripara**: mostra cosa manca e aggiunge tutto in **un unico commit** (prima erano 5 commit separati), compreso `.nojekyll`.

### 3.17.2
- **Compilazione su GitHub unica per EXE e APK:** creazione e lettura del repository, invio in un solo commit, avvio a mano, monitoraggio, esito, log d'errore con suggerimento, download dai repository privati e ripresa dopo la riapertura sono ora una sola parte comune (`creaCompilazione`). Tolte circa 30 funzioni doppie; ogni correzione futura vale per entrambi.
- Crea APK: le richieste di lettura a GitHub ripetono da sole in caso di rete instabile anche durante il monitoraggio; «Ferma» mostra la conferma nell'elenco dei passi come l'EXE.

### 3.17.1
- **🔎 Quale scegliere?** nel menu Compila: scegli il file del progetto (ZIP, `.py` o `.html`) e Pubblica lo riconosce (Java Android, Kivy, Python, HTML) e indica il pulsante giusto. Lo stesso riconoscimento vale per i file condivisi da altre app.
- Pulizia del codice: Crea APK ed EXE usano ora le funzioni comuni di Pubblica (richieste a GitHub con nuovi tentativi, hash dei file, confronto versioni, caricamento in parallelo che si ferma al primo errore). Tolta la vecchia modalità «Crea APK da solo» (token proprio, schermata di accesso nascosta), le variabili CSS e le classi mai usate.

### 3.17
- **☕ APK Java Android:** nuovo pulsante in Compila per progetti Android Studio ZIP (Java o Kotlin). Controlla la struttura e prepara un workflow GitHub Actions con Gradle.

### 3.16
- **🪟 App HTML → EXE**: una pagina `.html` o un progetto ZIP con `index.html` diventa un programma Windows che si apre nella sua finestra (motore di Edge). Dati salvati che restano, funziona offline, titolo e dimensioni della finestra a scelta.
- «Condividi» di una pagina `.html` propone anche **EXE per Windows**.

### 3.15
- **📥 Condividi con Pubblica**: da qualsiasi app, ZIP, `.py` e `.html` arrivano a Pubblica, che propone Pubblica / EXE / APK.
- **🔔 Notifiche** quando l'APK o l'EXE è pronto (o la compilazione non riesce), anche con l'app chiusa in secondo piano.
- **EXE**: proprietà del file in Windows (nome, versione, «by Lollo ®2026»), impronta `.sha256`, cache delle librerie (ricompilazioni più veloci), pagina della release con le istruzioni per il PC, pulsante **📤 Manda il link al PC**.
- README nuovo.

### 3.14
- **🪟 EXE per Windows** nel menu Compila: da script `.py` o progetto ZIP a programma `.exe` con PyInstaller su GitHub Actions (Windows).

### 3.13
- **Grafica cyberpunk** (neon ciano e magenta, icone nuove) e **menu snello** a quattro voci con sottomenu; ⚙ Impostazioni in alto a sinistra.

### 3.12
- 3.12.1 · **Controlla e ripara** più affidabile: niente più dati vecchi dalla cache del browser, controllo che si rifà da solo, icona per iOS solo se il file esiste.
- 3.12 · Le **API gratuite** diventano un'app separata (`api`): Pubblica pesa quasi la metà.

<details>
<summary><b>Versioni precedenti (3.0 – 3.11)</b></summary>

- **3.11** · Crea APK con Kivy, per app che hanno già la loro interfaccia Kivy.
- **3.10** · 🩺 Controlla e ripara. 3.10.1–3.10.3: «Rendi il sito installabile» sempre visibile; workflow APK su Ubuntu 22.04 con Buildozer 1.5.0, python-for-android v2024.01.21, NDK 25b e API 33.
- **3.9** · API IA gratuite (poi spostate nell'app `api`).
- **3.8** · 💻 Installa in Termux e 📲 Rendi il sito installabile.
- **3.7** · API gratuite e Trekking/GPX (poi spostate nell'app `api`); aggiornamento dall'app per gli APK HTML.
- **3.6** · L'APK prende il nome dell'app; un nuovo progetto parte pulito.
- **3.5** · Controllo automatico dell'APK a fine compilazione e riquadro «Non si installa?».
- **3.4** · Nome dell'APK come il repository.
- **3.3** · 🔑 «Chiedi il token a GitHub» con permessi già compilati e «Controlla il mio token».
- **3.2** · Librerie Python cercate in automatico su PyPI; download funzionanti nelle app HTML.
- **3.0 / 3.1** · 📱 Crea APK (Python o HTML) e 🗺️ Apri il sito.

</details>

## Grazie a

[PyInstaller](https://pyinstaller.org) · [Buildozer](https://github.com/kivy/buildozer) e [python-for-android](https://github.com/kivy/python-for-android) · [Capacitor](https://capacitorjs.com) · [JSZip](https://stuk.github.io/jszip/) · [GitHub Actions](https://docs.github.com/actions) e [GitHub Pages](https://pages.github.com)

<div align="center">

**by Lollo ®2026**

</div>
