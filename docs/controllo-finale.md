# Pubblica 3.21.14 — conferma destinazione semplificata

- Nomi ZIP/cartella diversi e metadati con destinazione differente: soltanto avvisi, nessun campo da compilare. Pubblicazione sempre manuale per ZIP e cartelle.
- Il pulsante rimane attivo in presenza di questi avvisi; si blocca se il progetto attivo è cambiato dopo l'anteprima. L'identità effettiva del repository e del ramo è verificata prima di scrivere.
- Test di integrazione superati, inclusi avviso non bloccante, nome libero, cambio destinazione e identità GitHub in simulazione. Nessuna pubblicazione reale.

## Storico: Pubblica 3.21.13 — controllo totale

24 dicembre 2026. Pacchetto basato sulla 3.21.12, che corregge la creazione dell'albero Git durante lo svuotamento. Nessuna scrittura o eliminazione effettuata su GitHub.

## Correzioni

- **Elimina repository:** scrivere solo `ELIMINA`, verificare il nome completo nella finestra di conferma. Controllo dell'identità, dei permessi amministrativi e del repository prima della richiesta DELETE, senza retry automatico. Annullamento senza scritture; rimozione dall'elenco dopo conferma HTTP 204.
- **Svuota repository:** mantiene la correzione 3.21.12 (nuovo albero, eventuale `.gitkeep` solo dopo ulteriore conferma, verifica del ramo e della cronologia).
- **Sicurezza:** azzeramento delle conferme al cambio del progetto o della schermata. Richieste con token limitate all'origine API di GitHub; 404 con operazione e percorso; verifica manuale in caso di esito di rete incerto.
- **Aggiornamento:** versione coerente tra HTML, versione.js, versione.json e cache PWA. Documentazione italiana e inglese aggiornata.

## Verifiche 3.21.13

| Area | Verifica | Esito |
|---|---|---|
| Interfaccia | 246 ID HTML unici, etichette collegate, JavaScript valido, navigazione e lingua, filtro EXE | Passata |
| Pubblicazione | Destinazione ZIP/cartella, identità GitHub, anteprima completa/patch/Java, protezione file e workflow | Passata su dati simulati |
| Repository | Eliminazione: parola errata, annullamento, permessi, identità cambiata, errore di rete, HTTP 204; svuotamento e ripubblicazione | Passata su dati simulati |
| Utility e Pages | Diagnosi unica, ramo Pages, dati temporanei e installazione progetto | Passata su dati simulati |
| PWA | Risorse su HTTP locale, manifest, icone, cache e navigazione offline simulata | Passata; Chromium locale non avviabile (binario mancante) |
| APK / EXE | Progetto Java corrente, ricerca artifact, diagnosi log, sintassi workflow Java/YAML/Bash e Python generato, struttura PE di prova | Passata; nessuna compilazione reale |

Test ripetibili: `node docs/test-integrazioni.cjs`. Il collaudo con Chromium reale, l'installazione sul dispositivo e le build GitHub Actions restano da verificare. La PWA può aprirsi offline, ma le operazioni GitHub richiedono internet.

Dopo la pubblicazione, verificare la versione 3.21.13 e provare svuotamento ed eliminazione soltanto su un repository temporaneo appositamente creato. Eseguire build reali APK ed EXE su progetti di prova.

## Storico: Pubblica 3.21.8

Pacchetto completo per GitHub Pages, basato sulla 3.21.7. Nessun repository è stato modificato.

## Cosa cambia

- **Menu:** Pubblica, Compila e Utility mantengono le funzioni esistenti. In Utility, «ZIP e link» offre download e copia del link senza ripetere «Apri repository». «Apri il sito» e «Installa sul dispositivo» spiegano due azioni distinte.
- **Istruzioni:** testi più brevi. Una sola guida principale per il token; istruzioni avanzate e compilazione manuale restano apribili a richiesta. Le etichette nuove sono tradotte in inglese.
- **Pages:** il sito viene cercato nel ramo pubblicato, non necessariamente in quello predefinito. Il risultato temporaneo si aggiorna dopo pubblicazione o riparazione; le richieste identiche in corso sono condivise.
- **Diagnosi:** «Controlla tutto» riutilizza i dati già letti. Dopo una correzione aggiorna anche il risultato online. Nessuna correzione parte senza conferma.
- **Offline:** la PWA usa `index.html` all'avvio senza rete. Le cache delle nuove versioni sono separate per indirizzo di installazione; il nuovo service worker non cancella le vecchie cache non associate alla sua cartella.

## Risultati

| Area | Verifica | Esito |
|---|---|---|
| Menu e impostazioni | Destinazioni, 240 ID HTML senza duplicati, associazione delle etichette, cambio IT/EN, filtro `-exe` | Passata |
| Pubblicazione | Anteprima ZIP completo, patch e Java; protezione `.nojekyll`, workflow esistenti e nomi di file sensibili | Passata sui dati di prova |
| Utility | Controllo unico, gestione dell'errore di rete, ricerca sul ramo di Pages, aggiornamento dati temporanei | Passata con risposte simulate |
| PWA | Manifest, icone e file via HTTP sotto `/pubblica/`; copia offline, navigazione e isolamento cache | Passata via HTTP locale e simulazione del service worker |
| Compila | Diagnosi dei log, sintassi YAML/Bash del workflow Java, Python generato e verifica di eseguibili Windows con file di prova | Passata; nessuna build GitHub avviata |
| ZIP | Struttura alla radice, file PWA presenti e archivio integro | Verificato |

Test ripetibili: `node docs/test-integrazioni.cjs`. La verifica dei nomi e delle firme note non garantisce di rilevare tutti i segreti presenti in un progetto.

## Prima di considerarla stabile

1. Pubblica lo ZIP e controlla l'anteprima, mantenendo i workflow esistenti. Apri [Pubblica su GitHub Pages](https://baudinolorenzo73.github.io/pubblica/) e verifica la versione 3.21.8.
2. Sul tablet o sul PC, prova «Installa Pubblica», apri l'app online e poi riaprila senza rete. GitHub e le compilazioni richiedono comunque internet.
3. Esegui una build APK ed EXE su repository di prova prima di usarle per distribuire un aggiornamento. Il browser di collaudo non era disponibile qui; installazione reale, GitHub Actions e firma non sono stati verificati.
