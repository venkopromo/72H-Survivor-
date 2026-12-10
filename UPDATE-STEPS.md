# 72H Survival PWA — v3 (28 European Languages Edition)

# Обновяване на GitHub репозиторито (72H-Survival-) за премахване на адресната лента

1. Вземи готовия `assetlinks.json` отвътре в сваления от PWABuilder архив **`72H-Survival-Android.zip`** (той вече съдържа точния ти `sha256_cert_fingerprints` за `io.github.venkopromo.twa`).
2. Качи този файл в репозиторито си на път **`.well-known/assetlinks.json`** (а не в корена, където беше досега).
3. Увери се, че файлът **`.nojekyll`** стои в корена на репозиторито, за да не се игнорира папката `.well-known` от GitHub Pages.
4. Качи обновените уеб файлове (`index.html`, `manifest.json`, `sw.js` и иконите) в корена на репозиторито.
5. Изчакай 1–2 минути за GitHub Pages, след което изчисти кеша на **72H Survival** (и Chrome) в настройките на телефона и отвори приложението.
