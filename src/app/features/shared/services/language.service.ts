import { Injectable, effect, signal } from '@angular/core';
import { loadJson, saveJson } from '../../customer/services/local-store';

export type Lang = 'en' | 'hi';

const LANG_KEY = 'byo-lang';
const LANG_CHOSEN_KEY = 'byo-lang-chosen';

const HI: Record<string, string> = {
  'Home': 'होम',
  'Menu': 'मेनू',
  'My orders': 'मेरे ऑर्डर',
  'Bill': 'बिल',
  'Your order': 'आपका ऑर्डर',
  'Open the menu': 'मेनू खोलें',
  'View the menu': 'मेनू देखें',
  'How it works': 'यह कैसे काम करता है',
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
  'Item total': 'आइटम कुल',
  'To pay': 'कुल देय',
  'Amount payable': 'देय राशि',
  'Amount paid': 'भुगतान राशि',
  'Paid by': 'भुगतान माध्यम',
  'Round off': 'राउंड ऑफ',
  'Service charge': 'सर्विस चार्ज',
  'Download PDF Invoice': 'PDF बिल डाउनलोड करें',
  'Download or print the bill': 'बिल डाउनलोड या प्रिंट करें',
  'Print': 'प्रिंट करें',
  'Edit order': 'ऑर्डर बदलें',
  'Cancel order': 'ऑर्डर रद्द करें',
  'Save changes': 'बदलाव सेव करें',
  'Discard': 'हटाएं',
  'Change table / seat': 'टेबल / सीट बदलें',
  'Support & Feedback': 'शिकायत / सुझाव',
  'Guide': 'गाइड',
  'Staff sign in': 'स्टाफ लॉगिन',
  'Hotel Login': 'होटल लॉगिन',
  'Featured Hotels': 'प्रमुख होटल',
  'Search': 'खोजें',
  'Top Rated': 'टॉप रेटेड',
  'Name (A-Z)': 'नाम (A-Z)',
  'Details': 'विवरण',
  'Open Menu': 'मेनू खोलें',
  'Quick links': 'त्वरित लिंक',
  'Table': 'टेबल',
  'Seat': 'सीट',
  'Veg only': 'केवल वेज',
  'Search dishes': 'डिश खोजें',
  'What would you like to eat?': 'आज आप क्या खाना चाहेंगे?',
  'Clear filters': 'फ़िल्टर हटाएं',
  'Show all dishes': 'सभी डिश दिखाएं',
  'Half': 'हाफ',
  'Full': 'फुल',
  'All': 'सभी',
  'Add': 'जोड़ें',
  'Remove': 'हटाएं',
  'Currently unavailable': 'फिलहाल उपलब्ध नहीं',
  'Cooking instructions': 'बनाने के निर्देश',
  'Who is ordering?': 'ऑर्डर कौन कर रहा है?',
  'Your name': 'आपका नाम',
  'Your seat': 'आपकी सीट',
  'Nothing here yet': 'यहाँ अभी कुछ नहीं है',
  'Bill and payment': 'बिल और भुगतान',
  'Your bill': 'आपका बिल',
  'How would you like to pay?': 'आप भुगतान कैसे करना चाहेंगे?',
  'Payment received': 'भुगतान प्राप्त हुआ',
  'Rate your dishes': 'अपनी डिशेज़ को रेटिंग दें',
  'Submit Ratings': 'रेटिंग भेजें',
  'Rate / Share feedback': 'रेटिंग / सुझाव दें',
  'In progress': 'प्रगति में है',
  'Order from your table.': 'अपनी टेबल से ऑर्डर करें।',
  'We bring it over.': 'हम परोस कर लाएंगे।',
  'Pick your dishes from the menu, send the order to the counter and track it until it reaches you. Pay when you are done.': 'मेनू से डिश चुनें, काउंटर पर ऑर्डर भेजें और लाइव ट्रैक करें। भोजन के बाद भुगतान करें।',
  'Now showing': 'अभी दिख रहा है',
  'Order': 'ऑर्डर',
  'New': 'नया',
  'Bestseller': 'बेस्टसेलर',
  'All Hotels': 'सभी होटल',
  'Open Interactive Menu': 'इंटरैक्टिव मेनू खोलें',
  'Menu Preview': 'मेनू झलक',
  'Visit the restaurant and scan the QR code on your table to place an order.': 'ऑर्डर करने के लिए रेस्तरां में अपनी टेबल पर लगा QR कोड स्कैन करें।',
  'Scan to order': 'ऑर्डर करने के लिए स्कैन करें',
  'No app. No waiting.': 'कोई ऐप नहीं। कोई इंतज़ार नहीं।',
  'Dashboard': 'डैशबोर्ड',
  'Reports': 'रिपोर्ट',
  'Counter': 'काउंटर',
  'Kitchen': 'किचन',
  'Staff': 'स्टाफ',
  'Studio': 'स्टूडियो',
  'Feedback': 'फीडबैक',
  'Sign out': 'लॉगआउट',
  'Sign in': 'लॉगिन',
  'Orders': 'ऑर्डर',
  'Tables and bills': 'टेबल और बिल',
  'Today\'s sales': 'आज की बिक्री',
  'Tables in use': 'उपयोग में टेबल',
  'To cook now': 'अभी बनाना है',
  'Dish availability': 'डिश उपलब्धता',
  'Business Dashboard': 'बिज़नेस डैशबोर्ड',
  'Current Plan': 'वर्तमान प्लान',
  'Manage / Upgrade Plan': 'प्लान बदलें / अपग्रेड करें',
  'Daily Revenue Trend': 'दैनिक आय ट्रेंड',
  'Last 5 Orders': 'पिछले 5 ऑर्डर',
  'Portal sign in': 'पोर्टल लॉगिन',
  'Create your hotel account': 'अपना होटल अकाउंट बनाएं',
  'Profile & Password': 'प्रोफ़ाइल और पासवर्ड',
  'Plan & Upgrade': 'प्लान और अपग्रेड',
  'Platform Support': 'प्लेटफ़ॉर्म सहायता',
  'Open guest view': 'ग्राहक व्यू खोलें',
  'Live': 'लाइव',
  'Offline': 'ऑफ़लाइन',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(loadJson<Lang>(LANG_KEY, 'en'));
  private readonly overrides = signal<Record<string, string>>({});
  private chosenByUser = loadJson<boolean>(LANG_CHOSEN_KEY, false);

  constructor() {
    effect(() => saveJson(LANG_KEY, this.lang()));
  }

  setOverrides(map: Record<string, string> | null | undefined): void {
    if (map && typeof map === 'object') this.overrides.set(map);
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
    if (this.lang() === 'hi') return hi || this.overrides()[en] || HI[en] || en;
    return en;
  }
}
