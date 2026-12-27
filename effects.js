// REUNION effects: fits the poem to the screen (no scrollbar) and adds fireflies.
(function () {
  const BOTTOM_SPACE = 90; // room kept free for your bottom buttons, in pixels
  const poems = new Map(); // remembers what we did to each poem box

  // Step 1: find the boxes that are set to scroll
  function findPoems() {
    document.querySelectorAll('body *').forEach(el => {
      const o = getComputedStyle(el).overflowY;
      if ((o === 'auto' || o === 'scroll') && el.textContent.trim() && !poems.has(el)) {
        el.classList.add('rv-poem');
        poems.set(el, { key: '' });
      }
    });
  }

  // Step 2: make sure every poem line is its own paragraph
  function getLines(box) {
    if (box.children.length < 2 || box.querySelector(':scope > br')) {
      const text = box.innerText.split('\n').map(t => t.trim()).filter(Boolean);
      box.replaceChildren(...text.map(t => Object.assign(document.createElement('p'), { textContent: t })));
    }
    return [...box.children];
  }

  // Step 3: find the big heading you can see, and put the poem under it
  const seen = el => el.checkVisibility({ visibilityProperty: true, opacityProperty: true });

  function findTitle() {
    const size = el => parseFloat(getComputedStyle(el).fontSize);
    return [...document.querySelectorAll('h1, h2, h3')].filter(seen)
      .sort((a, b) => size(b) - size(a))[0];
  }

  function moveTo(el, left, top) {
    el.style.setProperty('margin', '0', 'important');
    el.style.setProperty('left', left + 'px', 'important');
    el.style.setProperty('top', top + 'px', 'important');
    // correct for any parent box that shifts fixed items
    const r = el.getBoundingClientRect();
    el.style.setProperty('left', 2 * left - r.left + 'px', 'important');
    el.style.setProperty('top', 2 * top - r.top + 'px', 'important');
  }

  function place(box) {
    const title = findTitle();
    if (title) title.classList.add('rv-title');
    const t = title?.getBoundingClientRect();
    moveTo(box, t ? t.left : innerWidth * 0.09, t ? t.bottom + 16 : innerHeight * 0.3);
  }

  function placeButton(box, btn) {
    const r = box.getBoundingClientRect();
    moveTo(btn, r.left, r.bottom + 8);
  }

  // Step 4: show a "page" of lines that fits on the screen
  function showPage(box, state, start) {
    const lines = state.lines, btn = state.button;
    lines.forEach(l => l.style.display = 'none');
    btn.hidden = false;
    let end = start;
    while (end < lines.length) {
      lines[end].style.display = '';
      lines[end].style.animationDelay = (0.4 + (end - start) * 0.35) + 's';
      placeButton(box, btn);
      if (end > start && btn.getBoundingClientRect().bottom > innerHeight - BOTTOM_SPACE) {
        lines[end].style.display = 'none';
        break;
      }
      end++;
    }
    placeButton(box, btn);
    btn.hidden = start === 0 && end === lines.length;
    btn.textContent = end < lines.length ? 'Continue \u2192' : '\u21BA Read again';
    btn.onclick = () => showPage(box, state, end < lines.length ? end : 0);
  }

  function refresh() {
    findPoems();
    poems.forEach((state, box) => {
      if (!box.isConnected) { state.button?.remove(); poems.delete(box); return; }
      const visible = seen(box);
      const key = visible + '|' + innerWidth + 'x' + innerHeight + '|' + findTitle()?.textContent + '|' + box.textContent;
      if (key === state.key) return;
      if (!visible) { state.key = key; if (state.button) state.button.hidden = true; return; }
      place(box);
      state.lines = getLines(box);
      if (!state.button) {
        state.button = Object.assign(document.createElement('button'), { className: 'rv-next', type: 'button' });
        box.after(state.button);
      }
      showPage(box, state, 0);
      state.key = visible + '|' + innerWidth + 'x' + innerHeight + '|' + findTitle()?.textContent + '|' + box.textContent;
    });
  }

  function addFireflies(count) {
    for (let i = 0; i < count; i++) {
      const f = document.createElement('span');
      f.className = 'rv-firefly';
      f.style.left = Math.random() * 100 + 'vw';
      f.style.top = 30 + Math.random() * 70 + 'vh';
      f.style.animationDuration = 6 + Math.random() * 8 + 's';
      f.style.animationDelay = Math.random() * 8 + 's';
      document.body.appendChild(f);
    }
  }

  // Run now, and again whenever your own script changes the scene
  let waiting;
  const watcher = new MutationObserver(() => {
    clearTimeout(waiting);
    waiting = setTimeout(refresh, 80);
  });
  addFireflies(25);
  document.fonts.ready.then(() => {
    refresh();
    watcher.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
  });
  addEventListener('resize', refresh);
  setInterval(refresh, 500); // catches scenes that fade in
})();