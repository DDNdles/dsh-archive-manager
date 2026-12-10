![Project-grouped archive browsing in Settings leading to in-place sidebar restoration](preview.svg)

## Highlights

- **Project-grouped archive browser**: Open **Settings → Archive management** to inspect archived conversations grouped in native DSH workspace order with project title, path, and archive count; same-name projects at different paths stay separate, while unattached chats collect under **Ungrouped**.
- **Multi-field live search & ordering**: Filter instantly by conversation title, session ID, project name, workspace path, or working directory (case- and width-normalized), and switch per-group ordering between **Newest archived** and **Oldest archived**.
- **Single, filtered, and group restore**: Restore one conversation, an entire project group, or only the filtered matches in a group via DSH's native `unarchiveSession` and `remoteAccess` permission checks—returning each conversation to its original project and sidebar order.
- **Zero-intrusion native UI & i18n**: Adds zero custom session events and zero extra sidebar pages; built with `@deepseek-ai/dsh-client-ui-primitives` for automatic light/dark theme parity, immediate visibility of pre-existing archives, and 8 built-in interface locales.
