<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.svg" />
  <img alt="dsh-archive-manager" src=".github/assets/hero.svg" width="100%" />
</picture>
<p>
  <a href="LICENSE"><img alt="License Apache-2.0" src="https://img.shields.io/badge/license-Apache_2.0-3A7BE0?style=flat-square&amp;labelColor=24292F" /></a>
  <a href="package.json"><img alt="Node 24+" src="https://img.shields.io/badge/node-%E2%89%A524-3A7BE0?style=flat-square&amp;labelColor=24292F" /></a>
  <a href="package.json"><img alt="DSH 0.2.2-rc.5+" src="https://img.shields.io/badge/dsh-0.2.2--rc.5%2B-3A7BE0?style=flat-square&amp;labelColor=24292F" /></a>
  <a href="https://github.com/DDNdles/dsh-archive-manager/releases"><img alt="GitHub Release" src="https://img.shields.io/github/v/release/DDNdles/dsh-archive-manager?style=flat-square&amp;color=3A7BE0&amp;labelColor=24292F" /></a>
</p>
<p>
  <img alt="DeepSeek Harness" src=".github/assets/logo-dsh.png" width="22" height="22" align="absmiddle" />
  &nbsp;<strong>DeepSeek Harness</strong>
</p>
<p>
  <strong>简体中文</strong> · <a href=".github/i18n/README.en.md">English</a> · <a href=".github/i18n/README.ja.md">日本語</a> · <a href=".github/i18n/README.de.md">Deutsch</a> · <a href=".github/i18n/README.es.md">Español</a> · <a href=".github/i18n/README.fr.md">Français</a> · <a href=".github/i18n/README.pt.md">Português</a> · <a href=".github/i18n/README.ru.md">Русский</a>
</p>
<p>
  <a href="#核心架构">01 核心架构</a> &nbsp;&nbsp;
  <a href="#安装与使用">02 安装与使用</a> &nbsp;&nbsp;
  <a href="#能力与界面">03 能力与界面</a> &nbsp;&nbsp;
  <a href="#生态联动">04 生态联动</a> &nbsp;&nbsp;
  <a href="#仓库结构">05 仓库结构</a>
</p>
</div>

面向 **DeepSeek Harness (DSH)** 的项目归档管理插件。打开 **设置 → 归档管理**，按项目分组浏览和搜索已归档会话，可单条恢复或批量恢复到原侧栏。未归属工作区的会话显示在「未分组」。

<p align="center"><img alt="归档管理设置页，含项目分组、搜索和恢复操作" src="docs/preview.zh.svg" width="100%" /></p>

<img alt="01" src=".github/assets/route-01.svg" width="100%" />

## 核心架构

| 层级 | 职责 |
| --- | --- |
| DSH 工作区 | 从宿主读取项目归属、项目顺序和归档顺序，复用宿主原生的取消归档与权限检查。 |
| DSH 会话目录 | 提供会话标题、目录和更新时间。 |
| 原生设置页 | 通过 `settings.section` 接入设置，复用 DSH 官方控件与深浅色主题。 |

<img alt="02" src=".github/assets/route-02.svg" width="100%" />

## 安装与使用

要求 **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`**，支持 Desktop 与 Web。源码构建要求 Node.js 24+。

1. 从 [Releases](https://github.com/DDNdles/dsh-archive-manager/releases) 下载 `dsh-archive-manager-0.1.2.tgz`。
2. Desktop 用户可在 **设置 → 插件** 从文件安装。也可用 DSH CLI 安装到对应的 profile。
3. 重启相应客户端或 Web Host，打开 **设置 → 归档管理**。

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

从源码验证和打包：

```bash
git clone https://github.com/DDNdles/dsh-archive-manager.git
cd dsh-archive-manager
npm ci
npm run verify
npm pack
```

<img alt="03" src=".github/assets/route-03.svg" width="100%" />

## 能力与界面

| 功能 | 操作 |
| --- | --- |
| 按项目浏览 | 每组显示项目名称、目录和会话数量。相同名称的项目保留各自的归档列表。 |
| 搜索和排序 | 搜索标题、会话 ID、项目名和路径。用「最近归档」或「最早归档」调整组内顺序。 |
| 单条和批量恢复 | 点击行尾的「恢复」，或在组标题上点击「恢复本组」。搜索时可恢复本组中符合条件的会话。 |
| 实时同步 | 设置页跟随宿主的归档改动。恢复后，DSH 按原项目归属和侧栏排序显示会话。 |

<img alt="04" src=".github/assets/route-04.svg" width="100%" />

## 生态联动

通过 DSH 侧栏归档的会话会自动出现在设置页，包括安装插件前已有的原生归档。恢复使用同一套工作区状态和权限判断。插件复用 DSH 的语言设置，提供中、英、日、德、西、法、葡、俄八种界面语言。

界面流程参考同类 DSH 插件，图标与样式沿用 DSH 原生设置。参见 [第三方声明](THIRD_PARTY_NOTICES.md)。

<img alt="05" src=".github/assets/route-05.svg" width="100%" />

## 仓库结构

```text
dsh-archive-manager/
├── src/client/   # 设置页、归档分组、搜索和恢复
├── src/host/     # DSH 插件加载入口
├── locale/       # 八种界面语言
├── docs/         # 插件详情和界面截图
├── scripts/      # 构建脚本
└── tests/        # 分组、搜索和恢复测试
```
