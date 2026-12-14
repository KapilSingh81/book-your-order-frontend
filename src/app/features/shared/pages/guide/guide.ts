import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-guide',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-paper text-ink">
      <header class="border-b border-line bg-white">
        <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-8">
          <a routerLink="/" class="font-display text-lg font-extrabold text-forest-900"><i class="fa-solid fa-arrow-left mr-2"></i>Book Your Order</a>
          <button type="button" (click)="lang.toggle()" class="h-10 rounded-full bg-marigold-400 px-4 text-xs font-extrabold text-forest-950">
            {{ lang.lang() === 'en' ? 'हिंदी में पढ़ें' : 'Read in English' }}
          </button>
        </div>
      </header>

      <main class="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8">
        <div>
          <h1 class="font-display text-3xl font-extrabold sm:text-4xl">
            {{ lang.t('How Book Your Order Works', 'Book Your Order कैसे काम करता है') }}
          </h1>
          <p class="mt-2 text-muted">
            {{ lang.t('Complete step-by-step guide for Customers and Restaurant Staff.', 'ग्राहकों और होटल स्टाफ के लिए पूरा स्टेप-बाय-स्टेप गाइड।') }}
          </p>
        </div>

        <section class="rounded-3xl border border-line bg-white p-6">
          <h2 class="font-display text-xl font-extrabold text-forest-900">
            <i class="fa-solid fa-utensils mr-2 text-marigold-500"></i>
            {{ lang.t('For Dining Customers', 'ग्राहकों के लिए (Dining Guide)') }}
          </h2>
          <ol class="mt-4 space-y-3 text-sm leading-relaxed">
            <li><b>1. {{ lang.t('Scan Table QR:', 'टेबल QR स्कैन करें:') }}</b> {{ lang.t('Open your camera, scan the table QR code and browse the live menu.', 'अपने फोन से टेबल पर लगा QR स्कैन करें और लाइव मेनू देखें।') }}</li>
            <li><b>2. {{ lang.t('Order & Add More Anytime:', 'ऑर्डर करें और बाद में और जोड़ें:') }}</b> {{ lang.t('Order starters or meals first (e.g., Dal + Chawal), then add Lassi + Roti later — everything merges onto your single running bill.', 'पहले जो चाहिए ऑर्डर करें, बाद में और आइटम जोड़ें — सब एक ही बिल में जुड़ता जाएगा।') }}</li>
            <li><b>3. {{ lang.t('Edit or Cancel Before Cooking:', 'खाना बनने से पहले बदलें/रद्द करें:') }}</b> {{ lang.t('On My Orders, you can change item quantity, note, or cancel while the order is in the initial editable stage.', 'My Orders पर जाकर खाना बनने से पहले आप मात्रा बदल सकते हैं या ऑर्डर रद्द कर सकते हैं।') }}</li>
            <li><b>4. {{ lang.t('Change Name / Seat / Table:', 'नाम, सीट या टेबल बदलें:') }}</b> {{ lang.t('Tap the Table pill in the top bar anytime to update your name, seat, or switch table.', 'ऊपर टेबल बटन पर टैप करके कभी भी अपना नाम, सीट या टेबल बदल सकते हैं।') }}</li>
            <li><b>5. {{ lang.t('Split Bill & PDF Invoice:', 'बिल बांटें और PDF डाउनलोड करें:') }}</b> {{ lang.t('Choose "My bill" for your share or "Whole table", pay via UPI/Cash, and download your PDF invoice.', 'अपना अलग बिल या पूरे टेबल का बिल चुनें, UPI/Cash से भुगतान करें और PDF बिल डाउनलोड करें।') }}</li>
          </ol>
        </section>

        <section class="rounded-3xl border border-line bg-white p-6">
          <h2 class="font-display text-xl font-extrabold text-forest-900">
            <i class="fa-solid fa-store mr-2 text-marigold-500"></i>
            {{ lang.t('For Hotel Owners & Staff', 'होटल मालिक और स्टाफ के लिए') }}
          </h2>
          <ol class="mt-4 space-y-3 text-sm leading-relaxed">
            <li><b>1. {{ lang.t('Dynamic Workflow & Theme:', 'सब कुछ डायनामिक कस्टमाइज़ करें:') }}</b> {{ lang.t('In Hotel Settings, customize order stages, brand colors, portal texts, payment methods, GST/service charge, and customer permissions.', 'Hotel Settings में जाकर आप ऑर्डर स्टेजेस, थीम कलर, पोर्टल टेक्स्ट, पेमेंट मेथड और ग्राहक की अनुमतियां खुद बदल सकते हैं।') }}</li>
            <li><b>2. {{ lang.t('Counter & Kitchen Live Board:', 'काउंटर और किचन लाइव स्क्रीन:') }}</b> {{ lang.t('Orders arrive with sound & push alerts. Move orders across your custom stages and manage table split bills.', 'नए ऑर्डर आवाज़ और नोटिफिकेशन के साथ आते हैं। उन्हें अपनी स्टेजेस में आगे बढ़ाएं और बिल सेटल करें।') }}</li>
          </ol>
        </section>
      </main>
    </div>
  `,
})
export class GuidePage {
  readonly lang = inject(LanguageService);
}
