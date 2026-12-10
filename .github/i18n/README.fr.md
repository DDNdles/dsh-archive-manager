<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <strong>Français</strong> · <a href="README.pt.md">Português</a> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Gestion des archives

Une extension DeepSeek Harness (DSH) pour consulter et rechercher les conversations archivées par projet, puis les restaurer dans la barre latérale. Ouvrez **Paramètres → Gestion des archives**. Les conversations sans espace de travail apparaissent dans **Sans groupe**.

<p align="center"><img src="../../docs/preview.svg" alt="Gestion des archives" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Installation et utilisation

Nécessite **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** pour Desktop ou Web. La compilation requiert Node.js 24 ou une version ultérieure.

Téléchargez le fichier `.tgz` depuis Releases. Installez-le dans les paramètres des extensions Desktop ou avec la commande correspondante. Redémarrez le client ou le serveur Web, puis ouvrez **Paramètres → Gestion des archives**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Fonctionnalités

- Recherchez par titre, identifiant, nom de projet ou chemin.
- Triez les conversations de chaque projet selon leur ordre d’archivage.
- Restaurez une conversation, un groupe entier ou les résultats d’un groupe.
- La page utilise les espaces de travail, l’état des archives et les autorisations de DSH.
