# 72H Survival PWA — Обновяване в GitHub и генериране на Android APK

## 1. Качване на файловете в GitHub
1. Разархивирай ZIP файла в локална папка.
2. Качи всички файлове (`index.html`, `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-192.svg`, `icon-512.svg`) в твоя GitHub репозитори и активирай **GitHub Pages** (ако вече е включено, просто презапиши файловете).
3. Изчакай 1–2 минути, докато GitHub Pages обнови сайта.

## 2. Без адресна лента (без да показва линк)
- В `manifest.json` вече е зададено `"display": "standalone"`, `"start_url": "./"` и `"scope": "./"`.
- При отваряне от началния екран или през генерирания Android пакет приложението работи в собствен прозорец без адресна лента на браузъра.

## 3. Генериране на Android APK / AAB през PWABuilder
1. Отвори `https://www.pwabuilder.com/` и въведи адреса на сайта си от GitHub Pages.
2. Натисни **Start**, след което **Package for stores** -> **Android**.
3. Изтегли архива и използвай готовия `.apk` (за директна инсталация) или `.aab` (за Google Play).
