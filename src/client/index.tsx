import { IconArchiveOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives';
import de from '../../locale/de.json' with { type: 'json' };
import en from '../../locale/en.json' with { type: 'json' };
import es from '../../locale/es.json' with { type: 'json' };
import fr from '../../locale/fr.json' with { type: 'json' };
import ja from '../../locale/ja.json' with { type: 'json' };
import pt from '../../locale/pt.json' with { type: 'json' };
import ru from '../../locale/ru.json' with { type: 'json' };
import zh from '../../locale/zh.json' with { type: 'json' };
import type { ClientContext } from './dsh.js';
import { ArchiveSettings } from './settings.js';
import { settingsCss } from './styles.js';

const id = 'dsh-archive-manager';
export const inject = ['locale', 'slots', 'sessions', 'workspaces', 'remoteAccess'];

export function apply(ctx: ClientContext) {
  ctx.effect(() => ctx.locale.register(id, { de, en, es, fr, ja, pt, ru, zh }));
  const t = ctx.locale.bind(id);

  ctx.effect(() => {
    const style = document.createElement('style');
    style.dataset.plugin = id;
    style.textContent = settingsCss;
    document.head.append(style);
    return () => style.remove();
  });

  ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section', id, order: 27, label: () => t('nav'), locale: id,
    inject: () => ({ ctx, t }),
  }, ArchiveSettings)));
  ctx.effect(() => ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
    name: 'settings.section.icon', id, locale: id,
  }, ({ size }: { size: number }) => <IconArchiveOutlineRegular size={size} aria-hidden />)));
}
