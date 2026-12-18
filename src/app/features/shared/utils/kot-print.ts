import type { Order } from '../../customer/services/order.service';

const CSS = `
  @page { size: 80mm auto; margin: 3mm; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 72mm; font: 13px/1.35 system-ui, 'Segoe UI', 'Noto Sans Devanagari', sans-serif; color: #000; }
  .c { text-align: center; } .big { font-size: 26px; font-weight: 800; line-height: 1.2; }
  hr { border: 0; border-top: 1px dashed #000; margin: 6px 0; }
  .row { display: flex; justify-content: space-between; gap: 8px; }
  .item { display: grid; grid-template-columns: 34px 1fr; padding: 3px 0; font-size: 16px; font-weight: 700; break-inside: avoid; }
  .portion { font-weight: 500; font-size: 13px; }
  .note { border: 2px solid #000; padding: 5px 7px; font-weight: 700; font-size: 15px; overflow-wrap: anywhere; }
`;

/**
 * Kitchen slip (KOT) print: 80mm thermal roll ke liye, par normal printer par bhi chalta hai. Daam nahi chhapte.
 * Alag iframe me, taaki page ki apni print style (A4 QR cards) is par na lage. Naam / note hamesha textContent se.
 */
export function printKot(o: Order, hotelName: string, guest: string): void {
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(frame);
  const doc = frame.contentDocument!;
  const style = doc.createElement('style');
  style.textContent = CSS;
  doc.head.appendChild(style);
  doc.title = `KOT ${o.id}`;

  const add = (parent: HTMLElement, tag: string, cls: string, text = ''): HTMLElement => {
    const el = doc.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    parent.appendChild(el);
    return el;
  };
  const body = doc.body;
  add(body, 'p', 'c', hotelName);
  add(body, 'p', 'c', 'KITCHEN ORDER');
  add(body, 'p', 'c big', `TABLE ${o.table}`);
  add(body, 'hr', '');
  const top = add(body, 'div', 'row');
  add(top, 'b', '', o.id);
  add(top, 'span', '', new Date(o.createdAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit' }));
  const who = add(body, 'div', 'row');
  add(who, 'span', '', guest + (o.guest.name && o.guest.seat ? `, seat ${o.guest.seat}` : ''));
  if (o.round > 1) add(who, 'b', '', `Order ${o.round}`);
  add(body, 'hr', '');
  for (const l of o.lines) {
    const row = add(body, 'div', 'item');
    add(row, 'span', '', `${l.qty} x`);
    const name = add(row, 'span', '', l.name);
    add(name, 'div', 'portion', l.portion);
  }
  if (o.note) add(body, 'p', 'note', o.note);
  add(body, 'hr', '');
  add(body, 'p', 'c', `Total items: ${o.lines.reduce((n, l) => n + l.qty, 0)}`);

  const win = frame.contentWindow!;
  const done = (): void => { setTimeout(() => frame.remove(), 500); };
  win.addEventListener('afterprint', done);
  setTimeout(() => { win.focus(); win.print(); }, 50);
}
