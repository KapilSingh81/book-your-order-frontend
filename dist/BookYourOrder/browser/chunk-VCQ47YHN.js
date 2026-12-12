import "./chunk-FDMHZOCR.js";

// src/app/features/staff/admin/admin.routes.ts
var ADMIN_ROUTES = [
  { path: "", redirectTo: "menu", pathMatch: "full" },
  { path: "menu", loadComponent: () => import("./chunk-2WUKO64E.js").then((m) => m.MenuAdmin), title: "Menu manager | Book Your Order" },
  { path: "tables", loadComponent: () => import("./chunk-EJGGEEEI.js").then((m) => m.TablesAdmin), title: "Tables and QR | Book Your Order" },
  { path: "staff", loadComponent: () => import("./chunk-ZFHX36OA.js").then((m) => m.StaffAdmin), title: "Staff | Book Your Order" },
  { path: "hotel", loadComponent: () => import("./chunk-ZA5PKFN3.js").then((m) => m.HotelAdmin), title: "Hotel settings | Book Your Order" }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-VCQ47YHN.js.map
