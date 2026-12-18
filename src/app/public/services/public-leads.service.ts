import { Injectable, inject, signal } from '@angular/core';
import { HttpService } from '../../features/shared/services/http.services.ts/http.services';
import { API_CONSTANT } from '../../features/shared/CONSTANT/API_CONSTANT';
import { AnalyticsService } from '../../features/shared/services/analytics.service';

export interface PublicPlan {
  pk_plan_id: number;
  plan_code: string;
  plan_name: string;
  description: string;
  duration_days: number;
  price: number;
  currency_code: string;
  currency_symbol: string;
  max_staff: number;
  max_tables: number;
  max_dishes: number;
  whatsapp_enabled: boolean;
  custom_theme_enabled: boolean;
}

export interface DemoRequestPayload {
  business_name: string;
  contact_name: string;
  phone_or_email: string;
  city?: string;
  business_type?: string;
  tables_count?: number | null;
  message?: string;
  source?: 'landing_demo' | 'contact_page' | 'roi_calculator' | 'pricing_enquiry';
  consent: boolean;
}

export interface DemoRequestResult {
  submitted: boolean;
  duplicate?: boolean;
  reference_no: string;
}

const FALLBACK_PLANS: PublicPlan[] = [
  {
    pk_plan_id: 1,
    plan_code: 'free',
    plan_name: 'Free Starter',
    description: 'Try QR ordering with 1 staff, 1 table & 3 recipes.',
    duration_days: 0,
    price: 0,
    currency_code: 'INR',
    currency_symbol: '₹',
    max_staff: 1,
    max_tables: 1,
    max_dishes: 3,
    whatsapp_enabled: false,
    custom_theme_enabled: true,
  },
  {
    pk_plan_id: 2,
    plan_code: 'monthly',
    plan_name: 'Starter Monthly',
    description: 'Full restaurant setup for 30 days.',
    duration_days: 30,
    price: 499,
    currency_code: 'INR',
    currency_symbol: '₹',
    max_staff: 10,
    max_tables: 20,
    max_dishes: 100,
    whatsapp_enabled: true,
    custom_theme_enabled: true,
  },
  {
    pk_plan_id: 3,
    plan_code: 'quarterly_3m',
    plan_name: 'Quarterly 3-Month',
    description: 'Save more on 90 days with expanded capacity.',
    duration_days: 90,
    price: 1299,
    currency_code: 'INR',
    currency_symbol: '₹',
    max_staff: 25,
    max_tables: 50,
    max_dishes: 250,
    whatsapp_enabled: true,
    custom_theme_enabled: true,
  },
  {
    pk_plan_id: 4,
    plan_code: 'annual',
    plan_name: 'Annual Pro',
    description: 'Best value for growing restaurants and multi-floor dining.',
    duration_days: 365,
    price: 4499,
    currency_code: 'INR',
    currency_symbol: '₹',
    max_staff: 100,
    max_tables: 200,
    max_dishes: 1000,
    whatsapp_enabled: true,
    custom_theme_enabled: true,
  },
];

@Injectable({ providedIn: 'root' })
export class PublicLeadsService {
  private readonly api = inject(HttpService);
  private readonly analytics = inject(AnalyticsService);

  readonly plans = signal<PublicPlan[]>(FALLBACK_PLANS);
  readonly plansLoaded = signal(false);

  async loadPlans(): Promise<PublicPlan[]> {
    if (this.plansLoaded()) return this.plans();
    try {
      const rows = await this.api.get<PublicPlan[]>(API_CONSTANT.publicPlans);
      if (Array.isArray(rows) && rows.length) {
        this.plans.set(rows.map((p) => ({ ...p, price: Number(p.price) })));
        this.plansLoaded.set(true);
      }
    } catch {
      /* Fallback plans remain active so UI stays authoritative and resilient */
    }
    return this.plans();
  }

  async submitDemoRequest(payload: DemoRequestPayload): Promise<DemoRequestResult> {
    const attr = this.analytics.getAttribution();
    const res = await this.api.post<DemoRequestResult>(API_CONSTANT.publicDemoRequests, {
      ...payload,
      ...attr,
    });
    this.analytics.track('demo_submit', {
      source: payload.source || 'landing_demo',
      business_type: payload.business_type || 'unspecified',
    });
    return res;
  }

  async submitSupport(payload: { contact_name: string; contact_info: string; subject: string; description: string }): Promise<unknown> {
    return this.api.post(API_CONSTANT.publicSupport, payload);
  }
}
