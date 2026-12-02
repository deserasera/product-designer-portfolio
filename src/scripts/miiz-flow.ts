import type { FlowStep } from '../data/miiz-flow';
import type { JourneyStory } from '../data/miiz-journey';

type ScreenPack = Record<string, string>;
type Visit = { id: string; replay: boolean };
export function initMiizFlow() {
  const root = document.querySelector<HTMLElement>('[data-miiz-flow]');
  if (!root || root.dataset.initialised) return;
  root.dataset.initialised = 'true';
  const data = JSON.parse(root.querySelector('[data-miiz-data]')!.textContent!) as { steps: FlowStep[]; phases: { title: string; main: string[] }[]; screens: ScreenPack; stories: Record<string, JourneyStory>; actionLabels: Record<string, string>; screenNames: Record<string, string> };
  const byId = new Map(data.steps.map(s => [s.id, s]));
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const preview = find('[data-flow-preview]');
  const photo = find<HTMLImageElement>('[data-screen-image]');
  const placeholder = find('[data-screen-placeholder]');
  const back = find<HTMLButtonElement>('[data-history-back]');
  const forward = find<HTMLButtonElement>('[data-history-forward]');
  const picker = find<HTMLDetailsElement>('[data-screen-picker]');
  const pickerTrigger = picker.querySelector<HTMLElement>('summary')!;
  const pickerMenu = find('[data-screen-menu]');
  const otherScreens = find<HTMLDetailsElement>('[data-other-screens]');
  const title = find('#mf-preview-title');
  let current = '';
  let visit: Visit = { id: '', replay: false };
  const history: Visit[] = [], future: Visit[] = [];
  const lastVisit = new Map<number, Visit>();
  let localScreens: ScreenPack = {};
  const editing = new URLSearchParams(location.search).get('editFlow') === '1';
  find('[data-editor]').hidden = !editing;
  find('[data-slot-controls]').hidden = !editing;

  function setImage(step: FlowStep) {
    const src = localScreens[step.id] || data.screens[step.id];
    photo.hidden = !src;
    placeholder.hidden = !!src;
    if (src) photo.src = src; else photo.removeAttribute('src');
    photo.alt = `${step.title} — ${step.role === 'VM' ? 'visual merchandiser' : 'retail staff'} screen`;
    find('[data-slot-title]').textContent = step.title;
    find('[data-slot-filename]').textContent = `Slot: ${step.id}.png`;
    find<HTMLButtonElement>('[data-remove-screen]').hidden = !localScreens[step.id];
  }
  photo.addEventListener('error', () => {
    photo.hidden = true; placeholder.hidden = false;
    find('[data-slot-status]').textContent = 'This screen could not load. Add a replacement screenshot.';
  });
  function renderScreenPicker(step: FlowStep) {
    picker.open = false;
    otherScreens.open = false;
    find('[data-current-screen]').textContent = data.screenNames[step.id] || step.title;
    const main = data.phases[step.phase].main;
    const other = data.steps.filter(item => item.phase === step.phase && !main.includes(item.id)).map(item => item.id);
    const render = (selector: string, ids: string[]) => {
      const group = find(selector); group.replaceChildren();
      ids.forEach(id => {
        const button = document.createElement('button');
        button.type = 'button'; button.dataset.jumpScreen = id;
        button.textContent = data.screenNames[id] || byId.get(id)!.title;
        if (id === step.id) button.setAttribute('aria-current', 'page');
        group.append(button);
      });
    };
    render('[data-main-screens]', main);
    render('[data-other-options]', other);
    otherScreens.hidden = other.length === 0;
  }
  function openStep(id: string, record = true, replay = false) {
    const step = byId.get(id);
    if (!step) return;
    const moveFocus = preview.contains(document.activeElement) && !picker.contains(document.activeElement);
    if (record && current && (current !== id || visit.replay !== replay)) {
      history.push({ ...visit }); future.length = 0;
    }
    current = id; visit = { id, replay }; lastVisit.set(step.phase, { ...visit });
    root!.dataset.currentStep = id;
    root!.querySelectorAll<HTMLButtonElement>('[data-phase]').forEach(b => {
      if (Number(b.dataset.phase) === step.phase) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    renderScreenPicker(step);
    const story = data.stories[id];
    title.textContent = story?.heading || step.title;
    find('[data-story-subheadline]').textContent = replay ? 'Three updated photos return to Miranda; replay the same feedback process.' : (story?.subheadline || step.description);
    find('[data-planned]').hidden = !step.planned;
    find('[data-slot-status]').textContent = '';
    setImage(step);
    const actions = find('[data-dialog-actions]');
    actions.replaceChildren();
    const choices = step.id === 'rs-stores' ? [...step.actions].reverse() : step.actions;
    for (const action of choices) {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.target = action.target;
      button.dataset.kind = step.id === 'rs-stores' ? (action.target === 'capture' ? 'action' : 'branch') : (action.kind || 'action');
      const label = document.createElement('span'); label.textContent = data.actionLabels[action.label] || action.label.replace(' (checkmark)', ''); button.append(label);
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS(svg.namespaceURI, 'path'); path.setAttribute('d', 'M4 12h15m-6-6 6 6-6 6'); svg.append(path); button.append(svg);
      button.addEventListener('click', () => openStep(action.target, true, id === 'retakes-submitted' && action.target === 'feedback'));
      actions.append(button);
    }
    const figma = find<HTMLAnchorElement>('[data-figma-link]');
    figma.hidden = !step.figma;
    if (step.figma) figma.href = `https://www.figma.com/design/0WniDZy5pyfjJIwIknfHWa/Hi-Fi-CH7?node-id=${step.figma.replace(':', '-')}`;
    back.disabled = history.length === 0;
    forward.disabled = future.length === 0;
    if (moveFocus) title.focus({ preventScroll: true });
  }
  root.querySelectorAll<HTMLButtonElement>('[data-phase]').forEach(b => b.addEventListener('click', () => {
    const index = Number(b.dataset.phase);
    const destination = lastVisit.get(index) || { id: data.phases[index].main[0], replay: false };
    openStep(destination.id, true, destination.replay);
  }));
  pickerMenu.addEventListener('click', event => {
    const target = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-jump-screen]');
    if (!target) return;
    openStep(target.dataset.jumpScreen!);
    pickerTrigger.focus({ preventScroll: true });
  });
  picker.addEventListener('toggle', () => {
    if (!picker.open) return;
    // Optional pages stay collapsed until requested, including when one is current.
    otherScreens.open = false;
    pickerMenu.scrollTop = 0;
    const space = window.innerHeight - pickerMenu.getBoundingClientRect().top - 16;
    pickerMenu.style.maxHeight = `${Math.max(120, Math.min(440, space))}px`;
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault(); picker.open = false; pickerTrigger.focus({ preventScroll: true });
    }
  });
  document.addEventListener('pointerdown', event => {
    if (picker.open && !picker.contains(event.target as Node)) picker.open = false;
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget as Node)) picker.open = false;
  });
  back.addEventListener('click', () => {
    const previous = history.pop();
    if (previous) { future.push({ ...visit }); openStep(previous.id, false, previous.replay); }
  });
  forward.addEventListener('click', () => {
    const next = future.pop();
    if (next) { history.push({ ...visit }); openStep(next.id, false, next.replay); }
  });
  find('[data-start-flow]').addEventListener('click', e => {
    e.preventDefault(); history.length = 0; future.length = 0; lastVisit.clear();
    openStep('vm-empty', false);
    find('.mf-stages').scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  openStep(data.phases[0].main[0], false);

  if (!editing) return;
  const dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('miiz-flow-screens', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('packs');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Screen storage is blocked. Close other editor tabs and reload.'));
  });
  async function persist(pack: ScreenPack) {
    const db = await dbPromise;
    return new Promise<void>((resolve, reject) => {
      const tx = db.transaction('packs', 'readwrite');
      tx.objectStore('packs').put(pack, 'screens');
      tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error);
    });
  }
  const loaded = dbPromise.then(db => new Promise<void>((resolve, reject) => {
    const tx = db.transaction('packs', 'readonly'); const request = tx.objectStore('packs').get('screens');
    request.onsuccess = () => { localScreens = request.result || {}; if (current) setImage(byId.get(current)!); resolve(); };
    request.onerror = () => reject(request.error);
  })).catch(() => { find('[data-editor-status]').textContent = 'Browser storage is unavailable. You can preview screens temporarily and export a backup before leaving.'; });
  const validImage = (value: unknown): value is string => typeof value === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=\r\n]+$/.test(value) && value.length <= 17_000_000;
  async function save(pack: ScreenPack) {
    localScreens = pack;

    if (current) setImage(byId.get(current)!);
    try { await persist(pack); return 'Saved in this browser only. Export a screen pack to keep or install it.'; }
    catch { return 'Preview loaded, but browser storage failed. Export your screen pack before leaving.'; }
  }
  find<HTMLInputElement>('[data-upload-screen]').addEventListener('change', async e => {
    const input = e.currentTarget as HTMLInputElement; const file = input.files?.[0]; const id = current;
    input.value = ''; if (!file || !id) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 12 * 1024 * 1024) { find('[data-slot-status]').textContent = 'Choose a PNG, JPG, or WebP screenshot smaller than 12 MB.'; return; }
    try {
      const imageData = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result as string); reader.onerror = () => reject(reader.error); reader.readAsDataURL(file); });
      if (!validImage(imageData)) throw new Error('Unsupported screenshot.');
      await loaded;
      const message = await save({ ...localScreens, [id]: imageData });
      if (current === id) find('[data-slot-status]').textContent = message;
    } catch { find('[data-slot-status]').textContent = 'Could not read this file. Try another screenshot.'; }
  });
  find('[data-remove-screen]').addEventListener('click', async () => {
    await loaded; const copy = { ...localScreens }; delete copy[current];
    const message = await save(copy); find('[data-slot-status]').textContent = message;
  });
  find('[data-export-screens]').addEventListener('click', async () => {
    await loaded;
    if (!Object.keys(localScreens).length) { find('[data-editor-status]').textContent = 'Add a screenshot to a step first, then export your pack.'; return; }
    const blob = new Blob([JSON.stringify({ version: 1, project: 'miiz', screens: localScreens })], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'miiz-flow-screens.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    find('[data-editor-status]').textContent = `Exported ${Object.keys(localScreens).length} screens. This backup does not publish changes to the website.`;
  });
  find<HTMLInputElement>('[data-import-screens]').addEventListener('change', async e => {
    const input = e.currentTarget as HTMLInputElement; const file = input.files?.[0]; input.value = ''; if (!file) return;
    try {
      if (file.size > 100 * 1024 * 1024) throw new Error('Pack too large.');
      const pack = JSON.parse(await file.text());
      if (pack.version !== 1 || pack.project !== 'miiz' || !pack.screens || Array.isArray(pack.screens)) throw new Error('Invalid pack.');
      const entries = Object.entries(pack.screens);
      if (!entries.length || entries.some(([id, image]) => !byId.has(id) || !validImage(image))) throw new Error('Invalid screens.');
      await loaded;
      const message = await save({ ...localScreens, ...Object.fromEntries(entries) } as ScreenPack);
      find('[data-editor-status]').textContent = `Imported ${entries.length} screens. ${message}`;
    } catch { find('[data-editor-status]').textContent = 'Could not import this pack. Choose a MiiZ screen pack exported from this editor (under 100 MB).'; }
  });
}
