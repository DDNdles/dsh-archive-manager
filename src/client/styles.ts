export const settingsCss = `
.dam {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 24px;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 1.5;
}
.dam-title { margin: 0; font-size: 18px; font-weight: 600; }
.dam-description, .dam-feedback, .dam-error { margin: 0; }
.dam-description, .dam-muted, .dam-empty, .dam-feedback { color: var(--dsw-alias-label-secondary); }
.dam-error { color: var(--dsw-alias-state-error-primary); }
.dam-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 4px 0; }
.dam-search { flex: 1 1 220px; min-width: 0; }
.dam-project {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
}
.dam-project-header, .dam-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
.dam-project-header { flex-wrap: wrap; background: var(--dsw-alias-bg-module-platform); }
.dam-project-header > svg { flex: none; }
.dam-heading { flex: 1; min-width: 0; }
.dam-project-header h3 { font-size: 14px; font-weight: 600; margin: 0; overflow-wrap: anywhere; }
.dam-muted { font-size: 12px; }
.dam-ellipsize { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dam-list { list-style: none; margin: 0; padding: 0; }
.dam-row { border-top: 1px solid var(--dsw-alias-border-l2); }
.dam-row > button { flex: none; }
.dam-empty { padding: 20px 10px; text-align: center; margin: 0; }
`;
