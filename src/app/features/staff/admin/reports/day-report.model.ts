export interface DayReport {
  date: string;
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

export function dayReportCsv(r: DayReport, hotelName: string, time: (iso: string) => string): string {
  const s = r.summary;
  const rows: Cell[][] = [
    ['Hotel', hotelName],
    ['Report date', r.date],
    [],
    ['SUMMARY'],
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
    [],
    ['PAYMENT METHOD', 'Bills', 'Received', 'Refunded', 'Net'],
    ...r.payments.map((p) => [p.name, p.bills, p.sales, p.refunds, p.net]),
    [],
    ['HOUR', 'Orders', 'Bills', 'Sales'],
    ...r.hourly.filter((h) => h.orders || h.bills).map((h) => [hourLabel(h.hour), h.orders, h.bills, h.sales]),
    [],
    ['DISH', 'Portion', 'Qty', 'Sales (before tax)'],
    ...r.dishes.map((d) => [d.name, d.portion, d.qty, d.sales]),
    [],
    ['CATEGORY', 'Qty', 'Sales (before tax)'],
    ...r.categories.map((c) => [c.name, c.qty, c.sales]),
    [],
    ['TABLE', 'Bills', 'Sales'],
    ...r.tables.map((t) => [`Table ${t.table}`, t.bills, t.sales]),
    [],
    ['COLLECTED BY', 'Bills', 'Sales'],
    ...r.staff.map((x) => [x.name, x.bills, x.sales]),
    [],
    ['BILL NO', 'Time', 'Table', 'Guest', 'Orders', 'Method', 'Collected by', 'Sub total', 'Discount', 'Discount reason', 'Service charge', 'Tax', 'Total'],
    ...r.bills.map((b) => [b.billNo, time(b.paidAt), b.table, b.guest, b.orders.join(' '), b.method, b.staff, b.subtotal, b.discount, b.discountReason, b.serviceCharge, b.tax, b.total]),
    [],
    ['REFUND ON BILL', 'Time', 'Amount', 'Method', 'Given by', 'Reason'],
    ...r.refunds.map((x) => [x.billNo, time(x.at), x.amount, x.method, x.staff, x.reason]),
    [],
    ['CANCELLED BILL', 'Time', 'Table', 'Total', 'Cancelled by', 'Reason'],
    ...r.cancelledBills.map((x) => [x.billNo, time(x.paidAt), x.table, x.total, x.note, x.reason]),
    [],
    ['ORDER', 'Time', 'Table', 'Guest', 'Items', 'Stage', 'Payment', 'Cancel reason', 'Amount (before tax)'],
    ...r.orders.map((o) => [o.id, time(o.createdAt), o.table, o.guest, o.items, o.stage, o.payment, o.cancelReason, o.amount]),
    [],
    ['FEEDBACK FROM', 'Time', 'Category', 'Rating', 'Message', 'Status'],
    ...r.feedback.complaints.map((c) => [c.customer, time(c.at), c.category, c.rating ?? '', c.message, c.status]),
  ];
  // BOM: Excel me हिंदी aur ₹ sahi dikhe
  return '\uFEFF' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
}
