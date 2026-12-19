import { renderStatic } from './sections/render.js';
import { initCraft } from './sections/craft.js';
import { initNav, initReveal } from './sections/ui.js';
import { lazyPlay } from './lib/dom.js';

renderStatic();
initNav();
initCraft();
initReveal();
lazyPlay([...document.querySelectorAll('video[data-media]')]);
