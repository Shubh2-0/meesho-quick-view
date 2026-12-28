<div align="center">

<img src="icons/128.png" alt="Meesho Product Quick View icon" width="96" height="96">

# Meesho Product Quick View

**One click from your supplier panel to the live Meesho listing.**
Adds a *See Your Product on Meesho* button and a *Copy ID* button under every product image in the Meesho Supplier Panel.

![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)
![Version](https://img.shields.io/badge/version-1.3.0-673ab7)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Privacy](https://img.shields.io/badge/data%20collected-none-2ea44f)
![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-published-blue?logo=googlechrome&logoColor=white)

<a href="https://chromewebstore.google.com/detail/mbhgdfcoaknbpcipgkladehfcaffijke"><img src="https://img.shields.io/badge/Add%20to%20Chrome-Install%20from%20Chrome%20Web%20Store-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Install from the Chrome Web Store"></a>

<img src="store/demo-buttons.png" alt="Purple buttons under each product image" width="860">

<sub>Illustration with placeholder products — the buttons are the real extension UI.</sub>

</div>

---

## ✨ Features

- 🔗 **See Your Product on Meesho** — opens the live listing in a new tab. No more copying product IDs and searching by hand.
- 📋 **Copy ID** — copies the product ID to your clipboard instantly (button shows *Copied ✓*).
- 🩺 **Status popup** — click the toolbar icon to check the extension is working on the current page.
- 👋 **Welcome guide** — a short how-to opens right after installing.
- 🔒 **Private** — runs only on `supplier.meesho.com`, collects no data, makes no network requests of its own.

## 🖼️ Screenshots

<p align="center">
  <img src="store/screenshot-1-popup.png" alt="Extension popup with status and how-to" width="48%">
  <img src="store/screenshot-2-welcome.png" alt="Welcome page shown after install" width="48%">
</p>

## 🚀 Install & use

**Install:** [Meesho Product Quick View on the Chrome Web Store](https://chromewebstore.google.com/detail/mbhgdfcoaknbpcipgkladehfcaffijke) — one click.

**Use:**

1. Log in at [supplier.meesho.com](https://supplier.meesho.com) and open **Catalogs / Products**.
2. Wait for the product images to load — a purple button appears under each one.
3. Click **See Your Product on Meesho** to open the live listing, or **Copy ID** to copy the product ID.
4. No buttons? Reload the page, then click the extension icon — the popup shows what it found.

### Install from source (developer mode)
1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

## 🛠️ Tech stack

| Area | Technology |
|---|---|
| Platform | Chrome Extension, **Manifest V3** |
| Language | Vanilla **JavaScript (ES2020)**, HTML5, CSS3 — no build step, no dependencies |
| Content script | `MutationObserver` + image-URL parsing (no site-specific CSS classes), `all_frames`, lazy-load and CSS-background image support |
| Service worker | Opens the welcome page on install |
| Testing | Puppeteer end-to-end run in real Chrome (button injection, iframes, re-render recovery, Copy ID, popup diagnostics) |

## 🧠 How it works

The extension reads each product image URL on the page (`…/products/<id>/…`), extracts the product ID and appends the two buttons under the image. Because it works from the image itself — not from the page's styling classes — it keeps working through site redesigns, and it re-adds the buttons whenever the page re-renders.

## 📁 Project structure

```
├── manifest.json
├── content.js          button injection (runs on supplier.meesho.com)
├── background.js       welcome page on install
├── popup/              toolbar popup (status + how-to) and welcome page
├── icons/              16 / 48 / 128 px icons
├── store/              Chrome Web Store listing text and images
├── PRIVACY.md          privacy policy
└── ORIGINAL_content_v1.0.js   previous version, for reference
```

## 🔐 Privacy

No data is collected, stored or transmitted. The only permission is access to `https://supplier.meesho.com/*`. Full policy: [PRIVACY.md](PRIVACY.md).

## 🩺 Troubleshooting

- **No buttons** — reload the Meesho tab, wait for images to load, open a page that shows product images (Catalogs / Products).
- **Popup says "Reload this tab"** — reload the Meesho tab once after installing or updating.
- **Still stuck** — email the text shown in the popup (including *Images seen*) to the address below.

## 📬 Contact

Built by **Shubham Bhati**.

| | |
|---|---|
| 🌐 Portfolio | [shubhambhati.is-a.dev](https://shubhambhati.is-a.dev) |
| 💼 LinkedIn | [linkedin.com/in/bhatishubham](https://www.linkedin.com/in/bhatishubham) |
| 🐙 GitHub | [github.com/Shubh2-0](https://github.com/Shubh2-0) |
| ✉️ Email | [shubhambhati226@gmail.com](mailto:shubhambhati226@gmail.com) |
| 💬 WhatsApp | [+91 62321 33187](https://wa.me/916232133187) |

## ⚖️ Disclaimer

Independent tool, not affiliated with or endorsed by Meesho. "Meesho" is a trademark of its respective owner.
