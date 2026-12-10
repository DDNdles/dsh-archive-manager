<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <strong>Português</strong> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Gerenciamento de arquivos

Um plugin do DeepSeek Harness (DSH) para consultar e pesquisar conversas arquivadas por projeto e restaurá-las na barra lateral. Abra **Configurações → Gerenciamento de arquivos**. Conversas sem espaço de trabalho aparecem em **Sem grupo**.

<p align="center"><img src="../../docs/preview.svg" alt="Gerenciamento de arquivos" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Instalação e uso

Requer **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** no Desktop ou na Web. A compilação exige Node.js 24 ou superior.

Baixe o `.tgz` em Releases. Instale-o pelas configurações de plugins do Desktop ou com o comando correspondente. Reinicie o aplicativo ou o servidor Web e abra **Configurações → Gerenciamento de arquivos**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Recursos

- Busque por título, ID da conversa, nome do projeto ou caminho.
- Ordene as conversas de cada projeto pela ordem de arquivamento.
- Restaure uma conversa, um grupo inteiro ou os resultados de um grupo.
- A página usa os espaços de trabalho, o estado de arquivamento e as permissões nativas do DSH.
