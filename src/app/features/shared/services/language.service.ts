import { Injectable, effect, signal } from '@angular/core';
import { loadJson, saveJson } from '../../customer/services/local-store';

export type Lang = 'en' | 'hi';

const LANG_KEY = 'byo-lang';
const LANG_CHOSEN_KEY = 'byo-lang-chosen';

const HI: Record<string, string> = {
  'Menu': 'मेनू',
  'My orders': 'मेरे ऑर्डर',
  'Bill': 'बिल',
  'Your order': 'आपका ऑर्डर',
  'Open the menu': 'मेनू खोलें',
  'Full menu': 'पूरा मेनू',
  'Categories': 'कैटेगरी',
  'Most ordered': 'सबसे ज़्यादा ऑर्डर',
  'Call a waiter': 'वेटर बुलाएं',
  'Order now': 'अभी ऑर्डर करें',
  'Browse the menu': 'मेनू देखें',
  'Place order': 'ऑर्डर भेजें',
  'Order more': 'और ऑर्डर करें',
  'Get the bill': 'बिल मंगवाएं',
  'My bill': 'मेरा बिल',
  'Whole table': 'पूरा टेबल',
  'Everyone at the table': 'टेबल के सभी ऑर्डर',
  'Sub total': 'कुल रकम',
  'Amount payable': 'देय राशि',
  'Amount paid': 'भुगतान राशि',
  'Paid by': 'भुगतान माध्यम',
  'Download PDF Invoice': 'PDF बिल डाउनलोड करें',
  'Download or print the bill': 'बिल डाउनलोड या प्रिंट करें',
  'Edit order': 'ऑर्डर बदलें',
  'Cancel order': 'ऑर्डर रद्द करें',
  'Save changes': 'बदलाव सेव करें',
  'Change table / seat': 'टेबल / सीट बदलें',
  'Support & Feedback': 'शिकायत / सुझाव',
  'Guide': 'गाइड',
  'Staff sign in': 'स्टाफ लॉगिन',
  'Quick links': 'त्वरित लिंक',
  'Table': 'टेबल',
  'Seat': 'सीट',
  'Veg only': 'केवल वेज',
  'Search dishes': 'डिश खोजें',
  'All': 'सभी',
  'Add': 'जोड़ें',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(loadJson<Lang>(LANG_KEY, 'en'));
  private chosenByUser = loadJson<boolean>(LANG_CHOSEN_KEY, false);

  constructor() {
    effect(() => saveJson(LANG_KEY, this.lang()));
  }

  setLang(l: Lang, byUser = true): void {
    this.lang.set(l);
    if (byUser) {
      this.chosenByUser = true;
      saveJson(LANG_CHOSEN_KEY, true);
    }
  }

  applyHotelDefault(l: Lang): void {
    if (!this.chosenByUser && (l === 'en' || l === 'hi')) {
      this.lang.set(l);
    }
  }

  toggle(): void {
    this.setLang(this.lang() === 'en' ? 'hi' : 'en', true);
  }

  t(en: string, hi?: string): string {
    if (this.lang() === 'hi') return hi || HI[en] || en;
    return en;
  }
}
