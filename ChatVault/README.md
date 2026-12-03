# ChatVault
Free local ChatGPT conversation exporter for Chrome. English, Russian, Spanish, Simplified Chinese and Hindi.

## Install / Установка
1. Extract the ZIP / Распакуйте ZIP.
2. Open `chrome://extensions/`.
3. Enable Developer mode / Режим разработчика.
4. Load unpacked / Загрузить распакованное расширение; select the ChatVault folder.
5. Open a ChatGPT conversation, click the extension and choose a format.

TXT and Markdown export text. JSON exports cleaned visible messages from the active branch by default, or all available branches with the previous versions option enabled. Technical objects are omitted; images and attachments are represented by placeholders. PDF mode downloads a printable HTML file: open it, press Ctrl+P and choose Save as PDF. Attachments are not downloaded. If the private endpoint fails, a partial page export is attempted and clearly labelled. The endpoint is unofficial and may change.

## Publishing
Create a GitHub repository, upload these files, set REPO in popup.js to your actual owner/repository, and create a release with a ZIP. The GitHub button opens the latest release once configured. Unpacked Chrome extensions must be updated manually. Automatic release polling is not implemented in this build.

## Privacy
No analytics or external storage of conversations. On explicit export, the extension uses the current ChatGPT tab and its existing session to request the conversation on the same origin. The token is not stored. Downloaded files can contain private conversation content. The donation link opens DonationAlerts only when clicked. Independent project, not affiliated with OpenAI.

## Testing
Syntax and sample branch selection checked locally; real authenticated browser testing is still required.
