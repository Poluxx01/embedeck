<div align="center">

<img src="src/assets/icon.svg" alt="" width="96" height="96">

# Embedeck

A browser extension that shows how a link will look on 15 apps before you share it.

[![Get it on the Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?style=for-the-badge&logo=chromewebstore&logoColor=white)](https://chromewebstore.google.com/detail/abdohecjfjjecbnifpdlihchclcacjpj)
[![Get it on Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/embedeck/)

[![Quality](https://github.com/Poluxx01/embedeck/actions/workflows/quality.yml/badge.svg)](https://github.com/Poluxx01/embedeck/actions/workflows/quality.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-26282c)](LICENSE)

<img src=".github/images/side-panel.webp" alt="A GitHub profile with the Embedeck panel open beside it, showing its LinkedIn card in light and dark mode" width="900">

</div>

## Features

- Previews for Facebook, X, LinkedIn, Bluesky, Mastodon, Threads, Reddit, Discord, Slack, WhatsApp, Telegram, iMessage,
  Signal, Microsoft Teams and Google, on phone, tablet and desktop, in light and dark mode.
- A list of what is wrong with the page's tags, and which apps it affects.
- An editor to try another title, description or image, then copy the tags.
- Export of any preview as an image.
- Works on `localhost`. Available in 9 languages.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/previews-dark.webp">
  <img src=".github/images/previews-light.webp" alt="Previews of the same link in several apps, light and dark side by side">
</picture>

| Issues | Editor |
| --- | --- |
| ![The list of issues found on a page, each with the apps it affects](.github/images/issues.webp) | ![The editor, with the previews updating next to it](.github/images/editing.webp) |

Most apps don't publish their exact colors and sizes, so some details are approximate. If a preview looks wrong,
[open an issue](https://github.com/Poluxx01/embedeck/issues) with a screenshot.

## Install

- Chrome, Brave, Edge (126+): [Chrome Web Store](https://chromewebstore.google.com/detail/abdohecjfjjecbnifpdlihchclcacjpj).
- Firefox (142+): [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/embedeck/).

Open the panel with the icon or <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>.

### From source

You need [Bun](https://bun.sh) 1.4.4.

```sh
bun install --frozen-lockfile
bun run build           # .output/chrome-mv3
bun run build:firefox   # .output/firefox-mv3
```

- Chrome, Brave, Edge: turn on developer mode on the extensions page, then "Load unpacked".
- Firefox: "Load Temporary Add-on" on `about:debugging#/runtime/this-firefox`.

## Development

```sh
bun run dev         # browser with the extension, reloaded on change
bun run error       # types and lint
bun run test        # unit tests
bun run test:e2e    # needs `bunx playwright install chromium` once
bun run storybook
```

## Privacy

No account, no server, no tracking. See the [privacy policy](PRIVACY.md).

## License

[MIT](LICENSE). App names and logos belong to their owners, who are not affiliated with this project.
