# Pubblica

Versione **4.2.0** · by Lollo ®2026

App (PWA) che pubblica dal telefono un progetto su GitHub.

## Cosa fa
- **Pubblica su GitHub**: scegli lo ZIP, controlla l'anteprima, pubblica con un solo commit.
- **📱 Crea anche l'APK Android**: con la spunta aggiunge `.github/workflows/build-apk.yml`; l'APK compare nelle Releases del repository.
  - Sito/PWA (`index.html` nella radice): viene messo dentro un'app (Capacitor).
  - Progetto Android (`settings.gradle`): viene compilato con Gradle. Se ha già i suoi file in `.github/workflows/`, usa quelli anche senza spunta.
- **🪟 Crea anche l'EXE Windows**: con la spunta aggiunge `.github/workflows/build-exe.yml`. Il sito (o `main.py`) diventa un programma .exe nelle Releases.
- **Download automatico**: dopo la pubblicazione con APK o EXE, lasciando aperta la pagina, il file si scarica da solo a compilazione finita.
- **🤖 Crea una PWA con l'AI**: il testo da copiare e dare a un'intelligenza artificiale.
- **🪟 EXE per Windows**: script Python, app HTML o progetto ZIP → programma .exe nelle Releases di un repository dedicato.
- **Utility**: controlla e ripara il sito, ZIP e link, crea/svuota/elimina repository, installa in Termux.

## Token
Per i file di compilazione il token deve avere il permesso **Workflows** (scrittura).

## APK: da sapere
- Alla prima compilazione viene creata la chiave di firma in `firma/`: non cancellarla, serve per aggiornare l'app senza perdere i dati. In un repository pubblico la chiave è visibile: installa solo APK scaricati dal tuo repository.
- L'APK fatto da un sito non registra il GPS a schermo spento: serve un progetto con la sua parte Android.

## Novità 4.2.0
Tolte le schermate di compilazione separate (APK da Python/HTML, Kivy, Java) e la schermata di analisi dei log; l'EXE resta. La versione 3.21.14 resta nella cronologia di GitHub.