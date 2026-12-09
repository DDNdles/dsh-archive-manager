import { useCallback, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  Button, IconFolderCloseRegular, IconSearchOutlineRegular, Input, SegmentedControl, Tag,
} from '@deepseek-ai/dsh-client-ui-primitives';
import { filterArchives, groupArchives, restoreArchived, type ArchiveGroup, type ArchiveOrder } from './archives.js';
import type { ArchiveServices, Source, Translator } from './dsh.js';

const restoreEndpoint = 'workspace/unarchiveSession';

function useSource<T>(source: Source<T>): T {
  const subscribe = useCallback((listener: () => void) => source.subscribe(listener), [source]);
  const snapshot = useCallback(() => source.getSnapshot(), [source]);
  return useSyncExternalStore(subscribe, snapshot);
}

interface GroupProps {
  group: ArchiveGroup;
  ctx: ArchiveServices;
  t: Translator;
  dateFormat: Intl.DateTimeFormat;
  busy: boolean;
  filtered: boolean;
  restore: (ids: readonly string[]) => void;
}

function ProjectGroup({ group, ctx, t, dateFormat, busy, filtered, restore }: GroupProps) {
  const titleId = useId();
  const { project, rows } = group;
  const sources = useMemo(() => rows.map(row => ctx.remoteAccess.source('session', row.id, restoreEndpoint)),
    [ctx, rows]);
  const subscribe = useCallback((listener: () => void) => {
    const dispose = sources.map(source => source.subscribe(listener));
    return () => dispose.forEach(unsubscribe => unsubscribe());
  }, [sources]);
  const snapshot = useCallback(() => sources.map(source => source.getSnapshot() ? '1' : '0').join(''), [sources]);
  const access = useSyncExternalStore(subscribe, snapshot);
  const restorable = rows.filter((_, index) => access[index] === '1');

  return (
    <section className="dam-project" aria-labelledby={titleId}>
      <header className="dam-project-header">
        <IconFolderCloseRegular size={18} aria-hidden />
        <div className="dam-heading">
          <h3 id={titleId}>{project?.title ?? t('ungrouped')}</h3>
          {project && <div className="dam-muted dam-ellipsize" title={project.path}>{project.path}</div>}
        </div>
        <Tag tone="quiet">{rows.length}</Tag>
        {restorable.length > 1 && (
          <Button variant="ghost" size="sm" disabled={busy} onClick={() => restore(restorable.map(row => row.id))}>
            {t(filtered ? 'restoreShown' : 'restoreGroup')}
          </Button>
        )}
      </header>
      <ul className="dam-list">
        {rows.map((row, index) => (
          <li className="dam-row" key={row.id}>
            <div className="dam-heading">
              <div className="dam-ellipsize" title={row.title}>{row.title}</div>
              {row.updatedAt && Number.isFinite(row.updatedAt) ? (
                <time className="dam-muted" dateTime={new Date(row.updatedAt).toISOString()}>
                  {t('updated', { date: dateFormat.format(row.updatedAt) })}
                </time>
              ) : row.cwd && <div className="dam-muted dam-ellipsize" title={row.cwd}>{row.cwd}</div>}
            </div>
            {access[index] === '1' && (
              <Button variant="outline" size="sm" disabled={busy}
                aria-label={t('restoreSession', { title: row.title })} onClick={() => restore([row.id])}>
                {t('restore')}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ArchiveSettings({ ctx, t }: { ctx: ArchiveServices; t: Translator }) {
  const workspace = useSource(ctx.workspaces.list);
  const sessions = useSource(ctx.sessions.list);
  const { active } = useSource(ctx.locale);
  const dateFormat = useMemo(() => new Intl.DateTimeFormat(active, { dateStyle: 'medium', timeStyle: 'short' }), [active]);
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<ArchiveOrder>('newest');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ restored: number; failed: number }>();
  const restoring = useRef(false);
  const sortId = useId();

  const { items, archivedSessionIds } = workspace;
  const groups = useMemo(() => groupArchives(items, archivedSessionIds, sessions.byId, order),
    [items, archivedSessionIds, sessions.byId, order]);
  const filtered = query.trim().length > 0;
  const ungrouped = t('ungrouped');
  const visible = useMemo(() => filtered ? filterArchives(groups, query, ungrouped) : groups,
    [filtered, groups, query, ungrouped]);

  async function restore(ids: readonly string[]) {
    if (restoring.current) return;
    restoring.current = true;
    setBusy(true);
    setResult(undefined);
    try {
      setResult(await restoreArchived(ids,
        id => ctx.workspaces.list.getSnapshot().archivedSessionIds.includes(id),
        id => ctx.remoteAccess.source('session', id, restoreEndpoint).getSnapshot(),
        id => ctx.workspaces.unarchiveSession(id),
      ));
    } finally {
      restoring.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="dam">
      <h2 className="dam-title">{t('nav')}</h2>
      <p className="dam-description">{t('description')}</p>
      {workspace.state === 'error' && <p className="dam-error" role="alert">{t('loadError')}</p>}
      {workspace.phase === 'pending' && workspace.state !== 'error' && (
        <p className="dam-empty" role="status">{t('loading')}</p>
      )}
      {workspace.phase === 'ready' && (
        <>
          <div className="dam-toolbar">
            <Input type="search" className="dam-search" aria-label={t('search')} placeholder={t('searchPlaceholder')}
              icon={<IconSearchOutlineRegular size={17} aria-hidden />} value={query}
              onChange={event => setQuery(event.currentTarget.value)} />
            <SegmentedControl id={sortId} label={t('sort')} value={order} onChange={setOrder}
              options={[{ value: 'newest', label: t('newest') }, { value: 'oldest', label: t('oldest') }]} />
          </div>
          <div aria-live="polite" aria-atomic="true">
            {busy && <p className="dam-feedback">{t('restoring')}</p>}
            {result && result.restored > 0 && <p className="dam-feedback">{t('restored', { count: result.restored })}</p>}
            {result && result.failed > 0 && <p className="dam-error">{t('restoreFailed', { count: result.failed })}</p>}
          </div>
          {visible.length === 0 && (
            <p className="dam-empty" role="status">{t(groups.length > 0 ? 'noResults' : 'empty')}</p>
          )}
          {visible.map(group => (
            <ProjectGroup key={group.project ? `project:${group.project.workspaceId}` : 'ungrouped'}
              group={group} ctx={ctx} t={t} dateFormat={dateFormat} busy={busy} filtered={filtered}
              restore={ids => void restore(ids)} />
          ))}
        </>
      )}
    </div>
  );
}
