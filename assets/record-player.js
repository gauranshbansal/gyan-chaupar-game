(() => {
  'use strict';

  const player = document.querySelector('#recordPlayer');
  if (!player) return;
  const library = player.querySelector('.record-library');
  const transport = player.querySelector('.record-transport');
  const panel = player.querySelector('.record-panel');
  const collections = [...panel.querySelectorAll('[data-collection]')];
  const list = panel.querySelector('.record-tracks');
  const volume = panel.querySelector('.record-volume input');
  const status = panel.querySelector('.record-status');
  const audio = player.querySelector('audio');
  const recordsPath = new URL('./records/', document.currentScript.src);
  const useHover = matchMedia('(hover: hover) and (pointer: fine)');
  const storageKey = 'gyan-chaupar:record-player';

  const records = [
    { id: 'moon-on-the-board', title: 'Moon on the Board', collection: 'midnight', seconds: 69 },
    { id: 'indigo-rungs', title: 'Indigo Rungs', collection: 'midnight', seconds: 64 },
    { id: 'courtyard-steps', title: 'Courtyard Steps', collection: 'lamplight', seconds: 58 },
    { id: 'the-brass-lamp', title: 'The Brass Lamp', collection: 'lamplight', seconds: 63 },
    { id: 'lacquer-and-smoke', title: 'Lacquer & Smoke', collection: 'ember', seconds: 71 },
    { id: 'serpents-wake', title: 'Serpent’s Wake', collection: 'ember', seconds: 66 }
  ];
  const collectionByTheme = {
    'midnight-indigo': 'midnight',
    'lamp-lit-sandstone': 'lamplight',
    'oxblood-lacquer': 'ember'
  };

  function readSettings() {
    try {
      return JSON.parse(localStorage.getItem(storageKey));
    } catch {
      return null;
    }
  }

  const saved = readSettings();
  const currentTheme = document.documentElement.dataset.theme;
  const defaultCollection = collectionByTheme[currentTheme] || 'lamplight';
  let selected = records.find(record => saved?.theme === currentTheme && record.id === saved?.record) ||
    records.find(record => record.collection === defaultCollection);
  let request = 0;
  let closeTimer;
  let pinned = false;

  volume.value = Number.isFinite(saved?.volume) ? Math.round(saved.volume * 100) : 62;
  audio.volume = Number(volume.value) / 100;

  function saveSettings() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        theme: document.documentElement.dataset.theme,
        record: selected.id,
        volume: Number(volume.value) / 100
      }));
    } catch {
      // The current visit can still play music with browser storage disabled.
    }
  }

  function announce(message, error = false) {
    status.textContent = message;
    status.classList.toggle('is-error', error);
  }

  function updateControls() {
    const action = audio.paused ? 'Play' : 'Pause';
    transport.textContent = action;
    transport.setAttribute('aria-label', `${action} ${selected.title}`);
    list.querySelectorAll('button').forEach(button => {
      const record = records.find(item => item.id === button.value);
      const isSelected = record === selected;
      button.setAttribute('aria-pressed', String(isSelected));
      button.setAttribute('aria-label', `${isSelected ? action : 'Play'} ${record.title}`);
    });
  }

  async function toggle(record) {
    const ticket = ++request;
    if (record === selected && !audio.paused) {
      audio.pause();
      return;
    }
    if (record !== selected || !audio.getAttribute('src') || audio.error) {
      player.dataset.playing = 'false';
      selected = record;
      audio.src = new URL(`${selected.id}.mp3?v=2`, recordsPath).href;
      saveSettings();
    }
    announce(`Loading ${selected.title}`);
    try {
      const playback = audio.play();
      updateControls();
      await playback;
    } catch (error) {
      if (ticket !== request || error.name === 'AbortError') return;
      announce(`Couldn’t play ${selected.title}. Try pressing Play again.`, true);
      updateControls();
    }
  }

  function showCollection(collection) {
    collections.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.collection === collection));
    });
    list.replaceChildren();
    records.filter(record => record.collection === collection).forEach(record => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      const title = document.createElement('span');
      const duration = document.createElement('small');
      button.type = 'button';
      button.className = 'record-track';
      button.value = record.id;
      title.textContent = record.title;
      duration.textContent = `${Math.floor(record.seconds / 60)}:${String(record.seconds % 60).padStart(2, '0')}`;
      button.append(title, duration);
      button.addEventListener('click', () => { void toggle(record); });
      row.append(button);
      list.append(row);
    });
    updateControls();
  }

  function showLibrary(open) {
    clearTimeout(closeTimer);
    panel.hidden = !open;
    library.setAttribute('aria-expanded', String(open));
    if (!open) pinned = false;
  }

  library.addEventListener('click', event => {
    if (!useHover.matches || event.detail === 0) {
      showLibrary(panel.hidden);
    } else if (pinned) {
      showLibrary(false);
    } else {
      pinned = true;
      showLibrary(true);
    }
  });
  library.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && useHover.matches) showLibrary(true);
  });
  player.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  player.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || pinned || panel.contains(document.activeElement)) return;
    closeTimer = setTimeout(() => showLibrary(false), 160);
  });
  player.addEventListener('focusout', event => {
    if (!player.contains(event.relatedTarget)) showLibrary(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!player.contains(event.target)) showLibrary(false);
  });
  player.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.hidden) return;
    event.preventDefault();
    event.stopPropagation();
    library.focus();
    showLibrary(false);
  });
  volume.addEventListener('keydown', event => {
    if (event.key.startsWith('Arrow')) event.stopPropagation();
  });

  collections.forEach(button => {
    button.addEventListener('click', () => showCollection(button.dataset.collection));
  });
  transport.addEventListener('click', () => { void toggle(selected); });
  volume.addEventListener('input', () => {
    audio.volume = Number(volume.value) / 100;
    saveSettings();
  });
  audio.addEventListener('playing', () => {
    player.dataset.playing = 'true';
    announce(`Playing ${selected.title}`);
    updateControls();
  });
  audio.addEventListener('waiting', () => { player.dataset.playing = 'false'; });
  audio.addEventListener('pause', () => {
    player.dataset.playing = 'false';
    if (audio.paused && !audio.error) announce(`Paused ${selected.title}`);
    updateControls();
  });
  audio.addEventListener('error', () => {
    player.dataset.playing = 'false';
    announce(`Couldn’t load ${selected.title}. Try a different record.`, true);
    updateControls();
  });

  showCollection(selected.collection);
  player.hidden = false;
})();
