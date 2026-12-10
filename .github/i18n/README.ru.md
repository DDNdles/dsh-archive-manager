<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.pt.md">Português</a> · <strong>Русский</strong></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Управление архивом

Плагин DeepSeek Harness (DSH) для просмотра и поиска архивных бесед по проектам с восстановлением в боковую панель. Откройте **Настройки → Управление архивом**. Беседы без рабочего пространства находятся в разделе **Без группы**.

<p align="center"><img src="../../docs/preview.svg" alt="Управление архивом" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Установка и использование

Требуется **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** для Desktop или Web. Для сборки из исходников нужен Node.js 24 или новее.

Скачайте `.tgz` в Releases. Установите его через настройки плагинов Desktop или подходящей командой. Перезапустите клиент или веб-сервер и откройте **Настройки → Управление архивом**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Возможности

- Поиск по названию беседы, идентификатору, названию проекта или пути.
- Сортировка внутри каждого проекта по порядку архивации.
- Восстановление отдельной беседы, целой группы или результатов поиска в группе.
- Страница использует рабочие области, состояние архива и права доступа DSH.
