export const API_CONSTANT = {
  // auth
  login: 'auth/login',
  registerHotel: 'auth/register-hotel',
  refresh: 'auth/refresh',
  me: 'auth/me',
  updateProfile: 'auth/profile',
  changePassword: 'auth/change-password',

  // hotel & dynamic config
  hotelMe: 'hotel/me',
  hotelStages: 'hotel/stages',
  hotelStageReorder: 'hotel/stages/reorder',
  hotelStageUpdate: 'hotel/stages/{id}',
  hotelStageDelete: 'hotel/stages/{id}',
  hotelDashboard: 'hotel/dashboard',
  hotelPlans: 'hotel/plans',
  hotelPlanUpgrade: 'hotel/plans/upgrade',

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
  paymentMethodCreate: 'payment-method/create',
  paymentMethodUpdate: 'payment-method/update/{id}',
  paymentMethodDelete: 'payment-method/delete/{id}',

  // counter / kitchen
  orderLive: 'order/live',
  orderEvents: 'order/events',
  orderStatus: 'order/status/{id}',
  billPay: 'bill/pay',
  billHistory: 'bill/history',
  alertResolve: 'alert/resolve/{id}',
  orderVoid: 'order/void/{id}',

  // complaints & support (staff/owner)
  complaintList: 'complaint/list',
  complaintUpdate: 'complaint/{id}',
  supportList: 'support/list',
  supportCreate: 'support/create',

  // staff push notifications
  pushKey: 'push/key',
  pushSubscribe: 'push/subscribe',
  pushUnsubscribe: 'push/unsubscribe',

  // customer & public (no login)
  publicConfig: 'public/config',
  publicHotels: 'public/hotels',
  publicSupport: 'public/support',
  publicMenu: 'public/{slug}/menu',
  publicEvents: 'public/{slug}/events',
  publicTable: 'public/{slug}/table/{number}',
  publicOrder: 'public/{slug}/order',
  publicOrderEdit: 'public/{slug}/order/{id}',
  publicOrderCancel: 'public/{slug}/order/{id}/cancel',
  publicGuest: 'public/{slug}/guest',
  publicAlert: 'public/{slug}/alert',
  publicPay: 'public/{slug}/pay',
  publicRateDishes: 'public/{slug}/rate-dishes',
  publicComplaint: 'public/{slug}/complaint',
  publicMyComplaints: 'public/{slug}/complaints',

  // super admin
  saDashboard: 'super-admin/dashboard',
  saHotels: 'super-admin/hotels',
  saHotelStatus: 'super-admin/hotels/{id}/status',
  saHotelRating: 'super-admin/hotels/{id}/rating',
  saHotelPlan: 'super-admin/hotels/{id}/assign-plan',
  saPlatformConfig: 'super-admin/platform-config',
  saSubscriptions: 'super-admin/subscriptions',
  saSubscriptionApprove: 'super-admin/subscriptions/{id}/approve',
  saPlans: 'super-admin/plans',
  saPlanUpdate: 'super-admin/plans/{id}',
  saComplaints: 'super-admin/complaints',
  saComplaintUpdate: 'super-admin/complaints/{id}',
  saSupport: 'super-admin/support',
  saSupportUpdate: 'super-admin/support/{id}',
};

/** 'dish/update/{id}' + { id: 5 } -> 'dish/update/5' */
export const apiUrl = (path: string, params: Record<string, string | number> = {}): string =>
  path.replace(/\{(\w+)\}/g, (_, k) => encodeURIComponent(String(params[k])));
