import { describe, it, expect } from 'vitest';
import '../src/index';
import { showToast, fromIso } from '../src/index';

async function make(html: string) {
  const host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  const el = host.firstElementChild as HTMLElement & Record<string, any>;
  await el.updateComplete;
  return el;
}

describe('registration', () => {
  it('registers all six elements', () => {
    for (const tag of [
      'ac-button',
      'ac-text-field',
      'ac-checkbox',
      'ac-toggle',
      'ac-badge',
      'ac-alert',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });
});

describe('ac-checkbox', () => {
  it('toggles and fires change', async () => {
    const el = await make('<ac-checkbox>Accept</ac-checkbox>');
    let got: boolean | null = null;
    el.addEventListener('change', () => (got = el.checked));
    el.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(got).toBe(true);
  });
  it('does not toggle when disabled', async () => {
    const el = await make('<ac-checkbox disabled>Accept</ac-checkbox>');
    el.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBeFalsy();
  });
});

describe('ac-toggle', () => {
  it('uses the switch role and flips', async () => {
    const el = await make('<ac-toggle></ac-toggle>');
    const input = el.shadowRoot!.querySelector('input')!;
    expect(input.getAttribute('role')).toBe('switch');
    input.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
  });
});

describe('ac-text-field', () => {
  it('reports typed values', async () => {
    const el = await make('<ac-text-field label="Name"></ac-text-field>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'Ana';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(el.value).toBe('Ana');
  });
});

describe('ac-alert', () => {
  it('fires ac-close when dismissed', async () => {
    const el = await make('<ac-alert status="error" heading="Oops" dismissible>Text</ac-alert>');
    let closed = false;
    el.addEventListener('ac-close', () => (closed = true));
    el.shadowRoot!.querySelector('button')!.click();
    expect(closed).toBe(true);
  });
});

describe('ac-button', () => {
  it('reflects disabled on the inner button', async () => {
    const el = await make('<ac-button disabled>Save</ac-button>');
    expect(el.shadowRoot!.querySelector('button')!.disabled).toBe(true);
  });
});

describe('batch 1 elements', () => {
  it('registers them', () => {
    for (const tag of [
      'ac-text-area',
      'ac-search-field',
      'ac-number-stepper',
      'ac-chip',
      'ac-chip-input',
      'ac-radio',
      'ac-radio-group',
      'ac-select',
      'ac-option',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });

  it('ac-text-area keeps its value', async () => {
    const el = await make('<ac-text-area label="Notes" value="hi"></ac-text-area>');
    const ta = el.shadowRoot!.querySelector('textarea')!;
    expect(ta.value).toBe('hi');
    ta.value = 'hello';
    ta.dispatchEvent(new Event('input'));
    expect(el.value).toBe('hello');
  });

  it('ac-search-field clears and fires search', async () => {
    const el = await make('<ac-search-field value="abc"></ac-search-field>');
    let searched = '';
    el.addEventListener('search', (e) => (searched = (e as CustomEvent).detail));
    el.shadowRoot!.querySelector('input')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter' }),
    );
    expect(searched).toBe('abc');
    (el.shadowRoot!.querySelector('.clear') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.value).toBe('');
  });

  it('ac-number-stepper steps within its limits', async () => {
    const el = await make('<ac-number-stepper min="0" max="2" value="1"></ac-number-stepper>');
    const [minus, plus] = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('button');
    plus!.click();
    await el.updateComplete;
    expect(el.value).toBe(2);
    expect(plus!.disabled).toBe(true);
    minus!.click();
    minus!.click();
    await el.updateComplete;
    expect(el.value).toBe(0);
  });

  it('ac-chip fires remove', async () => {
    const el = await make('<ac-chip removable>Tag</ac-chip>');
    let n = 0;
    el.addEventListener('remove', () => n++);
    (el.shadowRoot!.querySelector('.close') as HTMLButtonElement).click();
    expect(n).toBe(1);
  });

  it('ac-chip-input adds with Enter and removes with Backspace', async () => {
    const el = await make('<ac-chip-input></ac-chip-input>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'one';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }));
    await el.updateComplete;
    expect(el.value).toEqual(['one']);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));
    await el.updateComplete;
    expect(el.value).toEqual([]);
  });

  it('ac-radio-group selects one and moves with arrow keys', async () => {
    const el = await make(
      '<ac-radio-group label="Plan" value="a"><ac-radio value="a">A</ac-radio><ac-radio value="b">B</ac-radio></ac-radio-group>',
    );
    await el.updateComplete;
    const [a, b] = [...el.querySelectorAll('ac-radio')] as any[];
    expect(a.checked).toBe(true);
    expect(b.checked).toBe(false);
    a.shadowRoot!.querySelector('input')!.focus();
    el.shadowRoot!.querySelector('.items')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }),
    );
    expect(el.value).toBe('b');
  });

  it('ac-select opens, picks and closes', async () => {
    const el = await make(
      '<ac-select label="Fruit"><ac-option value="a">Apple</ac-option><ac-option value="p">Pear</ac-option></ac-select>',
    );
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.box') as HTMLElement).click();
    await el.updateComplete;
    const options = el.shadowRoot!.querySelectorAll<HTMLElement>('[role=option]');
    expect(options.length).toBe(2);
    options[1]!.click();
    await el.updateComplete;
    expect(el.value).toBe('p');
    expect(el.shadowRoot!.querySelector('[role=listbox]')).toBeNull();
  });

  it('ac-select with multiple keeps several picks', async () => {
    const el = await make(
      '<ac-select multiple><ac-option value="a">Apple</ac-option><ac-option value="p">Pear</ac-option></ac-select>',
    );
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.box') as HTMLElement).click();
    await el.updateComplete;
    for (const o of el.shadowRoot!.querySelectorAll<HTMLElement>('[role=option]')) o.click();
    await el.updateComplete;
    expect(el.value).toEqual(['a', 'p']);
  });
});

describe('batch 2 elements', () => {
  it('registers them', () => {
    for (const tag of [
      'ac-tabs',
      'ac-tab',
      'ac-tab-panel',
      'ac-breadcrumbs',
      'ac-sidebar',
      'ac-sidebar-toggle',
      'ac-sidebar-item',
      'ac-sidebar-menu-item',
      'ac-sidebar-sub-menu',
      'ac-sidebar-sub-item',
      'ac-table',
      'ac-table-toolbar',
      'ac-pagination',
      'ac-carousel-banner',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });

  it('ac-tabs selects the first tab and switches panels', async () => {
    const el = await make(
      '<ac-tabs><ac-tab value="a">A</ac-tab><ac-tab value="b">B</ac-tab><ac-tab-panel value="a">One</ac-tab-panel><ac-tab-panel value="b">Two</ac-tab-panel></ac-tabs>',
    );
    await el.updateComplete;
    const [a, b] = [...el.querySelectorAll('ac-tab')] as any[];
    const [pa, pb] = [...el.querySelectorAll('ac-tab-panel')] as any[];
    expect(el.value).toBe('a');
    expect(pa.hidden).toBe(false);
    expect(pb.hidden).toBe(true);
    let changed = '';
    el.addEventListener('change', () => (changed = el.value));
    b.shadowRoot.querySelector('button').click();
    await el.updateComplete;
    expect(changed).toBe('b');
    expect(b.selected).toBe(true);
    expect(pa.hidden).toBe(true);
    expect(a.selected).toBe(false);
  });

  it('ac-tabs moves with arrow keys', async () => {
    const el = await make(
      '<ac-tabs><ac-tab value="a">A</ac-tab><ac-tab value="b">B</ac-tab></ac-tabs>',
    );
    await el.updateComplete;
    const a = el.querySelector('ac-tab') as any;
    a.focus();
    el.shadowRoot!.querySelector('.list')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }),
    );
    expect(el.value).toBe('b');
  });

  it('ac-breadcrumbs folds the middle and unfolds', async () => {
    const el = await make('<ac-breadcrumbs max-items="3"></ac-breadcrumbs>');
    el.items = [
      { label: 'Home', href: '/' },
      { label: 'A', href: '/a' },
      { label: 'B', href: '/b' },
      { label: 'C', href: '/c' },
      { label: 'Now' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('li').length).toBe(4);
    (el.shadowRoot!.querySelector('.more') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('li').length).toBe(5);
    expect(el.shadowRoot!.querySelector('[aria-current=page]')!.textContent).toContain('Now');
  });

  it('ac-sidebar tells its items whether it is open', async () => {
    const el = await make(
      '<ac-sidebar><ac-sidebar-item label="Home"></ac-sidebar-item></ac-sidebar>',
    );
    await el.updateComplete;
    const item = el.querySelector('ac-sidebar-item') as any;
    expect(item.open).toBe(true);
    el.open = false;
    await el.updateComplete;
    expect(item.open).toBe(false);
  });

  it('ac-table sorts, selects and shows rows', async () => {
    const el = await make('<ac-table selectable></ac-table>');
    el.columns = [
      { key: 'name', header: 'Name', sortable: true },
      { key: 'age', header: 'Age' },
    ];
    el.rows = [
      { id: '1', name: 'Ada', age: 36 },
      { id: '2', name: 'Alan', age: 41 },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('tbody tr').length).toBe(2);
    let sort: any = 'none';
    el.addEventListener('sort-change', (e: any) => (sort = e.detail));
    (el.shadowRoot!.querySelector('.sort') as HTMLButtonElement).click();
    expect(sort).toEqual({ key: 'name', direction: 'asc' });
    let ids: string[] = [];
    el.addEventListener('selection-change', (e: any) => (ids = e.detail));
    (el.shadowRoot!.querySelectorAll('tbody input')[1] as HTMLInputElement).click();
    expect(ids).toEqual(['2']);
  });

  it('ac-table-toolbar shows the selected count', async () => {
    const el = await make(
      '<ac-table-toolbar results-text="2 results" selected-count="3"></ac-table-toolbar>',
    );
    expect(el.shadowRoot!.textContent).toContain('3 results selected');
  });

  it('ac-pagination changes page and disables the ends', async () => {
    const el = await make('<ac-pagination page="1" page-count="3"></ac-pagination>');
    const prev = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.pageButton')[0]!;
    expect(prev.disabled).toBe(true);
    let got = 0;
    el.addEventListener('page-change', (e: any) => (got = e.detail));
    (el.shadowRoot!.querySelector('[aria-label="Page 3"]') as HTMLButtonElement).click();
    expect(got).toBe(3);
  });

  it('ac-carousel-banner jumps with its bars', async () => {
    const el = await make(
      '<ac-carousel-banner autoplay="false"><div>1</div><div>2</div></ac-carousel-banner>',
    );
    el.autoplay = false;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const bars = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.bar');
    expect(bars.length).toBe(2);
    bars[1]!.click();
    await el.updateComplete;
    expect(el.index).toBe(1);
    expect(el.children[0]!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('batch 3', () => {
  it('ac-tooltip shows on focus and hides with Escape', async () => {
    const el = await make('<ac-tooltip content="Save" delay="0"><button>Go</button></ac-tooltip>');
    el.dispatchEvent(new Event('focusin'));
    await new Promise((r) => setTimeout(r, 5));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="tooltip"]')).toBeTruthy();
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="tooltip"]')).toBeFalsy();
    expect(el.getAttribute('aria-description')).toBe('Save');
  });

  it('ac-toast closes with its icon and can be kept', async () => {
    const el = await make('<ac-toast status="success" closable>Saved</ac-toast>');
    el.addEventListener('close', (e: Event) => e.preventDefault(), { once: true });
    el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!.click();
    expect(el.isConnected).toBe(true);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!.click();
    expect(el.isConnected).toBe(false);
  });

  it('showToast adds a toast to the page', () => {
    const t = showToast({ message: 'Hello', duration: 0 });
    expect(t.parentElement?.localName).toBe('ac-toast-region');
    expect(t.textContent).toBe('Hello');
    t.dismiss();
  });

  it('ac-drawer opens, labels itself and closes with Escape', async () => {
    const el = await make('<ac-drawer open heading="Filters"><p>Body</p></ac-drawer>');
    const panel = el.shadowRoot!.querySelector('[role="dialog"]')!;
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toBe('Filters');
    panel.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeFalsy();
  });

  it('ac-button-dropdown opens, selects and closes', async () => {
    const el = await make(
      `<ac-button-dropdown items='[{"value":"a","label":"Alpha"},{"value":"b","label":"Beta"}]'>Actions</ac-button-dropdown>`,
    );
    el.shadowRoot!.querySelector<HTMLElement>('ac-button')!.click();
    await el.updateComplete;
    const items = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
    expect(items.length).toBe(2);
    let got = '';
    el.addEventListener('select', (e: any) => (got = e.detail.value));
    items[1]!.click();
    await el.updateComplete;
    expect(got).toBe('b');
    expect(el.shadowRoot!.querySelector('[role="menu"]')).toBeFalsy();
  });

  it('ac-date-picker picks a date and changes month', async () => {
    const el = await make('<ac-date-picker value="2025-03-05"></ac-date-picker>');
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toContain('March 2025');
    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Next month"]')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toContain('April 2025');
    let changed = 0;
    el.addEventListener('change', () => changed++);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="10 April 2025"]')!.click();
    await el.updateComplete;
    expect(el.value).toBe('2025-04-10');
    expect(changed).toBe(1);
    expect(fromIso('2025-02-31')).toBe(null);
  });

  it('ac-date-field reads typed dates and shows the picked one', async () => {
    const el = await make('<ac-date-field label="Start"></ac-date-field>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = '05/03/2025';
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;
    expect(el.value).toBe('2025-03-05');
    input.value = '31/02/2025';
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;
    expect(el.value).toBe('2025-03-05');
  });

  it('ac-file-upload reports files and removals', async () => {
    const el = await make('<ac-file-upload multiple></ac-file-upload>');
    el.files = [{ id: '1', name: 'a.pdf', sizeLabel: '1 MB', status: 'uploaded' }];
    await el.updateComplete;
    let removed = '';
    el.addEventListener('remove', (e: any) => (removed = e.detail.file.id));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.remove')!.click();
    expect(removed).toBe('1');
    let n = 0;
    el.addEventListener('files-selected', (e: any) => (n = e.detail.files.length));
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('.native')!;
    Object.defineProperty(input, 'files', { value: [new File(['x'], 'b.png')] });
    input.dispatchEvent(new Event('change'));
    expect(n).toBe(1);
  });

  it('ac-country-select lists countries with flags', async () => {
    const el = await make('<ac-country-select value="IN"></ac-country-select>');
    const sel = el.shadowRoot!.querySelector('ac-select') as HTMLElement & Record<string, any>;
    await sel.updateComplete;
    expect(sel.querySelectorAll('ac-option').length).toBeGreaterThan(10);
    expect(sel.querySelector('ac-option[value="IN"]')!.getAttribute('leading')).toContain(
      'data:image',
    );
  });

  it('ac-phone-input changes country and keeps the number', async () => {
    const el = await make('<ac-phone-input country="IN"></ac-phone-input>');
    el.shadowRoot!.querySelector<HTMLButtonElement>('.code')!.click();
    await el.updateComplete;
    const opts = el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]');
    let got = '';
    el.addEventListener('country-change', () => (got = el.country));
    [...opts].find((o) => o.textContent!.includes('Japan'))!.click();
    await el.updateComplete;
    expect(got).toBe('JP');
    expect(el.shadowRoot!.querySelector('.code')!.textContent).toContain('+81');
  });
});

describe('batch 4', () => {
  it('ac-select opens nested options with their caret', async () => {
    const el = await make(
      '<ac-select label="Area"><ac-option value="design">Design<ac-option value="ux">UX</ac-option></ac-option><ac-option value="ship">Ship</ac-option></ac-select>',
    );
    await new Promise((r) => setTimeout(r, 0));
    el.shadowRoot!.querySelector<HTMLElement>('.box')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('[role="option"]').length).toBe(2);
    expect(el.shadowRoot!.querySelector('[role="option"]')!.textContent).toContain('Design');
    el.shadowRoot!.querySelector<HTMLButtonElement>('.fold')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('[role="option"]').length).toBe(3);
    (el.shadowRoot!.querySelectorAll('[role="option"]')[1] as HTMLElement).click();
    await el.updateComplete;
    expect(el.value).toBe('ux');
  });

  it('ac-chip-dropdown shows the chosen label', async () => {
    const el = await make(
      `<ac-chip-dropdown items='[{"value":"a","label":"Alpha"},{"value":"b","label":"Beta"}]'>Status</ac-chip-dropdown>`,
    );
    el.shadowRoot!.querySelector<HTMLButtonElement>('.chip')!.click();
    await el.updateComplete;
    let got = '';
    el.addEventListener('change', () => (got = el.value));
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[1]!.click();
    await el.updateComplete;
    expect(got).toBe('b');
    expect(el.shadowRoot!.querySelector('.chip')!.textContent).toContain('Beta');
  });

  it('ac-checkbox-dropdown toggles and reports menu picks', async () => {
    const el = await make(
      `<ac-checkbox-dropdown items='[{"value":"all","label":"Select all"}]'></ac-checkbox-dropdown>`,
    );
    let picked = '';
    el.addEventListener('select', (e: any) => (picked = e.detail.value));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.mini')!.click();
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('[role="menuitem"]')!.click();
    expect(picked).toBe('all');
    const cb = el.shadowRoot!.querySelector('ac-checkbox') as HTMLElement & Record<string, any>;
    await cb.updateComplete;
    cb.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
  });

  it('ac-advanced-search searches with the chosen category', async () => {
    const el = await make(
      `<ac-advanced-search category="name" categories='[{"value":"name","label":"Name"},{"value":"mail","label":"Email"}]'></ac-advanced-search>`,
    );
    el.shadowRoot!.querySelector<HTMLButtonElement>('.category')!.click();
    await el.updateComplete;
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[1]!.click();
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'ada';
    input.dispatchEvent(new Event('input'));
    let got: any = null;
    el.addEventListener('search', (e: any) => (got = e.detail));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.go')!.click();
    expect(got).toEqual({ value: 'ada', category: 'mail' });
  });

  it('ac-column-visibility switches columns', async () => {
    const el = await make('<ac-column-visibility open></ac-column-visibility>');
    el.columns = [
      { id: 'a', label: 'Name' },
      { id: 'b', label: 'Role' },
    ];
    el.visible = ['a', 'b'];
    await el.updateComplete;
    let got: string[] = [];
    el.addEventListener('change', (e: any) => (got = e.detail.visible));
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.foot button')[0]!.click();
    expect(got).toEqual([]);
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.foot button')[1]!.click();
    expect(got).toEqual(['a', 'b']);
  });

  it('ac-avatar makes initials and ac-indicator-badge shows a count', async () => {
    const a = await make('<ac-avatar name="Ada Lovelace"></ac-avatar>');
    expect(a.shadowRoot!.textContent).toContain('AL');
    const b = await make('<ac-indicator-badge count="7"></ac-indicator-badge>');
    expect(b.shadowRoot!.textContent).toContain('7');
    const t = await make('<ac-table-image images="a.png,b.png"></ac-table-image>');
    expect(t.shadowRoot!.textContent).toContain('+1');
  });
});
