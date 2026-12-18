# Book Your Order - frontend (Angular 21)

Backend: `book-your-order-backend`. API address `src/enviornment/enviornment.ts` me badlo (`baseUrl`, `fileUrl`).

```
npm install
npm start          # http://localhost:4200
```

## Screens
- Customer: `/h/<hotel-slug>?t=<table>&k=<qr secret>` (table ka QR). Menu server se aata hai, order/bill live refresh hote hain.
- Staff: `/staff/login` (owner, counter, kitchen). Naya hotel: `/staff/register`.
- Owner: Menu, QR codes, Staff, Hotel. Counter: orders, tables, payment. Kitchen: orders + dish availability.

## Notes
- Order status 3: Order sent -> Preparing -> Served.
- Unavailable dish customer ko "Currently unavailable" dikhti hai aur cart se order nahi hoti.
- QR me jaane wala address: Hotel screen me "Website address". Khali ho to current address use hota hai.
- Login token `localStorage` (`byo-token`) me rehta hai; 401 par apne aap login page.

## PWA and phone app UI

- Phones (< 768 px) get an app-style UI: top app bar, bottom tabs (Home / Menu / Orders / Bill), safe-area padding, bottom-sheet cart. Laptops keep the original layout.
- PWA: `ng build` (production) generates the service worker (`ngsw-config.json`). `ng serve` has it off. Install prompt appears on phones; the install opens the same hotel and table.
- Orders sent without internet are saved on the phone and retried automatically.
- Staff: bell button in the header turns on phone push notifications (needs https + backend VAPID keys).
- Test PWA/push locally: `ng build` then serve `dist/BookYourOrder/browser` (http://localhost works for service workers).

## Photos

Banners are in `public/images/banners/`, ready-made dish photos in `public/images/dishes/<name>.webp` (640x640).
Sources and licences are listed in `public/photo-credits.html` (linked in the website footer). Keep that page: CC BY photos require credit.
The earlier drawn SVG dishes are kept in `old-illustrations/` and are not shipped.
