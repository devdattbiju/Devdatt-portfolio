import mount from './word-highlight.js';
import * as lib from './lib.js';
for (const root of document.querySelectorAll('[data-moment="word-highlight"]')) {
  mount(root, {}, lib);
}
