// 4공정 탭 + 난이도 토글.
import { el, $, bindVideo } from '../lib/dom.js';
import { craft, engrave } from '../data/content.js';

export function initCraft() {
  const tabs = $('#craft-tabs');
  const levelBox = $('#craft-level');
  const info = $('#craft-info');
  const video = $('#craft-video');
  const state = { step: 0, level: 'basic' };
  video.muted = true;

  const steps = [...craft.map((s) => ({ name: s.name, kind: 'craft', data: s })),
    { name: '각인', kind: 'engrave' }];

  function show() {
    const s = steps[state.step];
    const lvl = state.level;
    tabs.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-selected', String(i === state.step)));
    levelBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === lvl)));

    let name, rows;
    if (s.kind === 'craft') {
      const d = s.data;
      name = d.levels[lvl].video;
      rows = [['조작', d.control], ['판정', d.judge], [d.levels[lvl].label, d.levels[lvl].note]];
    } else {
      name = engrave[lvl];
      rows = [['각인', '제작의 마지막 단계에서 재료 특성을 무기에 새깁니다.']];
    }
    info.replaceChildren(
      el('h3', {}, `${state.step + 1}. ${s.name}`),
      el('dl', {}, rows.map(([k, v]) => [el('dt', {}, k), el('dd', {}, v)])));
    bindVideo(video, name);
    video.play().catch(() => {});
  }

  steps.forEach((s, i) => tabs.append(el('button', {
    role: 'tab', type: 'button', onclick: () => { state.step = i; show(); },
  }, el('span', {}, String(i + 1)), s.name)));
  [['basic', '견습'], ['master', '장인']].forEach(([k, label]) =>
    levelBox.append(el('button', { type: 'button', 'data-level': k, onclick: () => { state.level = k; show(); } }, label)));

  // 화면 밖에서는 일시정지
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { rootMargin: '120px' });
  io.observe(video);
  show();
}
