export const API_CONSTANT = {
  // auth
  login: 'auth/login',
  registerHotel: 'auth/register-hotel',
  me: 'auth/me',
  changePassword: 'auth/change-password',

  // hotel
  hotelMe: 'hotel/me',

  // masters (owner)
  roleList: 'role/list',
  staffList: 'staff/list',
  staffCreate: 'staff/create',
  staffUpdate: 'staff/update/{id}',
  staffDelete: 'staff/delete/{id}',
  categoryList: 'category/list',
  categoryCreate: 'category/create',
  categoryUpdate: 'category/update/{id}',
  categoryDelete: 'category/delete/{id}',
  dishCreate: 'dish/create',
  dishUpdate: 'dish/update/{id}',
  dishDelete: 'dish/delete/{id}',
  dishAvailability: 'dish/availability/{id}',
  tableList: 'table/list',
  tableCreate: 'table/create',
  tableUpdate: 'table/update/{id}',
  tableToken: 'table/regenerate-token/{id}',
  tableClose: 'table/close/{id}',
  tableDelete: 'table/delete/{id}',
  paymentMethodList: 'payment-method/list',

  // counter / kitchen
  orderLive: 'order/live',
  orderStatus: 'order/status/{id}',
  billPay: 'bill/pay',
  billHistory: 'bill/history',
  alertResolve: 'alert/resolve/{id}',
  orderVoid: 'order/void/{id}',

  // staff push notifications
  pushKey: 'push/key',
  pushSubscribe: 'push/subscribe',
  pushUnsubscribe: 'push/unsubscribe',

  // customer (no login)
  publicMenu: 'public/{slug}/menu',
  publicTable: 'public/{slug}/table/{number}',
  publicOrder: 'public/{slug}/order',
  publicAlert: 'public/{slug}/alert',
  publicPay: 'public/{slug}/pay',
};

/** 'dish/update/{id}' + { id: 5 } -> 'dish/update/5' */
export const apiUrl = (path: string, params: Record<string, string | number> = {}): string =>
  path.replace(/\{(\w+)\}/g, (_, k) => encodeURIComponent(String(params[k])));
