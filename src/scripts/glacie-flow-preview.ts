const assetPath = '/images/glacie-flow/';
const reminderOptions = ['None', 'On expiration day', '1 day before', '1 week before', '1 month before'];
const filterOptions = ['All', 'Not in use', 'Expiring soon'] as const;
type Filter = typeof filterOptions[number];
type Product = {
  brand: string;
  name: string;
  photo: string;
  inUse: boolean;
  opened: string;
  months: number;
  expiration: string;
  reminder: string;
};

const demoDate = Date.UTC(2026, 9, 20);
const products: Product[] = [
  { brand: 'Laneige', name: 'Lip Sleeping Mask Ex', photo: 'laneige-mask', inUse: true, opened: '2026-09-12', months: 6, expiration: '2028-01-01', reminder: 'None' },
  { brand: 'Kiehl’s', name: 'Dark Spot Serum', photo: 'kiehls-serum', inUse: true, opened: '2026-09-20', months: 12, expiration: '2028-08-15', reminder: 'None' },
  { brand: 'SK-II', name: 'Facial Cleansing Oil', photo: 'skii-oil', inUse: false, opened: '', months: 12, expiration: '2028-01-26', reminder: 'None' },
  { brand: 'Kiehl’s', name: 'Calendula Serum Cream', photo: 'kiehls-cream', inUse: true, opened: '2026-01-01', months: 12, expiration: '2028-09-17', reminder: 'None' },
  { brand: 'SK-II', name: 'Facial Cleanser', photo: 'skii-cleanser', inUse: false, opened: '', months: 18, expiration: '2028-03-03', reminder: 'None' },
  { brand: 'Estée Lauder', name: 'Night Repair Serum', photo: 'estee-serum', inUse: true, opened: '2026-08-01', months: 12, expiration: '2028-07-01', reminder: 'None' },
  { brand: 'Laneige', name: 'Lip Sleeping Mask Ex', photo: 'laneige-mask', inUse: false, opened: '', months: 6, expiration: '2027-03-13', reminder: 'None' },
  { brand: 'Kiehl’s', name: 'Dark Spot Serum', photo: 'kiehls-serum', inUse: true, opened: '2026-08-08', months: 12, expiration: '2027-09-30', reminder: 'None' },
].map(product => ({ ...product, photo: assetPath + product.photo + '.png' }));

function expirationDate(product: Product) {
  const printed = Date.parse(product.expiration);
  if (!product.inUse || !product.opened) return printed;
  const pao = new Date(product.opened);
  const day = pao.getUTCDate();
  pao.setUTCDate(1);
  pao.setUTCMonth(pao.getUTCMonth() + product.months);
  const monthEnd = new Date(Date.UTC(pao.getUTCFullYear(), pao.getUTCMonth() + 1, 0)).getUTCDate();
  pao.setUTCDate(Math.min(day, monthEnd));
  return Math.min(printed, pao.getTime());
}

const daysRemaining = (product: Product) => Math.round((expirationDate(product) - demoDate) / 86400000);
const displayDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const inventoryArtwork = [
  [0, 40, 200], [1, 230, 200], [2, 40, 388], [3, 230, 388],
  [4, 40, 576], [5, 230, 576], [6, 40, 216, 'expiring.png'],
] as const;
const expiryBadge = (product: Product) => {
  const days = daysRemaining(product);
  return days >= 0 && days <= 180 ? days : null;
};

export function createGlacieFlowPreview(phone: HTMLElement, onNavigate: (step: string) => void) {
  const image = phone.querySelector<HTMLImageElement>('[data-flow-image]')!;
  const controls = phone.querySelector<HTMLElement>('[data-glacie-controls]')!;
  const inventory = products.map(product => ({ ...product }));
  let screen = '';
  let filter: Filter = 'All';
  let query = '';
  let selected = inventory[3];
  let draft: Product;
  let inventoryScroll = 0;
  let detailStep = 'details';

  function navigate(step: string, focus = true) {
    onNavigate(step);
    show(step, focus);
  }

  function hotspot(label: string, bounds: [number, number, number, number], action: () => void) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'glacie-hotspot';
    button.setAttribute('aria-label', label);
    const [x, y, w, h] = bounds;
    Object.assign(button.style, {
      left: `${x / 450 * 100}%`,
      top: `${y / 920 * 100}%`,
      width: `${w / 450 * 100}%`,
      height: `${h / 920 * 100}%`,
    });
    button.addEventListener('click', action);
    controls.append(button);
    return button;
  }

  function setBackground(file: string, label: string) {
    if (!image.src.endsWith('/' + file)) image.src = assetPath + file;
    phone.setAttribute('aria-label', `Glacié ${label}`);
  }

  function renderInventory() {
    controls.innerHTML = `
      <div class="glacie-inventory">
        <div class="glacie-count" aria-live="polite"></div>
        <div class="glacie-filters" role="group" aria-label="Filter products"></div>
        <div class="glacie-results">
          <div class="glacie-products" aria-label="Inventory products"></div>
        </div>
      </div>
      <input class="glacie-search" type="search" aria-label="Search by name" placeholder="Search" autocomplete="off">
    `;
    const view = controls.querySelector<HTMLElement>('.glacie-inventory')!;
    const count = view.querySelector('.glacie-count')!;
    const filters = controls.querySelector('.glacie-filters')!;
    const grid = controls.querySelector<HTMLElement>('.glacie-products')!;
    const search = controls.querySelector<HTMLInputElement>('.glacie-search')!;
    setBackground('main-page.png', 'Inventory');
    search.value = query;

    function renderProducts() {
      const searchTerm = query.trim().toLocaleLowerCase();
      const visible = inventory.filter(product => {
        if (filter === 'Not in use' && product.inUse) return false;
        if (filter === 'Expiring soon' && (daysRemaining(product) < 0 || daysRemaining(product) > 180)) return false;
        return `${product.brand} ${product.name}`.toLocaleLowerCase().includes(searchTerm);
      });
      count.textContent = `${visible.length} ${visible.length === 1 ? 'item' : 'items'}`;
      grid.replaceChildren(...visible.map(product => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'glacie-product';
        const badgeDays = expiryBadge(product);
        const artwork = inventoryArtwork.find(([index]) => {
          const reference = products[index];
          return product.brand === reference.brand && product.name === reference.name
            && product.photo === reference.photo && badgeDays === expiryBadge(reference);
        });
        if (artwork) {
          const [, x, y, file = 'main-page.png'] = artwork;
          card.setAttribute('data-artwork', '');
          card.style.setProperty('--card-art', `url('${assetPath + file}')`);
          card.style.setProperty('--card-art-x', `${-x / 4.5}cqw`);
          card.style.setProperty('--card-art-y', `${-y / 4.5}cqw`);
        }
        const photo = document.createElement('img');
        photo.src = product.photo;
        photo.alt = '';
        const label = document.createElement('span');
        label.textContent = product.brand;
        const name = document.createElement('strong');
        name.textContent = product.name;
        label.append(name);
        card.append(photo, label);
        if (badgeDays !== null) {
          const badge = document.createElement('small');
          badge.textContent = `${badgeDays} d left`;
          card.append(badge);
        }
        card.addEventListener('click', () => {
          inventoryScroll = grid.scrollTop;
          selected = product;
          navigate('details');
        });
        return card;
      }));
      if (!visible.length) grid.textContent = 'No products found';
    }
    for (const option of filterOptions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option;
      button.setAttribute('aria-pressed', String(filter === option));
      button.addEventListener('click', () => {
        filter = option;
        for (const chip of filters.querySelectorAll('button')) {
          chip.setAttribute('aria-pressed', String(chip === button));
        }
        grid.scrollTop = 0;
        renderProducts();
        onNavigate(option === 'All' ? 'inventory' : 'filter');
      });
      filters.append(button);
    }
    search.addEventListener('focus', () => onNavigate('search'));
    search.addEventListener('input', () => {
      query = search.value;
      grid.scrollTop = 0;
      renderProducts();
    });
    renderProducts();
    grid.scrollTop = inventoryScroll;
    const open = (step: string) => {
      inventoryScroll = grid.scrollTop;
      navigate(step);
    };
    hotspot('Open Playground', [47, 831, 46, 47], () => open('playground'));
    hotspot('Add product', [354, 831, 48, 48], () => open('add'));
  }

  function renderDetails(showReminder = false) {
    setBackground('product-detail.png', 'Product Details');
    controls.innerHTML = `
      <div class="glacie-detail">
        <div class="glacie-detail-name"><span></span><strong></strong><small></small></div>
        <img class="glacie-detail-photo" alt="">
        <div class="glacie-expiry">
          <div><strong data-status></strong><strong data-days></strong></div>
          <progress max="100" aria-label="Shelf life remaining"></progress>
        </div>
        <dl>
          <div><dt>Opened date</dt><dd data-opened></dd></div>
          <div><dt>PAO</dt><dd data-pao></dd></div>
          <div><dt>Expiration date</dt><dd data-expiration></dd></div>
        </dl>
        <label class="glacie-reminder">Set Reminder<select aria-label="Set Reminder"></select></label>
      </div>
    `;
    const days = daysRemaining(selected);
    const details = controls.querySelector<HTMLElement>('.glacie-detail')!;
    const reference = products[3];
    details.toggleAttribute('data-export',
      selected.brand === reference.brand && selected.name === reference.name && selected.photo === reference.photo
      && selected.inUse === reference.inUse && selected.opened === reference.opened
      && selected.months === reference.months && expirationDate(selected) === expirationDate(reference));
    details.querySelector('.glacie-detail-name span')!.textContent = selected.brand;
    details.querySelector('.glacie-detail-name strong')!.textContent = selected.name;
    details.querySelector('.glacie-detail-name small')!.textContent = selected.inUse ? 'In use' : 'Not in use';
    details.querySelector<HTMLImageElement>('.glacie-detail-photo')!.src = selected.photo;
    details.querySelector('[data-status]')!.textContent = days < 0 ? 'Expired' : 'Good to use';
    details.querySelector('[data-days]')!.textContent = days < 0 ? `${Math.abs(days)} days overdue` : days === 0 ? 'Expires today' : `${days} days remaining`;
    details.querySelector('progress')!.value = Math.max(0, Math.min(100, days / (selected.months * 30.44) * 100));
    details.querySelector('[data-opened]')!.textContent = selected.opened ? displayDate.format(Date.parse(selected.opened)) : '—';
    details.querySelector('[data-pao]')!.textContent = `${selected.months} months`;
    details.querySelector('[data-expiration]')!.textContent = displayDate.format(expirationDate(selected));
    const reminder = details.querySelector('select')!;
    reminder.replaceChildren(...reminderOptions.map(option => new Option(option, option)));
    reminder.value = selected.reminder;
    reminder.toggleAttribute('data-default', reminder.value === 'None');
    reminder.addEventListener('focus', () => onNavigate('reminder'));
    reminder.addEventListener('change', () => {
      selected.reminder = reminder.value;
      reminder.toggleAttribute('data-default', reminder.value === 'None');
      onNavigate('reminder-time');
    });
    hotspot('Back to inventory', [32, 77, 60, 60], resumeInventory);
    hotspot('Edit product', [330, 77, 88, 60], () => navigate('edit'));
    if (showReminder) reminder.focus({ preventScroll: true });
  }

  function renderForm(editing: boolean, focusField: string) {
    setBackground(editing ? 'edit.png' : 'add-product.png', editing ? 'Edit Product' : 'Add Product');
    controls.innerHTML = `
      <form class="glacie-form" id="glacie-product-form">
        <div class="glacie-photo-choice">
          <div><img alt="Product photo" hidden></div>
          <button type="button" aria-expanded="false">Change Photo</button>
          <div class="glacie-photo-menu" hidden>
            <button type="button" data-sample>Use sample photo</button>
            <label>Choose photo<input type="file" accept="image/*" aria-label="Choose product photo"></label>
          </div>
        </div>
        <fieldset>
          <legend>Identity</legend>
          <input name="brand" aria-label="Brand" placeholder="Brand" required maxlength="35">
          <input name="name" aria-label="Product Name" placeholder="Product Name" required maxlength="55">
        </fieldset>
        <fieldset>
          <legend>Usage</legend>
          <label>Currently in Use <input name="inUse" type="checkbox" role="switch"></label>
          <label>Date Opened <input name="opened" type="date"></label>
        </fieldset>
        <fieldset>
          <legend>Expiration</legend>
          <label>Period After Opening (PAO) <select name="months" aria-label="Period After Opening"></select></label>
          <label>Printed Expiration Date <input name="expiration" type="date" required></label>
        </fieldset>
        <output class="glacie-form-message" aria-live="polite"></output>
      </form>
    `;
    const form = controls.querySelector('form')!;
    const fields = form.elements;
    const brand = fields.namedItem('brand') as HTMLInputElement;
    const name = fields.namedItem('name') as HTMLInputElement;
    const inUse = fields.namedItem('inUse') as HTMLInputElement;
    const opened = fields.namedItem('opened') as HTMLInputElement;
    const months = fields.namedItem('months') as HTMLSelectElement;
    const expiration = fields.namedItem('expiration') as HTMLInputElement;
    const message = form.querySelector('output')!;
    brand.value = draft.brand;
    name.value = draft.name;
    inUse.checked = draft.inUse;
    opened.value = draft.opened;
    opened.required = draft.inUse;
    months.replaceChildren(...[1, 3, 6, 9, 12, 18, 24, 36].map(value => new Option(`${value} months`, String(value))));
    months.value = String(draft.months);
    expiration.value = draft.expiration;
    const photo = form.querySelector('img')!;
    const photoToggle = form.querySelector<HTMLButtonElement>('.glacie-photo-choice > button')!;
    const menu = form.querySelector<HTMLElement>('.glacie-photo-menu')!;
    function refreshPhoto() {
      photo.hidden = !draft.photo;
      if (draft.photo) photo.src = draft.photo;
    }
    function toggleMenu(open: boolean) {
      menu.hidden = !open;
      photoToggle.setAttribute('aria-expanded', String(open));
    }
    refreshPhoto();
    photoToggle.addEventListener('click', () => {
      toggleMenu(menu.hidden);
      if (!menu.hidden && !editing) onNavigate('photo');
    });
    menu.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      toggleMenu(false);
      photoToggle.focus();
    });
    menu.querySelector('[data-sample]')!.addEventListener('click', () => {
      draft.photo = products[3].photo;
      refreshPhoto();
      toggleMenu(false);
      photoToggle.focus({ preventScroll: true });
    });
    const file = menu.querySelector('input')!;
    file.addEventListener('change', () => {
      const chosen = file.files?.[0];
      if (!chosen?.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        if (!form.isConnected || typeof reader.result !== 'string') return;
        draft.photo = reader.result;
        refreshPhoto();
        toggleMenu(false);
        photoToggle.focus({ preventScroll: true });
      });
      reader.readAsDataURL(chosen);
    });
    inUse.addEventListener('change', () => { opened.required = inUse.checked; });
    form.addEventListener('focusin', (event) => {
      if (event.target === brand || event.target === name) onNavigate(editing ? 'edit-details' : 'add-details');
    });
    form.addEventListener('input', () => {
      Object.assign(draft, {
        brand: brand.value, name: name.value, inUse: inUse.checked,
        opened: opened.value, months: Number(months.value), expiration: expiration.value,
      });
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!draft.photo || !brand.value.trim() || !name.value.trim()) {
        message.textContent = !draft.photo ? 'Add a product photo to save.' : 'Enter a brand and product name.';
        if (!draft.photo) photoToggle.focus();
        else if (!brand.value.trim()) brand.focus();
        else name.focus();
        return;
      }
      Object.assign(draft, {
        brand: brand.value.trim(), name: name.value.trim(), inUse: inUse.checked,
        opened: opened.value, months: Number(months.value), expiration: expiration.value,
      });
      if (editing) {
        Object.assign(selected, draft);
        navigate('save-changes');
      } else {
        inventory.unshift(draft);
        filter = 'All';
        query = '';
        inventoryScroll = 0;
        navigate('save');
      }
    });
    hotspot('Cancel', [33, 91, 110, 64], editing ? () => navigate(detailStep) : resumeInventory);
    hotspot(editing ? 'Save changes' : 'Save product', [322, 91, 95, 64], () => form.requestSubmit());
    if (focusField === 'photo') {
      toggleMenu(true);
      photoToggle.focus({ preventScroll: true });
    }
    if (focusField === 'add-details' || focusField === 'edit-details') brand.focus({ preventScroll: true });
  }

  function resumeInventory() {
    onNavigate(query ? 'search' : filter !== 'All' ? 'filter' : 'inventory');
    renderInventory();
    phone.focus({ preventScroll: true });
    screen = 'inventory';
  }

  function show(step: string, focus = false) {
    const next = ['add', 'photo', 'add-details'].includes(step) ? 'add'
      : ['edit', 'edit-details'].includes(step) ? 'edit'
      : ['details', 'reminder', 'reminder-time', 'save-changes', 'return-details'].includes(step) ? 'details'
      : step === 'playground' ? 'playground'
      : 'inventory';
    controls.replaceChildren();
    if (next === 'add' || next === 'edit') {
      if (screen !== next) {
        draft = next === 'edit' ? { ...selected } : {
          brand: '', name: '', photo: '', inUse: false, opened: '', months: 12, expiration: '', reminder: 'None',
        };
      }
      renderForm(next === 'edit', step);
    } else if (next === 'details') {
      detailStep = step;
      renderDetails(step === 'reminder');
    } else if (next === 'playground') {
      setBackground('welcome-page.png', 'Playground');
      hotspot('Close Playground', [29, 77, 59, 60], () => navigate('return-inventory'));
    } else {
      if (step === 'inventory' || step === 'save') {
        filter = 'All';
        query = '';
        inventoryScroll = 0;
      }
      if (step === 'find' || step === 'filter') filter = 'Expiring soon';
      if (step === 'search') filter = 'All';
      renderInventory();
      if (step === 'search') controls.querySelector('input')?.focus({ preventScroll: true });
    }
    if (focus) phone.focus({ preventScroll: true });
    screen = next;
  }

  return { show };
}
