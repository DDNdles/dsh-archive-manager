<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <img alt="dsh-archive-manager" src="../assets/hero-en.svg" width="100%" />
</picture>
<p><img src="../assets/logo-dsh.png" alt="DeepSeek Harness" width="22" height="22" align="absmiddle" /> &nbsp;<strong>DeepSeek Harness</strong></p>
<p><a href="../../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a> · <a href="README.de.md">Deutsch</a> · <strong>Español</strong> · <a href="README.fr.md">Français</a> · <a href="README.pt.md">Português</a> · <a href="README.ru.md">Русский</a></p>
<p><a href="../../LICENSE">Apache-2.0</a> · <a href="https://github.com/DDNdles/dsh-archive-manager/releases">Releases</a></p>
</div>

# Gestión de archivos

Un complemento de DeepSeek Harness (DSH) para consultar y buscar conversaciones archivadas por proyecto y restaurarlas en la barra lateral. Abre **Ajustes → Gestión de archivos**. Las conversaciones sin espacio de trabajo aparecen en **Sin grupo**.

<p align="center"><img src="../../docs/preview.svg" alt="Gestión de archivos" width="100%" /></p>

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Instalación y uso

Requiere **DeepSeek Harness `>=0.2.2-rc.5 <0.3.0`** en Desktop o Web. La compilación requiere Node.js 24 o posterior.

Descarga el `.tgz` desde Releases. Instálalo desde la configuración de complementos en Desktop o con el comando correspondiente. Reinicia el cliente o el servidor Web y abre **Ajustes → Gestión de archivos**.

```bash
dsh plugin --profile desktop add ./dsh-archive-manager-0.1.2.tgz
dsh plugin --profile web add ./dsh-archive-manager-0.1.2.tgz
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## Funciones

- Busca por título, ID, nombre del proyecto o ruta.
- Ordena las conversaciones de cada proyecto según el orden de archivado.
- Restaura una conversación, un grupo completo o las coincidencias de un grupo.
- La página utiliza los espacios de trabajo, el estado de archivo y los permisos nativos de DSH.
