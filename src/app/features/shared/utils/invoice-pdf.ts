/**
 * Zero-dependency pure TypeScript PDF generator for clean text-based GST invoices.
 * Generates a valid single-page PDF 1.4 file in memory and triggers browser download.
 */
export interface InvoicePdfInput {
  hotelName: string;
  hotelAddress: string;
  hotelPhone: string;
  gstin?: string;
  billNo: string;
  table: number;
  dateStr: string;
  guestName: string;
  currency: string;
  lines: { name: string; portion: string; qty: number; price: number }[];
  subtotal: number;
  discount?: number;
  refunded?: number;
  serviceCharge?: number;
  serviceChargeRate?: number;
  taxLabel: string;
  taxRate: number;
  splitTax: boolean;
  tax: number;
  roundOff: number;
  total: number;
  paidBy?: string;
  footerNote?: string;
}

const pdfEsc = (s: string): string =>
  String(s)
    .replace(/[^\x20-\x7E]/g, (c) => (c === '₹' ? 'Rs.' : ' '))
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

const padRight = (s: string, len: number): string => (s.length >= len ? s.slice(0, len) : s + ' '.repeat(len - s.length));
const padLeft = (s: string, len: number): string => (s.length >= len ? s.slice(0, len) : ' '.repeat(len - s.length) + s);

export function downloadInvoicePdf(inv: InvoicePdfInput): void {
  const cur = inv.currency === '₹' ? 'Rs.' : (inv.currency || 'Rs.');
  const fmt = (n: number) => `${cur} ${n.toFixed(2)}`;
  const rows: string[] = [
    inv.hotelName.toUpperCase(),
    inv.hotelAddress,
    `Tel: ${inv.hotelPhone}${inv.gstin ? `  |  GSTIN: ${inv.gstin}` : ''}`,
    '----------------------------------------------------------------',
    `Bill No : ${inv.billNo}          Table : ${inv.table}`,
    `Date    : ${inv.dateStr}`,
    `Guest   : ${inv.guestName}`,
    '----------------------------------------------------------------',
    `${padRight('Item', 30)} ${padLeft('Qty', 4)} ${padLeft('Rate', 10)} ${padLeft('Amount', 12)}`,
    '----------------------------------------------------------------',
    ...inv.lines.map((l) => {
      const label = `${l.name} (${l.portion})`;
      return `${padRight(label, 30)} ${padLeft(String(l.qty), 4)} ${padLeft(l.price.toFixed(0), 10)} ${padLeft((l.price * l.qty).toFixed(2), 12)}`;
    }),
    '----------------------------------------------------------------',
    `${padRight('Sub total', 46)} ${padLeft(fmt(inv.subtotal), 12)}`,
  ];

  if (inv.discount) rows.push(`${padRight('Discount', 46)} ${padLeft(`- ${fmt(inv.discount)}`, 12)}`);
  if (inv.serviceCharge && inv.serviceCharge > 0) {
    rows.push(`${padRight(`Service Charge (${((inv.serviceChargeRate ?? 0) * 100).toFixed(1)}%)`, 46)} ${padLeft(fmt(inv.serviceCharge), 12)}`);
  }
  if (inv.splitTax) {
    const halfPct = (inv.taxRate * 50).toFixed(2).replace(/\.00$/, '');
    rows.push(`${padRight(`CGST (${halfPct}%)`, 46)} ${padLeft(fmt(inv.tax / 2), 12)}`);
    rows.push(`${padRight(`SGST (${halfPct}%)`, 46)} ${padLeft(fmt(inv.tax / 2), 12)}`);
  } else {
    rows.push(`${padRight(`${inv.taxLabel} (${(inv.taxRate * 100).toFixed(1)}%)`, 46)} ${padLeft(fmt(inv.tax), 12)}`);
  }
  rows.push(`${padRight('Round off', 46)} ${padLeft(fmt(inv.roundOff), 12)}`);
  rows.push('================================================================');
  rows.push(`${padRight(inv.paidBy ? 'AMOUNT PAID' : 'AMOUNT PAYABLE', 46)} ${padLeft(`${cur} ${inv.total.toFixed(0)}`, 12)}`);
  if (inv.paidBy) rows.push(`${padRight('Paid by', 46)} ${padLeft(inv.paidBy, 12)}`);
  if (inv.refunded) rows.push(`${padRight('Refunded', 46)} ${padLeft(fmt(inv.refunded), 12)}`);
  rows.push('----------------------------------------------------------------');
  rows.push(inv.footerNote || 'Thank you for dining with us.');

  const linesCmd = rows.map((line, i) => {
    const y = 780 - i * 14;
    if (y < 36) return '';
    return `BT /F1 ${i === 0 ? 13 : 10} Tf 40 ${y} Td (${pdfEsc(line)}) Tj ET`;
  }).filter(Boolean).join('\n');

  const objects: string[] = [];
  const addObj = (body: string) => { objects.push(body); return objects.length; };
  addObj('<< /Type /Catalog /Pages 2 0 R >>');
  addObj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>');
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');
  addObj(`<< /Length ${linesCmd.length} >>\nstream\n${linesCmd}\nendstream`);

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  objects.forEach((body, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `invoice-${inv.billNo.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
