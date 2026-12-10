<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <strong>日本語</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.pt.md">Português</a> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# アーカイブ管理

DeepSeek Harness (DSH) でアーカイブ済みの会話をプロジェクト別に表示・検索し、サイドバーに復元するプラグインです。**設定 → アーカイブ管理**を開きます。ワークスペースに属さない会話は**グループなし**に表示されます。

<p align="center"><img src="../../docs/preview.svg" alt="アーカイブ管理" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## インストールと使い方

Desktop または Web 版の **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** が必要です。ソースからのビルドには Node.js 24 以上が必要です。

Releases から `.tgz` をダウンロードし、Desktop のプラグイン設定または該当するコマンドでインストールします。クライアントまたは Web ホストを再起動し、**設定 → アーカイブ管理**を開きます。

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## 機能

- 会話のタイトル、ID、プロジェクト名、パスで検索できます。
- プロジェクト内でアーカイブの新しい順と古い順を切り替えられます。
- 会話を個別に、グループごとに、または検索結果をまとめて復元できます。
- DSH 本体のワークスペース、アーカイブ状態、アクセス権限を使用します。
