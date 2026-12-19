// 데이터 → 정적 섹션(카드, 표, 목록) 렌더링.
import { el, $ } from '../lib/dom.js';
import * as c from '../data/content.js';

const mount = (sel, ...nodes) => $(sel).append(...nodes.flat(Infinity));

export function renderStatic() {
  mount('#concept-cards', c.concept.map((x) =>
    el('article', { class: 'card reveal' },
      el('div', { class: 'card__icon', 'aria-hidden': 'true' }, x.icon),
      el('h3', {}, x.title), el('p', {}, x.body))));

  mount('#loop-steps', c.loopSteps.map((s) =>
    el('li', {}, el('strong', {}, s.title), el('span', {}, s.body))));

  mount('#trade-cards', c.tradeCards.map((x) =>
    el('article', { class: 'card card--media reveal' },
      el('video', { 'data-media': x.video, muted: '', loop: '', playsinline: '', preload: 'none', 'aria-label': x.title }),
      el('div', { class: 'card__body' }, el('h3', {}, x.title), el('p', {}, x.body)))));

  const t = c.reviewTable;
  mount('#review-table',
    el('thead', {}, el('tr', {}, t.head.map((h) => el('th', { scope: 'col' }, h)))),
    el('tbody', {}, t.rows.map(([k, ...v]) =>
      el('tr', {}, el('th', { scope: 'row' }, k), v.map((x) => el('td', {}, x))))));

  mount('#endings', c.endings.map((e, i) =>
    el('div', { class: 'ending' }, el('span', { class: 'ending__no' }, `ENDING ${i + 1}`), el('h3', {}, e.name), el('p', {}, e.body))));

  mount('#gallery-grid', c.gallery.map((g) =>
    el('figure', { class: 'frame frame--tile reveal' },
      el('video', { 'data-media': g.video, muted: '', loop: '', playsinline: '', preload: 'none', 'aria-label': g.title }),
      el('figcaption', {}, el('strong', {}, g.title), ' ', g.caption))));

  mount('#spec', c.spec.map(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
  mount('#cast', c.cast.map((p) =>
    el('li', {}, el('strong', {}, p.name), el('span', {}, p.role), el('em', {}, p.story))));
  mount('#credit-list', c.credits.map(([a, b, l]) =>
    el('li', {}, el('strong', {}, a), el('span', {}, b), el('code', {}, l))));
}
