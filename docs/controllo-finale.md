# Pubblica 3.21.8 — controllo finale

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
