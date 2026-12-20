export interface DayReport {
  /** Pehla din (ek din ki report me wahi din) */
  date: string;
  /** Aakhri din */
  to: string;
  days: number;
  today: string;
  timezone: string;
  generatedAt: string;
  summary: {
    sales: number; refunds: number; netSales: number; discount: number; previousSales: number; changePct: number | null;
    bills: number; averageBill: number;
    subtotal: number; serviceCharge: number; tax: number;
    orders: number; guests: number; itemsSold: number;
    unpaidOrders: number; unpaidAmount: number;
    cancelledOrders: number; cancelledAmount: number;
  };
  payments: { code: string; name: string; bills: number; sales: number; refunds: number; net: number }[];
  hourly: { hour: number; sales: number; bills: number; orders: number }[];
  daily: { date: string; sales: number; refunds: number; net: number; bills: number; orders: number }[];
  dishes: { name: string; portion: string; veg: boolean; qty: number; sales: number }[];
  categories: { name: string; qty: number; sales: number }[];
  tables: { table: number; bills: number; sales: number }[];
  staff: { name: string; bills: number; sales: number }[];
  feedback: {
    dishRatings: number;
    averageDishRating: number | null;
    complaints: { id: number; customer: string; category: string; rating: number | null; message: string; status: string; at: string }[];
  };
  bills: {
    billNo: string; paidAt: string; table: number; guest: string; method: string; staff: string; orders: string[];
    subtotal: number; discount: number; discountReason: string; serviceCharge: number; tax: number; total: number;
  }[];
  refunds: { billNo: string; at: string; amount: number; method: string; reason: string; staff: string }[];
  cancelledBills: { billNo: string; paidAt: string; table: number; total: number; reason: string; note: string }[];
  orders: {
    id: string; createdAt: string; table: number; guest: string; items: string; amount: number;
    stage: string; payment: 'paid' | 'unpaid' | 'cancelled'; cancelReason: string;
  }[];
}

/** '2026-03-01', -1 -> '2026-02-28' */
export const shiftDay = (day: string, by: number): string => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + by);
  return d.toISOString().slice(0, 10);
};

export const hourLabel = (hour: number): string => `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`;

type Cell = string | number;

/** Guest ka naam "=HYPERLINK(...)" jaisa ho to Excel use formula na samjhe */
const csvCell = (v: Cell): string => {
  if (typeof v === 'number') return String(v);
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

/** "2026-12-18" ya "2026-12-01 to 2026-12-18 (18 days)" */
export const reportPeriod = (r: DayReport): string => (r.days > 1 ? `${r.date} to ${r.to} (${r.days} days)` : r.date);

/** File ka naam: day-report-2026-12-18 ya report-2026-12-01_to_2026-12-18 */
export const reportFileName = (r: DayReport): string => (r.days > 1 ? `report-${r.date}_to_${r.to}` : `day-report-${r.date}`);

export interface ReportSection {
  title: string;
  head: string[];
  rows: Cell[][];
}

/** Report ke saare hisse ek jagah: CSV, Excel aur PDF teeno isi se bante hain */
export function dayReportSections(r: DayReport, time: (iso: string) => string): ReportSection[] {
  const s = r.summary;
  const all: ReportSection[] = [
    {
      title: 'Summary', head: ['Item', 'Value'], rows: [
        ['Net sales', s.netSales],
        ['Bills total', s.sales],
        ['Refunds given', s.refunds],
        ['Sub total', s.subtotal],
        ['Discount', s.discount],
        ['Service charge', s.serviceCharge],
        ['Tax', s.tax],
        ['Bills', s.bills],
        ['Average bill', s.averageBill],
        ['Orders', s.orders],
        ['Guests', s.guests],
        ['Items sold', s.itemsSold],
        ['Unpaid orders', s.unpaidOrders],
        ['Unpaid amount (before tax)', s.unpaidAmount],
        ['Cancelled orders', s.cancelledOrders],
        ['Cancelled amount (before tax)', s.cancelledAmount],
      ],
    },
    ...(r.days > 1 ? [{ title: 'Days', head: ['Date', 'Orders', 'Bills', 'Sales', 'Refunds', 'Net'], rows: r.daily.map((d) => [d.date, d.orders, d.bills, d.sales, d.refunds, d.net] as Cell[]) }] : []),
    { title: 'Payments', head: ['Payment method', 'Bills', 'Received', 'Refunded', 'Net'], rows: r.payments.map((p) => [p.name, p.bills, p.sales, p.refunds, p.net]) },
    { title: 'Hours', head: ['Hour', 'Orders', 'Bills', 'Sales'], rows: r.hourly.filter((h) => h.orders || h.bills).map((h) => [hourLabel(h.hour), h.orders, h.bills, h.sales]) },
    { title: 'Dishes', head: ['Dish', 'Portion', 'Qty', 'Sales (before tax)'], rows: r.dishes.map((d) => [d.name, d.portion, d.qty, d.sales]) },
    { title: 'Categories', head: ['Category', 'Qty', 'Sales (before tax)'], rows: r.categories.map((c) => [c.name, c.qty, c.sales]) },
    { title: 'Tables', head: ['Table', 'Bills', 'Sales'], rows: r.tables.map((t) => [`Table ${t.table}`, t.bills, t.sales]) },
    { title: 'Staff', head: ['Collected by', 'Bills', 'Sales'], rows: r.staff.map((x) => [x.name, x.bills, x.sales]) },
    {
      title: 'Bills', head: ['Bill no', 'Time', 'Table', 'Guest', 'Orders', 'Method', 'Collected by', 'Sub total', 'Discount', 'Discount reason', 'Service charge', 'Tax', 'Total'],
      rows: r.bills.map((b) => [b.billNo, time(b.paidAt), b.table, b.guest, b.orders.join(' '), b.method, b.staff, b.subtotal, b.discount, b.discountReason, b.serviceCharge, b.tax, b.total]),
    },
    { title: 'Refunds', head: ['Refund on bill', 'Time', 'Amount', 'Method', 'Given by', 'Reason'], rows: r.refunds.map((x) => [x.billNo, time(x.at), x.amount, x.method, x.staff, x.reason]) },
    { title: 'Cancelled bills', head: ['Cancelled bill', 'Time', 'Table', 'Total', 'Cancelled by', 'Reason'], rows: r.cancelledBills.map((x) => [x.billNo, time(x.paidAt), x.table, x.total, x.note, x.reason]) },
    {
      title: 'Orders', head: ['Order', 'Time', 'Table', 'Guest', 'Items', 'Stage', 'Payment', 'Cancel reason', 'Amount (before tax)'],
      rows: r.orders.map((o) => [o.id, time(o.createdAt), o.table, o.guest, o.items, o.stage, o.payment, o.cancelReason, o.amount]),
    },
    { title: 'Feedback', head: ['Feedback from', 'Time', 'Category', 'Rating', 'Message', 'Status'], rows: r.feedback.complaints.map((c) => [c.customer, time(c.at), c.category, c.rating ?? '', c.message, c.status]) },
  ];
  return all.filter((x) => x.rows.length);
}

export function dayReportCsv(r: DayReport, hotelName: string, time: (iso: string) => string): string {
  const rows: Cell[][] = [['Hotel', hotelName], ['Report period', reportPeriod(r)]];
  for (const sec of dayReportSections(r, time)) rows.push([], [sec.title.toUpperCase()], sec.head, ...sec.rows);
  // BOM: Excel me हिंदी aur ₹ sahi dikhe
  return '\uFEFF' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
}

/** Excel file: pehli sheet Summary, phir har hisse ki apni sheet */
export async function dayReportXlsx(r: DayReport, hotelName: string, time: (iso: string) => string): Promise<Blob> {
  const { Workbook } = await import('exceljs');
  const wb = new Workbook();
  wb.creator = hotelName;
  wb.created = new Date();
  for (const sec of dayReportSections(r, time)) {
    const ws = wb.addWorksheet(sec.title.slice(0, 31));
    ws.addRow([`${hotelName} - ${sec.title}`]).font = { bold: true, size: 14 };
    ws.addRow([`Report period: ${reportPeriod(r)}`]).font = { color: { argb: 'FF666666' } };
    ws.addRow([]);
    const head = ws.addRow(sec.head);
    head.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    head.eachCell((c) => { c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF14532D' } }; });
    // Guest ka naam "=..." ho to bhi Excel use formula nahi samjhega: exceljs text ko text hi likhta hai
    for (const row of sec.rows) ws.addRow(row);
    ws.views = [{ state: 'frozen', ySplit: 4 }];
    sec.head.forEach((h, i) => {
      const longest = Math.max(h.length, ...sec.rows.map((x) => String(x[i] ?? '').length));
      const col = ws.getColumn(i + 1);
      col.width = Math.min(50, Math.max(10, longest + 2));
      if (sec.rows.some((x) => typeof x[i] === 'number' && !Number.isInteger(x[i]))) col.numFmt = '#,##0.00';
    });
  }
  const buf = await wb.xlsx.writeBuffer();
  return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/** PDF file: seedha download, print dialog nahi */
export async function dayReportPdf(r: DayReport, hotelName: string, time: (iso: string) => string): Promise<Blob> {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
  const margin = 36;
  doc.setFontSize(18);
  doc.text(`${hotelName} - ${r.days > 1 ? 'Sales Report' : 'Day Report'}`, margin, 44);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`${reportPeriod(r)}  |  generated ${new Date().toLocaleString('en-IN')}`, margin, 62);
  doc.setTextColor(0);

  let y = 80;
  const fmt = (v: Cell) => (typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(2) : String(v));
  for (const sec of dayReportSections(r, time)) {
    if (y > doc.internal.pageSize.getHeight() - 90) { doc.addPage(); y = 44; }
    doc.setFontSize(12);
    doc.text(sec.title, margin, y);
    autoTable(doc, {
      startY: y + 6,
      head: [sec.head],
      body: sec.rows.map((row) => row.map(fmt)),
      margin: { left: margin, right: margin },
      styles: { fontSize: 8, cellPadding: 4, overflow: 'linebreak' },
      headStyles: { fillColor: [20, 83, 45] },
      tableWidth: sec.head.length <= 2 ? 320 : 'auto',
    });
    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 26;
  }
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(`Page ${i} of ${pages}`, doc.internal.pageSize.getWidth() - margin, doc.internal.pageSize.getHeight() - 16, { align: 'right' });
  }
  return doc.output('blob');
}
