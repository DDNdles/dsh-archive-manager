<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <strong>English</strong> · <a href="README.ja.md">日本語</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.pt.md">Português</a> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Archive management

A DeepSeek Harness (DSH) plugin for browsing archived conversations by project and restoring them to the sidebar. Open **Settings → Archive management**. Conversations without a workspace appear under **Ungrouped**.

<p align="center"><img src="../../docs/preview.png" alt="Archive management" width="620" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Installation and usage

Requires **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** for Desktop or Web. Building from source requires Node.js 24+.

Download the `.tgz` from Releases. Install it from the Desktop Plugins settings or run the matching command. Restart the client or Web host, then open **Settings → Archive management**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.1.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.1.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Capabilities

- Search by conversation title, ID, project name or path.
- Sort within each project by archive order.
- Restore one conversation, a whole group or the matching rows in a group.
- The page uses DSH’s native workspaces, archive state and permissions.
