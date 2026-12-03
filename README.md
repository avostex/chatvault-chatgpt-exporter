# ChatVault

> Export ChatGPT conversations as **TXT**, **Markdown**, **JSON** and **PDF** — fast, clean and privacy-first.

<p align="center">
  <img src="./assets/chatvault-banner.png" alt="ChatVault banner" width="100%">
</p>
<p align="center">
  <a href="https://github.com/rpurts/chatvault-chatgpt-exporter/releases/latest">
    <img src="https://img.shields.io/badge/DOWNLOAD_CHATVAULT-00C853?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download ChatVault">
  </a>
</p>
<p align="center">
  <a href="https://github.com/rpurts/chatvault-chatgpt-exporter/releases/latest">
    <img src="https://img.shields.io/github/v/release/rpurts/chatvault-chatgpt-exporter?label=release&style=for-the-badge" alt="Latest release">
  </a>
  <a href="https://github.com/rpurts/chatvault-chatgpt-exporter/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/rpurts/chatvault-chatgpt-exporter?style=for-the-badge" alt="License">
  </a>
  <a href="https://github.com/rpurts/chatvault-chatgpt-exporter/stargazers">
    <img src="https://img.shields.io/github/stars/rpurts/chatvault-chatgpt-exporter?style=for-the-badge" alt="Stars">
  </a>
  <a href="https://github.com/rpurts/chatvault-chatgpt-exporter/releases/latest">
    <img src="https://img.shields.io/github/downloads/rpurts/chatvault-chatgpt-exporter/total?style=for-the-badge" alt="Downloads">
  </a>
</p>

<p align="center">
  <strong>Your chats. Your files. Your control.</strong>
</p>

---

## What is ChatVault?

**ChatVault** is a free and open-source Chrome extension that helps you export ChatGPT conversations without manually copying the chat.

It is designed for people who want to save long conversations in a readable format, keep backups, archive important discussions, or share clean transcripts.

### Supported export formats

- **TXT** — simple plain text
- **Markdown** — clean formatting for notes and docs
- **JSON** — structured export / backup
- **PDF** — printable version

---

## Features

- Export long ChatGPT conversations
- Clean and readable output
- TXT, Markdown, JSON and PDF support
- Optional inclusion of previous message versions
- Emerald **Liquid Glass** UI
- 5 interface languages:
  - English
  - Русский
  - Español
  - 简体中文
  - हिन्दी
- Works locally in your browser
- No subscriptions
- No ads
- No extra account required


---

## Installation

### Option 1 — Download from Releases

1. Go to the [Releases page](https://github.com/rpurts/chatvault-chatgpt-exporter/releases/latest)
2. Download `ChatVault.zip`
3. Extract the archive
4. Open `chrome://extensions/`
5. Enable **Developer mode**
6. Click **Load unpacked**
7. Select the folder containing `manifest.json`

### Option 2 — Clone the repository

```bash
git clone https://github.com/rpurts/chatvault-chatgpt-exporter.git
```

Then load the extension manually in Chrome using **Load unpacked**.

---

## How it works

ChatVault tries to export the current ChatGPT conversation using the available conversation data in your browser session.

- Primary method: internal conversation request
- Fallback method: page-based extraction
- Data is processed locally in your browser
- No conversation content is sent to third-party servers by ChatVault

---

## Privacy

**Privacy-first by design**

- ChatVault does **not** require registration
- ChatVault does **not** upload your conversations to external servers
- ChatVault does **not** include analytics or trackers
- Exported data stays under your control

> Note: ChatVault is an independent project and is **not affiliated with OpenAI**.

---

## Limitations

ChatVault depends on the current ChatGPT web app structure and internal behavior.

This means:

- future ChatGPT updates may temporarily break export functionality
- some hidden or unsupported content types may not export perfectly
- PDF export may rely on browser printing behavior

If something breaks after a ChatGPT update, the extension may need to be updated.

---

## Languages

ChatVault currently supports:

- English
- Russian
- Spanish
- Simplified Chinese
- Hindi

The extension automatically detects the browser language, and users can also switch languages manually.

---

## Roadmap

Planned improvements:

- Better release/update notifications
- Improved PDF generation
- More export cleanup options
- Better handling of rich content
- More UI polish
- Additional browser support

---

## Support the project

If ChatVault helps you, you can support the project here:

[☕ Buy me a coffee](https://www.donationalerts.com/r/skwait322)

---

## Contributing

Contributions, ideas and bug reports are welcome.

If you find a bug or want to suggest an improvement:

1. Open an issue
2. Describe the problem clearly
3. Include screenshots if helpful

---

## FAQ

### Is ChatVault free?
Yes. ChatVault is free and open-source.

### Does it work without a ChatGPT account?
No. You need to be logged into ChatGPT in your browser.

### Does it upload my chat somewhere?
No. ChatVault is designed to process exports locally.

### Can it export every possible ChatGPT content type perfectly?
Not always. Some formats or future UI/API changes may require updates.

---

## License

This project is licensed under the **MIT License**.

See the [LICENSE](./LICENSE) file for details.
