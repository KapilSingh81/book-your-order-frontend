import {
  StaffSession,
  adminGuard,
  inject,
  staffGuard
} from "./chunk-5QXLLTL3.js";
import "./chunk-FDMHZOCR.js";

// src/app/features/staff/staff.routes.ts
var STAFF_ROUTES = [
  {
    path: "login",
    loadComponent: () => import("./chunk-VX4ZV7VR.js").then((m) => m.StaffLogin),
    title: "Staff sign in | Book Your Order"
  },
  {
    path: "register",
    loadComponent: () => import("./chunk-B6QWHFFD.js").then((m) => m.StaffRegister),
    title: "Create your hotel | Book Your Order"
  },
  {
    path: "",
    canActivate: [staffGuard],
    loadComponent: () => import("./chunk-KBRNWYXZ.js").then((m) => m.StaffLayout),
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: () => inject(StaffSession).user()?.role === "admin" ? "admin" : "counter"
      },
      {
        path: "admin",
        canActivate: [adminGuard],
        loadChildren: () => import("./chunk-VCQ47YHN.js").then((m) => m.ADMIN_ROUTES)
      },
      {
        path: "counter",
        loadComponent: () => import("./chunk-4L2YLPSR.js").then((m) => m.Counter),
        title: "Counter | Book Your Order"
      },
      {
        path: "kitchen",
        loadComponent: () => import("./chunk-K6DWRLEM.js").then((m) => m.Kitchen),
        title: "Kitchen | Book Your Order"
      }
    ]
  }
];
export {
  STAFF_ROUTES
};
//# sourceMappingURL=chunk-CLDRZUXG.js.map
