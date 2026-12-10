<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <strong>Deutsch</strong> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.pt.md">Português</a> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Archivverwaltung

Ein Plugin für DeepSeek Harness (DSH), um archivierte Unterhaltungen nach Projekt zu durchsuchen und in der Seitenleiste wiederherzustellen. Öffne **Einstellungen → Archivverwaltung**. Unterhaltungen ohne Arbeitsbereich stehen unter **Ohne Gruppe**.

<p align="center"><img src="../../docs/preview.svg" alt="Archivverwaltung" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Installation und Verwendung

Erfordert **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** für Desktop oder Web. Für den Build aus dem Quellcode ist Node.js 24+ erforderlich.

Lade die `.tgz` unter Releases herunter. Installiere sie über die Desktop-Plugin-Einstellungen oder den passenden Befehl. Starte den Client oder Web-Host neu und öffne **Einstellungen → Archivverwaltung**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Funktionen

- Suche nach Titel, Unterhaltungs-ID, Projektname oder Pfad.
- Sortiere innerhalb jedes Projekts nach der Reihenfolge der Archivierung.
- Stelle einzelne Unterhaltungen, ganze Gruppen oder die Treffer einer Gruppe wieder her.
- Die Seite verwendet die Arbeitsbereiche, den Archivstatus und die Berechtigungen von DSH.
