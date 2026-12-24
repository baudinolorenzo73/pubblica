<div align="center">

<img src="icone/icona-pubblica-v2-512.png" width="128" alt="Pubblica app icon: cyan P and upload arrow">

# Pubblica

**Publish to GitHub from your phone; build Android APKs and Windows EXEs without a PC.**

[Italian documentation](README.md) · [Open the web app](https://baudinolorenzo73.github.io/pubblica/)

</div>

Pubblica is an installable web app with an IT / EN selector. Its English interface is a preview: main navigation and common actions are translated, while some advanced dialogs and technical messages still appear in Italian. It helps you upload a ZIP, files, or a folder to a GitHub repository, publish a site with GitHub Pages, and start APK or EXE builds through GitHub Actions. It also checks a site's PWA setup and offers a review-before-repair workflow. No local Android or Windows build environment is required on the phone.

## What it does

| Area | Capability |
| --- | --- |
| Publish | Preview changes before uploading; commit the selected files to GitHub. |
| Build | Prepare GitHub Actions builds for Python, HTML, Kivy, and Android Studio Java/Kotlin projects; create Windows EXEs from Python or HTML apps. Build support depends on the selected project and workflow. |
| Site & PWA | Open GitHub Pages, check installability, add missing PWA files after confirmation, and install the selected project on this device with browser confirmation. Offline operation depends on the project's own caching. |
| Diagnose | Inspect publishing, startup, missing files, and common build-log failures. Proposed repository fixes require confirmation. |
| Repositories | Open, create, empty or delete repositories and prepare Termux installation commands. To delete, type only `ELIMINA` and confirm the full repository name in the final dialog. |

## Try it

1. Open [Pubblica on GitHub Pages](https://baudinolorenzo73.github.io/pubblica/) in a compatible browser. Use its **Install** control or the browser's install menu if available. A local `file://` copy does not offer the same PWA behavior.
2. In **Impostazioni → Accesso**, configure a GitHub token with permissions appropriate for the action you want to perform. Select a repository in **I tuoi repository**.
3. Choose **Pubblica su GitHub** to preview and publish a ZIP, or **Compila** to prepare a build. APK and EXE builds run on GitHub Actions; they are not compiled in the browser.

To host your own copy, upload the contents of the source ZIP to the root of your GitHub Pages repository, including `index.html`, `manifest.webmanifest`, `sw.js`, `i18n.js`, `versione.js`, `versione.json`, and `icone/`. Enable GitHub Pages for the branch and root directory. Detailed instructions remain in Italian; see the [full Italian README](README.md). Confirmation words such as `CREA`, `SVUOTA`, and `ELIMINA` must be typed exactly as displayed.

ZIP and folder names and repository metadata can differ from the selected repository: the preview shows a warning only, with no typed destination confirmation. GitHub repository identity checks and deletion safeguards remain in place.

## Privacy and limitations

The app stores a token in your browser when you choose to save it. Other apps served from the same origin may be able to access that browser storage; use a separate account or domain for untrusted sites. Repository operations need network access and suitable GitHub permissions. PWA installation is always mediated by the browser; this page cannot silently install another app or force a Windows desktop shortcut. Build outputs depend on GitHub Actions and the input project's compatibility.

## Project files

- `index.html`: interface and application logic.
- `manifest.webmanifest`, `sw.js`, `icone/`: installable web app and offline shell.
- `versione.js`, `versione.json`: update version.
- `docs/`: integration tests, review notes, and third-party notices.

Contributions and bug reports are welcome through GitHub Issues. For attribution and third-party code notices, see [THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md). Do not assume a separate open-source license for this project unless a `LICENSE` file is added by its owner.

In **Build → Android Java APK**, you can load the selected GitHub repository or an Android Studio ZIP. **Download Java APK (ZIP)** checks the latest Java workflow run for the repository's current commit and starts the ZIP download directly. Sign in to GitHub in the browser, then extract the APK from the ZIP. Private repositories require GitHub Actions read access.
