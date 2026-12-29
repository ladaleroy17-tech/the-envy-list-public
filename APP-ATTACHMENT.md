# The Envy List — App Attachment

This code is app-ready. The website can be installed as an app (PWA) from the browser: Android/Chrome shows Install; iPhone Safari: Share > Add to Home Screen.

Files: manifest.webmanifest (app name/icons), service-worker.js (offline cache), app.js (install door + window.EnvyListApp bridge for a future native app).

Future native app: point the app WebView / Capacitor / React Native shell at this same code or the live URL https://ladaleroy17-tech.github.io/the-envy-list-public/ — no rebuild from scratch. Keep catalog numbers, gallery, shop, directories and data in this repo as the single source.
