# Какво да качиш в GitHub, за да НЯМА адресна лента (URL bar)

## 1. Най-важните файлове за скриване на адресната лента:
1. **`.well-known/assetlinks.json`**
   - Този файл вече е генериран с твоя истински SHA-256 отпечатък вътре в архива **`72H-Survival-Android.zip`** (който току-що свали от PWABuilder)!
   - Отвори `72H-Survival-Android.zip`, намери файла `assetlinks.json` вътре и го качи в папка **`.well-known/`** в корена на твоя GitHub репозитори (или копирай SHA-256 кода му в приложения тук `.well-known/assetlinks.json`).
2. **`.nojekyll`** (празен файл в корена на репозиторито)
   - Задължителен за GitHub Pages! Без `.nojekyll`, GitHub понякога игнорира папки, започващи с точка като `.well-known`, и Android не може да провери `assetlinks.json`.
3. **Уеб файловете на PWA приложението** (от предишния ZIP):
   - `index.html`
   - `manifest.json` (с `"display": "standalone"`, `"start_url": "./"`, `"scope": "./"`)
   - `sw.js`
   - `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-192.svg`, `icon-512.svg`

## 2. Трябва ли да качиш и `.apk` файла в GitHub?
- **НЕ е задължително** за работата на приложението или за скриването на адресната лента.
- **КАЧИ го (по желание) само ако искаш директен линк за сваляне** (например `https://venkopromo.github.io/твоето-репо/72H-Survival.apk`), за да го пращаш на други хора или да го теглиш лесно без Google Play.

## 3. Проверка дали всичко работи без адресна лента:
1. Качи `.well-known/assetlinks.json` и `.nojekyll` в GitHub и изчакай 1-2 минути.
2. Отвори в браузъра: `https://venkopromo.github.io/<име-на-репо>/.well-known/assetlinks.json` — трябва да видиш JSON текста.
3. Инсталирай `.apk` файла на телефона — при стартиране адресната лента горе ще изчезне напълно.
