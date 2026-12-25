<p align="center"><img src="logo.png" alt="Tryone Digital Labs" width="220"></p>

# WhatsApp Link and Message Generator

Create a click-to-chat link, QR code and website button.

**Live tool:** https://tryonedigitallabsind.github.io/whatsapp-link-and-message-generator/

[![CI](https://github.com/tryonedigitallabsind/whatsapp-link-and-message-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/tryonedigitallabsind/whatsapp-link-and-message-generator/actions) ![license](https://img.shields.io/badge/license-MIT-green)

![Desktop screenshot](docs/screenshot-desktop.png)

## Features

- Templates in English, Hindi, Bengali and Nepali, and your own saved templates
- Indian number clean-up (+91, leading 0, spaces)
- QR as PNG or SVG, ready HTML button

## Privacy

Everything runs in your browser. No sign-up, no tracking and no server: what you type is not uploaded. A Content Security Policy blocks the page from making network connections.

## Known limitations

- It does not send messages, and does not check that a number is on WhatsApp.
- No bulk messaging.
- Translations have not been reviewed by a professional translator.
- Not affiliated with or endorsed by WhatsApp or Meta.

## Run it yourself

No build step. Download the repository and open `index.html`, or host the folder on any static web host.

## Develop

```bash
npm install
npm test                                  # unit tests
npx playwright install chromium && npm run e2e   # browser tests
```

`core.js` holds the logic, `app.js` the page behaviour, `style.css` the design.

## About

Built by [Tryone Digital Labs](https://www.tryonedigitallabsind.com/), Siliguri, West Bengal.

## License

MIT, see [LICENSE](LICENSE). The QR library (`qrcode.js`, Kazuhiko Arase, MIT) keeps its own licence header.
