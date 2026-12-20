import { Component, DOCUMENT, ElementRef, HostListener, OnDestroy, OnInit, computed, effect, inject, signal, viewChild } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HttpService } from '../shared/services/http.services.ts/http.services';
import { API_CONSTANT, apiUrl } from '../shared/CONSTANT/API_CONSTANT';
import { StaffSession } from '../staff/services/staff-session';
import { NotificationService } from '../shared/services/notification-service/notificaiton';
import { ThemeService } from '../shared/services/theme.service';
import { GuideSection, PlatformConfig, PlatformService } from '../shared/services/platform.service';

type SaTab = 'overview' | 'hotels' | 'plans' | 'subscriptions' | 'complaints' | 'support' | 'demos' | 'platform' | 'profile';

interface SaHotel {
  pk_hotel_id: number;
  hotel_name: string;
  hotel_slug: string;
  owner_name: string | null;
  city: string | null;
  phone_number: string;
  whatsapp_number: string | null;
  is_active: boolean;
  fk_plan_id: number | null;
  plan_expires_at: string | null;
  days_left: number | null;
  is_expired: boolean;
  is_expiring_soon: boolean;
  plan?: { pk_plan_id: number; plan_name: string; plan_code: string } | null;
  staff_count: number;
  table_count: number;
  dish_count: number;
  total_bills: number;
  total_revenue: number;
  google_rating?: number;
  google_reviews_count?: number;
}

interface ExpiringHotel {
  pk_hotel_id: number;
  hotel_name: string;
  hotel_slug: string;
  owner_name: string | null;
  phone_number: string;
  whatsapp_number: string | null;
  city: string | null;
  is_active: boolean;
  fk_plan_id: number | null;
  plan_name: string;
  plan_expires_at: string;
  days_left: number | null;
  is_expired: boolean;
  is_expiring_soon: boolean;
}

interface SaPlan {
  pk_plan_id?: number;
  plan_code?: string;
  plan_name: string;
  description: string;
  duration_days: number;
  price: number;
  currency_code?: string;
  currency_symbol?: string;
  max_staff: number;
  max_tables: number;
  max_dishes: number;
  whatsapp_enabled: boolean;
  is_active: boolean;
}

interface SaSubscription {
  pk_sub_id: number;
  fk_hotel_id: number;
  fk_plan_id: number;
  amount_paid: number;
  billing_cycle: string;
  payment_ref: string | null;
  payment_mode: string;
  starts_at: string;
  ends_at: string | null;
  status: string;
  hotel?: { hotel_name: string; hotel_slug: string; city: string | null } | null;
  plan?: { plan_name: string; duration_days: number } | null;
  createdAt: string;
}

interface SaTicket {
  pk_ticket_id: number;
  ticket_no: string;
  source_type: string;
  contact_name: string;
  contact_info: string | null;
  subject: string;
  description: string;
  priority: string;
  status: string;
  admin_reply: string | null;
  createdAt: string;
  hotel?: { hotel_name: string } | null;
}

interface SaKpis {
  totalHotels: number;
  activeHotels: number;
  inactiveHotels: number;
  expiringSoonCount: number;
  expiredCount: number;
  pendingUpgrades: number;
  totalOrders: number;
  gmv: number;
  planRevenue: number;
  openComplaints: number;
  openTickets: number;
}

interface SaComplaint {
  pk_complaint_id: number;
  customer_name: string;
  category: string;
  rating: number | null;
  message: string;
  status: string;
  resolution_note: string | null;
  hotel?: { hotel_name: string } | null;
  createdAt: string;
}

interface SaDemoLead {
  pk_demo_id: number;
  reference_no: string;
  business_name: string;
  contact_name: string;
  phone_or_email: string;
  city: string | null;
  business_type: string | null;
  tables_count: number | null;
  message: string | null;
  source: string;
  utm_source: string | null;
  utm_campaign: string | null;
  referral_code: string | null;
  status: string;
  admin_notes: string | null;
  createdAt: string;
}

@Component({
  selector: 'app-super-admin-dashboard',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    <div class="min-h-screen bg-paper text-ink">
      <header class="sticky top-0 z-30 bg-forest-950 text-white shadow">
        <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
          <div class="flex min-w-0 items-center gap-3">
            <button #saNavToggle type="button" (click)="openNav()" class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 lg:hidden" aria-label="Open menu" [attr.aria-expanded]="navOpen()" aria-controls="sa-nav-drawer">
              <i class="fa-solid fa-bars text-lg"></i>
            </button>
            <img src="images/logo.svg" alt="" class="h-8 w-8 shrink-0" />
            <div class="min-w-0">
              <span class="block truncate font-display text-lg font-extrabold leading-none">Super Admin</span>
              <span class="block truncate text-[11px] text-marigold-400">Platform Command Center</span>
            </div>
          </div>
          <div class="hidden shrink-0 items-center gap-3 lg:flex">
            <a routerLink="/" class="text-xs font-semibold text-white/80 hover:text-white">Public Portal</a>
            <button type="button" (click)="tab.set('profile')" class="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20">
              <i class="fa-solid fa-user-shield mr-1 text-marigold-400"></i>{{ session.user()?.name }}
            </button>
            <button type="button" (click)="logout()" class="rounded-full bg-chili-500 px-4 py-1.5 text-xs font-bold text-white">Sign out</button>
          </div>
          <button type="button" (click)="logout()" class="h-10 shrink-0 rounded-full bg-chili-500 px-4 text-xs font-bold text-white lg:hidden">Sign out</button>
        </div>
      </header>

      <!-- Phones / tablets: sections live in a left drawer -->
      <div class="lg:hidden">
        <div class="fixed inset-0 z-40 bg-forest-950/60 transition-opacity duration-300 motion-reduce:transition-none" [class]="navOpen() ? 'opacity-100' : 'pointer-events-none opacity-0'" (click)="closeNav()" aria-hidden="true"></div>
        <aside id="sa-nav-drawer" role="dialog" aria-modal="true" aria-label="Super admin menu" [attr.inert]="navOpen() ? null : ''"
          class="fixed inset-y-0 left-0 z-50 flex w-[min(20rem,86vw)] flex-col bg-forest-950 text-white shadow-2xl transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none"
          [class]="navOpen() ? 'visible translate-x-0' : 'invisible -translate-x-full'">
          <div class="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <img src="images/logo.svg" alt="" class="h-9 w-9 shrink-0" />
            <div class="min-w-0 flex-1">
              <p class="truncate font-display text-base font-extrabold leading-tight">Super Admin</p>
              <p class="truncate text-xs text-white/60">{{ session.user()?.name }}</p>
            </div>
            <button #saNavClose type="button" (click)="closeNav()" class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close menu"><i class="fa-solid fa-xmark text-lg"></i></button>
          </div>
          <nav class="flex-1 overflow-y-auto overscroll-contain px-3 py-3" aria-label="Sections">
            <ul class="space-y-1">
              @for (t of tabs(); track t.id) {
                <li>
                  <button type="button" (click)="selectTab(t.id)" [attr.aria-current]="tab() === t.id ? 'page' : null"
                    class="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition"
                    [class]="tab() === t.id ? 'bg-marigold-400 text-forest-950' : 'text-white/85 hover:bg-white/10'">
                    <i class="fa-solid w-5 text-center" [class]="t.icon"></i>
                    <span class="min-w-0 flex-1 truncate">{{ t.label }}</span>
                    @if (t.count !== undefined) { <span class="rounded-full bg-white/15 px-2 text-xs">{{ t.count }}</span> }
                  </button>
                </li>
              }
            </ul>
          </nav>
          <div class="space-y-2 border-t border-white/10 p-3">
            <a routerLink="/" (click)="closeNav()" class="flex h-10 items-center justify-center gap-2 rounded-full bg-white/10 text-sm font-bold hover:bg-white/20"><i class="fa-solid fa-globe"></i> Public Portal</a>
            <button type="button" (click)="logout()" class="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-chili-500 text-sm font-bold text-white"><i class="fa-solid fa-right-from-bracket"></i> Sign out</button>
          </div>
        </aside>
      </div>

      <main class="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <!-- KPIs -->
        @if (kpis(); as k) {
          <section class="grid grid-cols-2 gap-3 lg:grid-cols-6">
            <button type="button" (click)="openHotels('all')" class="rounded-2xl border border-line bg-white p-4 text-left transition hover:border-forest-700">
              <p class="text-xs font-semibold text-muted">Total Hotels</p>
              <p class="mt-1 font-display text-2xl font-extrabold">{{ k.totalHotels }}</p>
              <p class="mt-0.5 text-[11px] text-leaf font-semibold">{{ k.activeHotels }} active &middot; {{ k.inactiveHotels }} paused</p>
            </button>

            <button type="button" (click)="openHotels('expiring_soon')" class="rounded-2xl border p-4 text-left transition" [class]="k.expiringSoonCount ? 'border-marigold-500 bg-marigold-300/25' : 'border-line bg-white'">
              <p class="text-xs font-semibold text-muted">Expiring (&le; 7 days)</p>
              <p class="mt-1 font-display text-2xl font-extrabold text-marigold-600">{{ k.expiringSoonCount }}</p>
              <p class="mt-0.5 text-[11px] text-muted">Tap to view &amp; renew</p>
            </button>

            <button type="button" (click)="openHotels('expired')" class="rounded-2xl border p-4 text-left transition" [class]="k.expiredCount ? 'border-chili-500 bg-chili-500/10' : 'border-line bg-white'">
              <p class="text-xs font-semibold text-muted">Expired Plans</p>
              <p class="mt-1 font-display text-2xl font-extrabold text-chili-600">{{ k.expiredCount }}</p>
              <p class="mt-0.5 text-[11px] text-muted">Needs renewal</p>
            </button>

            <button type="button" (click)="tab.set('subscriptions')" class="rounded-2xl border border-line bg-white p-4 text-left transition hover:border-forest-700">
              <p class="text-xs font-semibold text-muted">Plan Revenue</p>
              <p class="mt-1 font-display text-2xl font-extrabold text-forest-900">{{ k.planRevenue | currency: platform.currencyCode() : 'symbol-narrow' : '1.0-0' }}</p>
              <p class="mt-0.5 text-[11px] font-semibold" [class]="k.pendingUpgrades ? 'text-chili-600' : 'text-muted'">{{ k.pendingUpgrades }} pending approval</p>
            </button>

            <div class="rounded-2xl border border-line bg-white p-4">
              <p class="text-xs font-semibold text-muted">Dining GMV</p>
              <p class="mt-1 font-display text-2xl font-extrabold">{{ k.gmv | currency: platform.currencyCode() : 'symbol-narrow' : '1.0-0' }}</p>
              <p class="mt-0.5 text-[11px] text-muted">{{ k.totalOrders }} total orders</p>
            </div>

            <button type="button" (click)="tab.set('support')" class="rounded-2xl border border-line bg-white p-4 text-left transition hover:border-forest-700">
              <p class="text-xs font-semibold text-muted">Open Tickets / Issues</p>
              <p class="mt-1 font-display text-2xl font-extrabold text-chili-600">{{ k.openTickets }} / {{ k.openComplaints }}</p>
              <p class="mt-0.5 text-[11px] text-muted">Support &amp; Complaints</p>
            </button>
          </section>
        }

        <!-- Tabs (desktop). Below lg the drawer lists them; this shows the current one. -->
        <div class="no-scrollbar mt-6 hidden gap-2 overflow-x-auto pb-1 lg:flex">
          @for (t of tabs(); track t.id) {
            <button type="button" (click)="tab.set(t.id)" class="shrink-0 rounded-full px-4 py-2 text-sm font-bold" [class]="tab() === t.id ? 'bg-forest-900 text-white' : 'bg-white ring-1 ring-line'">{{ t.label }}@if (t.count !== undefined) { ({{ t.count }}) }</button>
          }
        </div>
        <button type="button" (click)="openNav()" class="mt-6 flex h-11 w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 text-left text-sm font-bold ring-1 ring-line lg:hidden" aria-haspopup="dialog">
          <span class="min-w-0 truncate"><i class="fa-solid mr-2 text-forest-700" [class]="currentTab().icon"></i>{{ currentTab().label }}@if (currentTab().count !== undefined) { ({{ currentTab().count }}) }</span>
          <span class="shrink-0 text-xs font-semibold text-muted">Sections <i class="fa-solid fa-chevron-right ml-1"></i></span>
        </button>

        <!-- TAB: OVERVIEW & EXPIRING -->
        @if (tab() === 'overview') {
          <div class="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
            <section class="rounded-3xl border border-line bg-white p-5">
              <div class="flex items-center justify-between gap-2">
                <h2 class="font-display text-xl font-extrabold">Plans Expiring Soon &amp; Expired</h2>
                <button type="button" (click)="openHotels('expiring_soon')" class="text-xs font-bold text-forest-800 hover:underline">Filter in Hotels &rarr;</button>
              </div>
              <div class="mt-4 space-y-3">
                @for (e of expiringHotels(); track e.pk_hotel_id) {
                  <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4" [class]="e.is_expired ? 'border-chili-500/40 bg-chili-500/5' : 'border-marigold-500/40 bg-marigold-300/15'">
                    <div>
                      <p class="font-display font-extrabold">{{ e.hotel_name }} <span class="text-xs font-normal text-muted">({{ e.plan_name }})</span></p>
                      <p class="text-xs text-muted">{{ e.owner_name || 'Owner' }} &middot; {{ e.phone_number }} &middot; Expires {{ e.plan_expires_at | date: 'd MMM y' }}</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="rounded-full px-3 py-1 text-xs font-extrabold" [class]="e.is_expired ? 'bg-chili-500 text-white' : 'bg-marigold-400 text-forest-950'">
                        {{ e.is_expired ? 'Expired ' + (-(e.days_left ?? 0)) + 'd ago' : (e.days_left === 0 ? 'Expires today' : e.days_left + 'd left') }}
                      </span>
                      @if (e.fk_plan_id) {
                        <button type="button" (click)="renewPlan(e.pk_hotel_id, e.fk_plan_id, e.hotel_name)" class="h-8 rounded-xl bg-forest-900 px-3 text-xs font-bold text-white hover:bg-forest-800">Renew</button>
                      }
                    </div>
                  </div>
                } @empty {
                  <p class="rounded-2xl bg-paper p-8 text-center text-sm text-muted">No hotels have expiring or expired plans in the next 7 days.</p>
                }
              </div>
            </section>

            <section class="space-y-6">
              <div class="rounded-3xl border border-line bg-white p-5">
                <h2 class="font-display text-xl font-extrabold">Hotels by Plan</h2>
                <div class="mt-4 space-y-2.5">
                  @for (pc of planCounts(); track pc.pk_plan_id) {
                    <div class="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-sm">
                      <span class="font-bold">{{ pc.plan_name }}</span>
                      <span class="rounded-full bg-forest-900 px-3 py-0.5 text-xs font-extrabold text-white">{{ pc.hotels }} hotels</span>
                    </div>
                  }
                </div>
              </div>

              <div class="rounded-3xl border border-line bg-white p-5">
                <h2 class="font-display text-xl font-extrabold">Pending Plan Approvals</h2>
                <div class="mt-3 space-y-2.5">
                  @for (s of pendingSubscriptions(); track s.pk_sub_id) {
                    <div class="flex items-center justify-between gap-2 rounded-2xl bg-marigold-300/20 p-3 text-xs">
                      <div>
                        <p class="font-bold">{{ s.hotel?.hotel_name }}</p>
                        <p class="text-muted">{{ s.plan?.plan_name }} &middot; ₹{{ s.amount_paid }} &middot; Ref: {{ s.payment_ref || '-' }}</p>
                      </div>
                      <button type="button" (click)="approveSub(s)" class="h-8 rounded-xl bg-leaf px-3 font-bold text-white">Approve</button>
                    </div>
                  } @empty {
                    <p class="text-xs text-muted">No pending upgrade requests.</p>
                  }
                </div>
              </div>
            </section>
          </div>
        }

        <!-- TAB: HOTELS -->
        @if (tab() === 'hotels') {
          <section class="mt-5">
            <div class="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4">
              <input type="search" placeholder="Search hotel, city, slug or owner..." [value]="hotelSearch()" (input)="hotelSearch.set($any($event.target).value)" class="h-10 flex-1 min-w-[200px] rounded-xl border border-line bg-paper px-3 text-sm outline-none" />
              <select [value]="statusFilter()" (change)="statusFilter.set($any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                <option value="all">All Status</option>
                <option value="active">Active Only</option>
                <option value="paused">Paused Only</option>
              </select>
              <select [value]="expiryFilter()" (change)="expiryFilter.set($any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                <option value="all">All Expiry</option>
                <option value="expiring_soon">Expiring Soon (&le; 7d)</option>
                <option value="expired">Expired</option>
                <option value="free">Free Plan</option>
              </select>
            </div>

            <div class="mt-4 space-y-3">
              @for (h of filteredHotels(); track h.pk_hotel_id) {
                <article class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-white p-5">
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <h2 class="font-display text-lg font-extrabold">{{ h.hotel_name }}</h2>
                      <span class="rounded-full px-2.5 py-0.5 text-xs font-bold" [class]="h.is_active ? 'bg-leaf/15 text-leaf' : 'bg-chili-500/15 text-chili-600'">{{ h.is_active ? 'Active' : 'Paused' }}</span>
                      @if (h.is_expired) {
                        <span class="rounded-full bg-chili-500 px-2.5 py-0.5 text-xs font-bold text-white">Plan Expired</span>
                      } @else if (h.is_expiring_soon) {
                        <span class="rounded-full bg-marigold-400 px-2.5 py-0.5 text-xs font-bold text-forest-950">{{ h.days_left }}d left</span>
                      }
                    </div>
                    <p class="text-xs text-muted">/h/{{ h.hotel_slug }} &middot; {{ h.owner_name || 'Owner' }} &middot; {{ h.city || 'No city' }} &middot; {{ h.phone_number }}</p>
                    <p class="mt-1 text-xs font-semibold">
                      Staff: {{ h.staff_count }} &middot; Tables: {{ h.table_count }} &middot; Dishes: {{ h.dish_count }} &middot;
                      Bills: {{ h.total_bills }} ({{ h.total_revenue | currency: platform.currencyCode() : 'symbol-narrow' : '1.0-0' }})
                      @if (h.plan_expires_at) { &middot; Expires: {{ h.plan_expires_at | date: 'd MMM y' }} }
                    </p>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <label class="inline-flex h-10 items-center gap-1 rounded-xl border border-line bg-paper px-2.5 text-xs font-bold" title="Hotel rating (1-5)">
                      <i class="fa-solid fa-star text-marigold-500"></i>
                      <input type="number" step="0.1" min="1" max="5" [value]="h.google_rating ?? 4.5" (change)="setHotelRating(h, +$any($event.target).value)" class="w-11 bg-transparent text-xs font-extrabold outline-none" />
                    </label>
                    <select [value]="h.fk_plan_id || ''" (change)="assignPlan(h, $any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                      @for (p of plans(); track p.pk_plan_id) {
                        <option [value]="p.pk_plan_id">{{ p.plan_name }}</option>
                      }
                    </select>
                    @if (h.fk_plan_id && h.plan_expires_at) {
                      <button type="button" (click)="renewPlan(h.pk_hotel_id, h.fk_plan_id, h.hotel_name)" class="h-10 rounded-xl bg-forest-900 px-3 text-xs font-bold text-white hover:bg-forest-800">Renew</button>
                    }
                    <button type="button" (click)="makeResetLink(h)" class="h-10 rounded-xl border border-line px-3 text-xs font-bold hover:bg-paper"><i class="fa-solid fa-key mr-1"></i>Owner reset link</button>
                    <button type="button" (click)="toggleHotel(h)" class="h-10 rounded-xl px-4 text-xs font-bold" [class]="h.is_active ? 'bg-chili-500/10 text-chili-600' : 'bg-leaf text-white'">
                      {{ h.is_active ? 'Pause' : 'Activate' }}
                    </button>
                  </div>
                  @if (resetLink()?.hotelId === h.pk_hotel_id) {
                    <div class="basis-full rounded-2xl bg-paper p-4 text-sm" role="status">
                      <p><b>One-time link for {{ resetLink()?.name }}</b> ({{ resetLink()?.email }}). It works once, for {{ resetLink()?.hours }} hours. First make sure you are really talking to the owner: whoever has this link can enter the account.</p>
                      <div class="mt-2 flex flex-wrap gap-2">
                        <input type="text" readonly [value]="resetLink()?.url" aria-label="Reset link" (focus)="$any($event.target).select()" class="h-10 min-w-0 flex-1 basis-60 rounded-xl border border-line bg-white px-3 text-xs" />
                        <button type="button" (click)="copyResetLink()" class="h-10 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white">Copy</button>
                        <button type="button" (click)="resetLink.set(null)" class="h-10 rounded-xl px-4 text-xs font-bold ring-1 ring-line">Close</button>
                      </div>
                    </div>
                  }
                </article>
              } @empty {
                <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No hotels match the selected filters.</p>
              }
            </div>
          </section>
        }

        <!-- TAB: PLANS -->
        @if (tab() === 'plans') {
          <section class="mt-5 space-y-6">
            <form (submit)="createPlan($event)" class="grid grid-cols-1 gap-3 rounded-3xl border border-dashed border-forest-700/40 bg-white p-5 sm:grid-cols-4">
              <h2 class="font-display text-lg font-extrabold sm:col-span-4">+ Create New Subscription Plan</h2>
              <input type="text" required placeholder="Plan Name (e.g. Half-Yearly)" [value]="newPlan().plan_name" (input)="setNewPlan('plan_name', $any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <input type="number" required min="0" placeholder="Price" [value]="newPlan().price" (input)="setNewPlan('price', +$any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <select [value]="newPlan().currency_code || platform.currencyCode()" (change)="setNewPlan('currency_code', $any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm font-semibold">
                @for (c of platform.currencies(); track c.code) {
                  <option [value]="c.code">{{ c.label || c.code }}</option>
                }
              </select>
              <input type="number" required min="0" placeholder="Duration Days (0=unlimited)" [value]="newPlan().duration_days" (input)="setNewPlan('duration_days', +$any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <input type="text" placeholder="Description" [value]="newPlan().description" (input)="setNewPlan('description', $any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm sm:col-span-2" />
              <input type="number" required min="1" placeholder="Max Staff" [value]="newPlan().max_staff" (input)="setNewPlan('max_staff', +$any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <input type="number" required min="1" placeholder="Max Tables" [value]="newPlan().max_tables" (input)="setNewPlan('max_tables', +$any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <input type="number" required min="1" placeholder="Max Dishes" [value]="newPlan().max_dishes" (input)="setNewPlan('max_dishes', +$any($event.target).value)" class="h-10 rounded-xl border border-line bg-paper px-3 text-sm" />
              <button type="submit" class="h-10 rounded-xl bg-forest-900 px-4 text-sm font-bold text-white hover:bg-forest-800 sm:col-span-3">Create Plan</button>
            </form>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              @for (p of plans(); track p.pk_plan_id) {
                <div class="min-w-0 space-y-3 rounded-3xl border border-line bg-white p-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <input type="text" [value]="p.plan_name" (change)="savePlan({ ...p, plan_name: $any($event.target).value })" class="min-w-0 flex-1 basis-40 font-display text-lg font-extrabold outline-none" />
                    <div class="flex shrink-0 items-center gap-2">
                      <span class="rounded-full bg-paper px-2.5 py-0.5 text-xs font-bold">{{ p.plan_code }}</span>
                      <button type="button" (click)="savePlan({ ...p, is_active: !p.is_active })" class="rounded-full px-2.5 py-0.5 text-xs font-bold" [class]="p.is_active ? 'bg-leaf/15 text-leaf' : 'bg-line text-muted'">{{ p.is_active ? 'Active' : 'Hidden' }}</button>
                    </div>
                  </div>
                  <input type="text" [value]="p.description || ''" placeholder="Plan description" (change)="savePlan({ ...p, description: $any($event.target).value })" class="h-9 w-full rounded-xl border border-line bg-paper px-3 text-xs" />
                  <div class="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                    <label>Price ({{ p.currency_symbol || platform.currencySymbol() }})<input type="number" [value]="p.price" (change)="savePlan({ ...p, price: +$any($event.target).value })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2.5" /></label>
                    <label>Currency<select [value]="p.currency_code || platform.currencyCode()" (change)="savePlan({ ...p, currency_code: $any($event.target).value, currency_symbol: '' })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2">
                      @for (c of platform.currencies(); track c.code) {
                        <option [value]="c.code">{{ c.label || c.code }}</option>
                      }
                    </select></label>
                    <label>Days (0=free)<input type="number" [value]="p.duration_days" (change)="savePlan({ ...p, duration_days: +$any($event.target).value })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2.5" /></label>
                    <label>Max Staff<input type="number" [value]="p.max_staff" (change)="savePlan({ ...p, max_staff: +$any($event.target).value })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2.5" /></label>
                    <label>Max Tables<input type="number" [value]="p.max_tables" (change)="savePlan({ ...p, max_tables: +$any($event.target).value })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2.5" /></label>
                    <label>Max Dishes<input type="number" [value]="p.max_dishes" (change)="savePlan({ ...p, max_dishes: +$any($event.target).value })" class="mt-1 h-9 w-full rounded-xl border border-line bg-paper px-2.5" /></label>
                    <label class="flex items-end gap-2 pb-2 font-semibold"><input type="checkbox" [checked]="p.whatsapp_enabled" (change)="savePlan({ ...p, whatsapp_enabled: $any($event.target).checked })" class="accent-forest-900" /> WhatsApp</label>
                  </div>
                </div>
              }
            </div>
          </section>
        }

        <!-- TAB: SUBSCRIPTIONS -->
        @if (tab() === 'subscriptions') {
          <section class="mt-5 space-y-3">
            @for (s of subscriptions(); track s.pk_sub_id) {
              <article class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-white p-5 text-sm">
                <div>
                  <p class="font-display font-extrabold">{{ s.hotel?.hotel_name || ('Hotel #' + s.fk_hotel_id) }} &middot; {{ s.plan?.plan_name || s.billing_cycle }}</p>
                  <p class="text-xs text-muted">Amount: {{ s.amount_paid | currency: platform.currencyCode() : 'symbol-narrow' : '1.0-0' }} &middot; Mode: {{ s.payment_mode }} &middot; Ref: {{ s.payment_ref || '-' }}</p>
                  <p class="text-xs text-muted">Start: {{ s.starts_at | date: 'd MMM y' }} @if (s.ends_at) { &middot; End: {{ s.ends_at | date: 'd MMM y' }} }</p>
                </div>
                <div class="flex items-center gap-2">
                  <span class="rounded-full px-3 py-1 text-xs font-bold uppercase" [class]="s.status === 'active' ? 'bg-leaf/15 text-leaf' : s.status === 'pending' ? 'bg-marigold-400 text-forest-950' : 'bg-paper text-muted'">{{ s.status }}</span>
                  @if (s.status === 'pending') {
                    <button type="button" (click)="approveSub(s)" class="h-9 rounded-xl bg-forest-900 px-4 text-xs font-bold text-white hover:bg-forest-800">Approve &amp; Activate</button>
                  }
                </div>
              </article>
            } @empty {
              <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No subscription records yet.</p>
            }
          </section>
        }

        <!-- TAB: COMPLAINTS -->
        @if (tab() === 'complaints') {
          <section class="mt-5 space-y-3">
            @for (c of complaints(); track c.pk_complaint_id) {
              <article class="rounded-3xl border border-line bg-white p-5 text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-bold">{{ c.hotel?.hotel_name }} &middot; {{ c.customer_name }} ({{ c.category }}) @if (c.rating) { · {{ c.rating }} ★ }</span>
                  <select [value]="c.status" (change)="updateComplaint(c, $any($event.target).value, c.resolution_note || '')" class="h-9 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                    <option value="open">Open</option>
                    <option value="in_review">In Review</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
                <p class="mt-2 text-muted">{{ c.message }}</p>
                <div class="mt-3 flex gap-2">
                  <input type="text" placeholder="Super Admin note..." [value]="c.resolution_note || ''" (change)="updateComplaint(c, c.status, $any($event.target).value)" class="h-9 flex-1 rounded-xl border border-line bg-paper px-3 text-xs" />
                  <span class="self-center text-xs text-muted">{{ c.createdAt | date: 'd MMM y, h:mm a' }}</span>
                </div>
              </article>
            } @empty {
              <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No complaints recorded.</p>
            }
          </section>
        }

        <!-- TAB: SUPPORT -->
        @if (tab() === 'support') {
          <section class="mt-5 space-y-3">
            @for (t of tickets(); track t.pk_ticket_id) {
              <article class="rounded-3xl border border-line bg-white p-5 text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="font-bold">{{ t.ticket_no }} · {{ t.subject }}</span>
                    <span class="ml-2 text-xs text-muted">{{ t.hotel?.hotel_name || t.contact_name }} ({{ t.source_type }})</span>
                  </div>
                  <select [value]="t.status" (change)="updateTicket(t, $any($event.target).value, t.admin_reply || '')" class="h-9 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <p class="mt-2 text-muted">{{ t.description }}</p>
                <div class="mt-3 flex gap-2">
                  <input type="text" placeholder="Write Super Admin reply..." [value]="t.admin_reply || ''" (change)="updateTicket(t, t.status, $any($event.target).value)" class="h-9 flex-1 rounded-xl border border-line bg-paper px-3 text-xs" />
                  <span class="self-center text-xs text-muted">{{ t.createdAt | date: 'd MMM, h:mm a' }}</span>
                </div>
              </article>
            } @empty {
              <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No support tickets yet.</p>
            }
          </section>
        }

        <!-- TAB: DEMO LEADS -->
        @if (tab() === 'demos') {
          <section class="mt-5 space-y-3">
            @for (d of demoLeads(); track d.pk_demo_id) {
              <article class="rounded-3xl border border-line bg-white p-5 text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span class="font-bold">{{ d.reference_no }} &middot; {{ d.business_name }}</span>
                    <span class="ml-2 text-xs text-muted">{{ d.contact_name }} &middot; {{ d.phone_or_email }}</span>
                  </div>
                  <select [value]="d.status" (change)="updateDemoLead(d, $any($event.target).value, d.admin_notes || '')" class="h-9 rounded-xl border border-line bg-paper px-3 text-xs font-bold">
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="demo_scheduled">Demo Scheduled</option>
                    <option value="converted">Converted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <p class="mt-1.5 text-xs text-muted">
                  {{ d.business_type || 'restaurant' }}
                  @if (d.city) { &middot; {{ d.city }} }
                  @if (d.tables_count) { &middot; {{ d.tables_count }} tables }
                  @if (d.utm_source || d.referral_code) {
                    &middot; <span class="font-semibold text-forest-800">Source: {{ d.referral_code || d.utm_source }}</span>
                  }
                </p>
                @if (d.message) { <p class="mt-2 text-muted">{{ d.message }}</p> }
                <div class="mt-3 flex gap-2">
                  <input type="text" placeholder="Sales / onboarding notes..." [value]="d.admin_notes || ''" (change)="updateDemoLead(d, d.status, $any($event.target).value)" class="h-9 flex-1 rounded-xl border border-line bg-paper px-3 text-xs" />
                  <span class="self-center text-xs text-muted">{{ d.createdAt | date: 'd MMM, h:mm a' }}</span>
                </div>
              </article>
            } @empty {
              <p class="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-muted">No demo leads submitted yet.</p>
            }
          </section>
        }

        <!-- TAB: PLATFORM & GUIDE CMS -->
        @if (tab() === 'platform' && cfg(); as c) {
          <section class="mt-5 space-y-6">
            <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 class="font-display text-xl font-extrabold">Global Platform Settings</h2>
                  <p class="text-xs text-muted">Manage brand name, default currency, initial rating, tints, portion presets, guide &amp; Hindi translations.</p>
                </div>
                <button type="button" (click)="savePlatformConfig()" [disabled]="savingCfg()" class="h-10 rounded-xl bg-forest-900 px-5 text-xs font-bold text-white hover:bg-forest-800 disabled:opacity-60">
                  {{ savingCfg() ? 'Saving...' : 'Save Platform Config' }}
                </button>
              </div>

              <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <label class="text-xs font-semibold sm:col-span-2">Platform Brand Name
                  <input type="text" [value]="c.platform_name" (input)="patchCfg('platform_name', $any($event.target).value)" class="mt-1 h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm font-bold" />
                </label>
                <label class="text-xs font-semibold">Platform Currency Code
                  <input type="text" [value]="c.platform_currency_code" (input)="patchCfg('platform_currency_code', $any($event.target).value.toUpperCase())" class="mt-1 h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm" />
                </label>
                <label class="text-xs font-semibold">Currency Symbol
                  <input type="text" [value]="c.platform_currency_symbol" (input)="patchCfg('platform_currency_symbol', $any($event.target).value)" class="mt-1 h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm" />
                </label>
                <label class="text-xs font-semibold">Default New Hotel Rating
                  <input type="number" step="0.1" min="1" max="5" [value]="c.default_hotel_rating" (input)="patchCfg('default_hotel_rating', +$any($event.target).value)" class="mt-1 h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm" />
                </label>
                <label class="text-xs font-semibold sm:col-span-5">Platform Tagline
                  <input type="text" [value]="c.platform_tagline" (input)="patchCfg('platform_tagline', $any($event.target).value)" class="mt-1 h-10 w-full rounded-xl border border-line bg-paper px-3 text-sm" />
                </label>
              </div>
            </div>

            <!-- Currencies -->
            <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-lg font-extrabold">Supported Currencies</h3>
                <button type="button" (click)="addCurrency()" class="rounded-xl bg-paper px-3 py-1.5 text-xs font-bold hover:bg-line">+ Add Currency</button>
              </div>
              <div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                @for (cur of c.currencies; track $index; let ci = $index) {
                  <div class="flex items-center gap-2 rounded-xl bg-paper p-2">
                    <input type="text" [value]="cur.code" (input)="updateCurrency(ci, 'code', $any($event.target).value.toUpperCase())" placeholder="Code" class="h-9 w-16 shrink-0 rounded-lg border border-line bg-white px-2 text-xs font-bold" />
                    <input type="text" [value]="cur.symbol" (input)="updateCurrency(ci, 'symbol', $any($event.target).value)" placeholder="Sym" class="h-9 w-14 shrink-0 rounded-lg border border-line bg-white px-2 text-xs" />
                    <input type="text" [value]="cur.label" (input)="updateCurrency(ci, 'label', $any($event.target).value)" placeholder="Label" class="h-9 min-w-0 flex-1 rounded-lg border border-line bg-white px-2 text-xs" />
                    <button type="button" (click)="removeCurrency(ci)" class="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs text-chili-600 hover:bg-chili-500/10" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
                  </div>
                }
              </div>
            </div>

            <!-- Category Tints & Portion Presets -->
            <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
                <h3 class="font-display text-lg font-extrabold">Category Background Tints (comma-separated hex)</h3>
                <textarea rows="3" [value]="c.tints.join(', ')" (change)="updateTints($any($event.target).value)" class="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-xs font-mono"></textarea>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  @for (hex of c.tints; track $index) {
                    <span class="inline-block h-6 w-6 rounded-full border border-line" [style.background]="hex" [title]="hex"></span>
                  }
                </div>
              </div>

              <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
                <h3 class="font-display text-lg font-extrabold">Dish Portion Presets</h3>
                <div class="mt-3 space-y-2">
                  @for (pr of c.portion_presets; track $index; let pi = $index) {
                    <div class="flex items-center gap-2 rounded-xl bg-paper p-2 text-xs">
                      <input type="text" [value]="pr.name" (change)="updatePresetName(pi, $any($event.target).value)" class="h-8 w-28 shrink-0 rounded-lg sm:w-36 border border-line bg-white px-2 font-bold" />
                      <input type="text" [value]="presetLabels(pr.rows)" (change)="updatePresetLabels(pi, $any($event.target).value)" placeholder="Half, Full" class="h-8 min-w-0 flex-1 rounded-lg border border-line bg-white px-2" />
                      <button type="button" (click)="removePreset(pi)" class="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-chili-600 hover:bg-chili-500/10" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
                    </div>
                  }
                  <button type="button" (click)="addPreset()" class="rounded-xl bg-paper px-3 py-1.5 text-xs font-bold hover:bg-line">+ Add Preset</button>
                </div>
              </div>
            </div>

            <!-- Dynamic Guide CMS (EN / HI) -->
            <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-lg font-extrabold">Dynamic Bilingual Guide CMS (EN / हिंदी)</h3>
                <button type="button" (click)="addGuideSection()" class="rounded-xl bg-paper px-3 py-1.5 text-xs font-bold hover:bg-line">+ Add Section</button>
              </div>
              <div class="mt-4 space-y-5">
                @for (sec of c.guide_sections; track $index; let si = $index) {
                  <div class="rounded-2xl border border-line bg-paper/50 p-4 space-y-3">
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                      <input type="text" [value]="sec.title_en" (input)="updateGuideSec(si, 'title_en', $any($event.target).value)" placeholder="Section Title (EN)" class="h-9 rounded-xl border border-line bg-white px-3 text-xs font-bold" />
                      <input type="text" [value]="sec.title_hi" (input)="updateGuideSec(si, 'title_hi', $any($event.target).value)" placeholder="Section Title (हिंदी)" class="h-9 rounded-xl border border-line bg-white px-3 text-xs font-bold" />
                      <button type="button" (click)="removeGuideSection(si)" class="h-9 rounded-xl px-3 text-xs font-bold text-chili-600 hover:bg-chili-500/10">Delete Section</button>
                    </div>
                    <div class="space-y-2">
                      @for (it of sec.items; track $index; let ii = $index) {
                        <div class="grid grid-cols-1 gap-2 rounded-xl bg-white p-3 sm:grid-cols-2">
                          <input type="text" [value]="it.title_en" (input)="updateGuideItem(si, ii, 'title_en', $any($event.target).value)" placeholder="Step Title (EN)" class="h-8 rounded-lg border border-line bg-paper px-2.5 text-xs font-bold" />
                          <input type="text" [value]="it.title_hi" (input)="updateGuideItem(si, ii, 'title_hi', $any($event.target).value)" placeholder="Step Title (हिंदी)" class="h-8 rounded-lg border border-line bg-paper px-2.5 text-xs font-bold" />
                          <input type="text" [value]="it.text_en" (input)="updateGuideItem(si, ii, 'text_en', $any($event.target).value)" placeholder="Description (EN)" class="h-8 rounded-lg border border-line bg-paper px-2.5 text-xs" />
                          <div class="flex gap-2">
                            <input type="text" [value]="it.text_hi" (input)="updateGuideItem(si, ii, 'text_hi', $any($event.target).value)" placeholder="Description (हिंदी)" class="h-8 min-w-0 flex-1 rounded-lg border border-line bg-paper px-2.5 text-xs" />
                            <button type="button" (click)="removeGuideItem(si, ii)" class="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs text-chili-600 hover:bg-chili-500/10" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
                          </div>
                        </div>
                      }
                      <button type="button" (click)="addGuideItem(si)" class="rounded-lg bg-white px-3 py-1.5 text-xs font-bold ring-1 ring-line hover:bg-paper">+ Add Step</button>
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Dynamic Translation Overrides -->
            <div class="rounded-3xl border border-line bg-white p-4 sm:p-6">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="font-display text-lg font-extrabold">Dynamic Hindi Translation Overrides</h3>
                  <p class="text-xs text-muted">Add or override any English phrase &rarr; Hindi label live across the app.</p>
                </div>
                <button type="button" (click)="addI18nPair()" class="rounded-xl bg-paper px-3 py-1.5 text-xs font-bold hover:bg-line">+ Add Phrase</button>
              </div>
              <div class="mt-3 space-y-2">
                @for (pair of i18nEntries(); track $index) {
                  <div class="flex gap-2">
                    <input type="text" [value]="pair[0]" (change)="renameI18nKey(pair[0], $any($event.target).value)" placeholder="English key" class="h-9 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-xs font-bold" />
                    <input type="text" [value]="pair[1]" (change)="setI18nVal(pair[0], $any($event.target).value)" placeholder="Hindi translation" class="h-9 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-xs" />
                    <button type="button" (click)="removeI18nKey(pair[0])" class="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs text-chili-600 hover:bg-chili-500/10" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
                  </div>
                }
              </div>
            </div>
          </section>
        }

        <!-- TAB: PROFILE & PASSWORD -->
        @if (tab() === 'profile') {
          <section class="mt-5 grid max-w-2xl gap-5">
            <form (submit)="saveProfileName($event)" class="space-y-3 rounded-3xl border border-line bg-white p-6">
              <h2 class="font-display text-lg font-extrabold">Super Admin Profile</h2>
              <p class="text-xs text-muted">{{ session.user()?.email }}</p>
              <input type="text" [value]="adminName()" (input)="adminName.set($any($event.target).value)" class="h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm" />
              <button type="submit" class="h-10 rounded-xl bg-forest-900 px-5 text-xs font-bold text-white">Update Name</button>
            </form>
            <form (submit)="savePassword($event)" class="space-y-3 rounded-3xl border border-line bg-white p-6">
              <h2 class="font-display text-lg font-extrabold">Change Password</h2>
              <input type="password" placeholder="Current password" [value]="curPwd()" (input)="curPwd.set($any($event.target).value)" class="h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm" />
              <input type="password" placeholder="New password (min 8 chars)" [value]="newPwd()" (input)="newPwd.set($any($event.target).value)" class="h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm" />
              <button type="submit" class="h-10 rounded-xl bg-marigold-400 px-5 text-xs font-extrabold text-forest-950">Change Password</button>
            </form>
          </section>
        }
      </main>
    </div>
  `,
})
export class SuperAdminDashboard implements OnInit, OnDestroy {
  private readonly api = inject(HttpService);
  readonly session = inject(StaffSession);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);
  private readonly theme = inject(ThemeService);
  readonly platform = inject(PlatformService);

  readonly tab = signal<SaTab>('overview');
  readonly navOpen = signal(false);
  private readonly doc = inject(DOCUMENT);
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('saNavToggle');
  private readonly navClose = viewChild<ElementRef<HTMLButtonElement>>('saNavClose');
  readonly tabs = computed(() => [
    { id: 'overview' as const, label: 'Overview & Expiring', icon: 'fa-gauge-high', count: undefined as number | undefined },
    { id: 'hotels' as const, label: 'Hotels', icon: 'fa-hotel', count: this.hotels().length },
    { id: 'plans' as const, label: 'Plans', icon: 'fa-layer-group', count: this.plans().length },
    { id: 'subscriptions' as const, label: 'Subscriptions', icon: 'fa-receipt', count: this.subscriptions().length },
    { id: 'complaints' as const, label: 'Complaints', icon: 'fa-triangle-exclamation', count: this.complaints().length },
    { id: 'support' as const, label: 'Support', icon: 'fa-headset', count: this.tickets().length },
    { id: 'demos' as const, label: 'Demo Leads', icon: 'fa-calendar-check', count: this.demoLeads().length },
    { id: 'platform' as const, label: 'Platform & Guide CMS', icon: 'fa-sliders', count: undefined },
    { id: 'profile' as const, label: 'Profile', icon: 'fa-user-shield', count: undefined },
  ]);
  readonly currentTab = computed(() => this.tabs().find((t) => t.id === this.tab()) ?? this.tabs()[0]);
  private readonly bodyLock = effect(() => { this.doc.body.style.overflow = this.navOpen() ? 'hidden' : ''; });

  openNav(): void {
    this.navOpen.set(true);
    setTimeout(() => this.navClose()?.nativeElement.focus(), 50);
  }

  closeNav(restoreFocus = true): void {
    if (!this.navOpen()) return;
    this.navOpen.set(false);
    if (restoreFocus) this.navToggle()?.nativeElement.focus();
  }

  selectTab(id: SaTab): void {
    this.tab.set(id);
    this.closeNav();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closeNav(); }

  @HostListener('window:resize')
  onResize(): void { if (this.navOpen() && window.innerWidth >= 1024) this.closeNav(false); }

  ngOnDestroy(): void { this.doc.body.style.overflow = ''; }

  readonly cfg = signal<PlatformConfig | null>(null);
  readonly savingCfg = signal(false);
  readonly i18nEntries = computed(() => Object.entries(this.cfg()?.i18n_overrides ?? {}));
  readonly kpis = signal<SaKpis | null>(null);
  readonly expiringHotels = signal<ExpiringHotel[]>([]);
  readonly planCounts = signal<{ pk_plan_id: number; plan_name: string; plan_code: string; hotels: number }[]>([]);
  readonly hotels = signal<SaHotel[]>([]);
  readonly plans = signal<SaPlan[]>([]);
  readonly subscriptions = signal<SaSubscription[]>([]);
  readonly tickets = signal<SaTicket[]>([]);
  readonly complaints = signal<SaComplaint[]>([]);
  readonly demoLeads = signal<SaDemoLead[]>([]);

  readonly hotelSearch = signal('');
  readonly statusFilter = signal<'all' | 'active' | 'paused'>('all');
  readonly expiryFilter = signal<'all' | 'expiring_soon' | 'expired' | 'free'>('all');

  readonly newPlan = signal<SaPlan>({
    plan_name: '', description: '', duration_days: 180, price: 2499,
    max_staff: 30, max_tables: 60, max_dishes: 300, whatsapp_enabled: true, is_active: true,
  });

  readonly adminName = signal(this.session.user()?.name ?? 'Platform Super Admin');
  readonly curPwd = signal('');
  readonly newPwd = signal('');

  readonly pendingSubscriptions = computed(() => this.subscriptions().filter((s) => s.status === 'pending'));

  readonly filteredHotels = computed(() => {
    const q = this.hotelSearch().trim().toLowerCase();
    const st = this.statusFilter();
    const ex = this.expiryFilter();
    return this.hotels().filter((h) => {
      if (q && !`${h.hotel_name} ${h.city ?? ''} ${h.hotel_slug} ${h.owner_name ?? ''}`.toLowerCase().includes(q)) return false;
      if (st === 'active' && !h.is_active) return false;
      if (st === 'paused' && h.is_active) return false;
      if (ex === 'expiring_soon' && !h.is_expiring_soon) return false;
      if (ex === 'expired' && !h.is_expired) return false;
      if (ex === 'free' && h.plan?.plan_code !== 'free' && h.plan) return false;
      return true;
    });
  });

  ngOnInit(): void {
    this.theme.reset();
    void this.loadAll();
  }

  openHotels(expiry: 'all' | 'expiring_soon' | 'expired'): void {
    this.expiryFilter.set(expiry);
    this.tab.set('hotels');
  }

  async loadAll(): Promise<void> {
    try {
      const [d, h, p, subs, s, c, pc, demos] = await Promise.all([
        this.api.get<{ kpis: SaKpis; expiringHotels: ExpiringHotel[]; planCounts: { pk_plan_id: number; plan_name: string; plan_code: string; hotels: number }[] }>(API_CONSTANT.saDashboard),
        this.api.get<SaHotel[]>(API_CONSTANT.saHotels),
        this.api.get<SaPlan[]>(API_CONSTANT.saPlans),
        this.api.get<SaSubscription[]>(API_CONSTANT.saSubscriptions),
        this.api.get<SaTicket[]>(API_CONSTANT.saSupport),
        this.api.get<SaComplaint[]>(API_CONSTANT.saComplaints),
        this.api.get<PlatformConfig>(API_CONSTANT.saPlatformConfig),
        this.api.get<SaDemoLead[]>(API_CONSTANT.saDemoRequests),
      ]);
      this.kpis.set(d.kpis);
      this.expiringHotels.set(d.expiringHotels ?? []);
      this.planCounts.set(d.planCounts ?? []);
      this.hotels.set(h);
      this.plans.set(p);
      this.subscriptions.set(subs);
      this.tickets.set(s);
      this.complaints.set(c);
      this.demoLeads.set(demos ?? []);
      this.cfg.set(pc);
      this.platform.apply(pc);
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  readonly resetLink = signal<{ hotelId: number; url: string; name: string; email: string; hours: number } | null>(null);

  /** Owner password bhool gaya: link banao, phir Super Admin khud use bhejta hai (naya link purane ko band kar deta hai) */
  async makeResetLink(h: SaHotel): Promise<void> {
    try {
      const r = await this.api.post<{ token: string; name: string; email: string; hours: number }>(apiUrl(API_CONSTANT.saHotelResetLink, { id: h.pk_hotel_id }), {});
      this.resetLink.set({ hotelId: h.pk_hotel_id, url: `${window.location.origin}/staff/reset-password#${r.token}`, name: r.name, email: r.email, hours: r.hours });
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async copyResetLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.resetLink()?.url ?? '');
      this.notify.success('Link copied');
    } catch {
      this.notify.error('Could not copy. Select the link and copy it.');
    }
  }

  async toggleHotel(h: SaHotel): Promise<void> {
    try {
      await this.api.patch(apiUrl(API_CONSTANT.saHotelStatus, { id: h.pk_hotel_id }), { is_active: !h.is_active });
      this.notify.success(`Updated ${h.hotel_name}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async assignPlan(h: SaHotel, planId: string): Promise<void> {
    if (!planId) return;
    try {
      await this.api.post(apiUrl(API_CONSTANT.saHotelPlan, { id: h.pk_hotel_id }), { plan_id: Number(planId) });
      this.notify.success(`Plan assigned for ${h.hotel_name}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async renewPlan(hotelId: number, planId: number, hotelName: string): Promise<void> {
    try {
      await this.api.post(apiUrl(API_CONSTANT.saHotelPlan, { id: hotelId }), { plan_id: planId, extend: true });
      this.notify.success(`Plan renewed/extended for ${hotelName}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async approveSub(s: SaSubscription): Promise<void> {
    try {
      await this.api.post(apiUrl(API_CONSTANT.saSubscriptionApprove, { id: s.pk_sub_id }), {});
      this.notify.success('Subscription approved and hotel activated!');
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  setNewPlan<K extends keyof SaPlan>(k: K, v: SaPlan[K]): void {
    this.newPlan.update((p) => ({ ...p, [k]: v }));
  }

  async createPlan(e: Event): Promise<void> {
    e.preventDefault();
    try {
      await this.api.post(API_CONSTANT.saPlans, this.newPlan());
      this.notify.success('New subscription plan created!');
      this.newPlan.set({
        plan_name: '', description: '', duration_days: 180, price: 2499,
        max_staff: 30, max_tables: 60, max_dishes: 300, whatsapp_enabled: true, is_active: true,
      });
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async savePlan(p: SaPlan): Promise<void> {
    if (!p.pk_plan_id) return;
    try {
      await this.api.put(apiUrl(API_CONSTANT.saPlanUpdate, { id: p.pk_plan_id }), p);
      this.notify.success(`Saved ${p.plan_name}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async updateComplaint(c: SaComplaint, status: string, resolution_note: string): Promise<void> {
    try {
      await this.api.patch(apiUrl(API_CONSTANT.saComplaintUpdate, { id: c.pk_complaint_id }), { status, resolution_note });
      this.notify.success('Complaint updated.');
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async updateTicket(t: SaTicket, status: string, admin_reply: string): Promise<void> {
    try {
      await this.api.patch(apiUrl(API_CONSTANT.saSupportUpdate, { id: t.pk_ticket_id }), { status, admin_reply });
      this.notify.success(`Updated ${t.ticket_no}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async updateDemoLead(d: SaDemoLead, status: string, admin_notes: string): Promise<void> {
    try {
      await this.api.patch(apiUrl(API_CONSTANT.saDemoRequestUpdate, { id: d.pk_demo_id }), { status, admin_notes });
      this.notify.success(`Updated ${d.reference_no}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async saveProfileName(e: Event): Promise<void> {
    e.preventDefault();
    try {
      await this.session.updateProfile(this.adminName());
      this.notify.success('Name updated.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async savePassword(e: Event): Promise<void> {
    e.preventDefault();
    try {
      await this.session.changePassword(this.curPwd(), this.newPwd());
      this.curPwd.set('');
      this.newPwd.set('');
      this.notify.success('Password changed.');
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  async setHotelRating(h: SaHotel, google_rating: number): Promise<void> {
    if (!Number.isFinite(google_rating) || google_rating < 1 || google_rating > 5) return;
    try {
      await this.api.patch(apiUrl(API_CONSTANT.saHotelRating, { id: h.pk_hotel_id }), { google_rating });
      this.notify.success(`Updated rating for ${h.hotel_name}`);
      await this.loadAll();
    } catch (err) {
      this.notify.error((err as Error).message);
    }
  }

  patchCfg<K extends keyof PlatformConfig>(k: K, v: PlatformConfig[K]): void {
    this.cfg.update((c) => (c ? { ...c, [k]: v } : c));
  }

  addCurrency(): void {
    this.cfg.update((c) => c ? { ...c, currencies: [...c.currencies, { code: 'CAD', symbol: 'CA$', label: 'CAD (CA$)' }] } : c);
  }
  updateCurrency(i: number, field: 'code' | 'symbol' | 'label', v: string): void {
    this.cfg.update((c) => c ? { ...c, currencies: c.currencies.map((x, idx) => (idx === i ? { ...x, [field]: v } : x)) } : c);
  }
  removeCurrency(i: number): void {
    this.cfg.update((c) => c && c.currencies.length > 1 ? { ...c, currencies: c.currencies.filter((_, idx) => idx !== i) } : c);
  }

  updateTints(raw: string): void {
    const list = raw.split(',').map((s) => s.trim()).filter((s) => /^#[0-9a-fA-F]{3,8}$/.test(s));
    if (list.length) this.patchCfg('tints', list);
  }

  presetLabels(rows: [string, string][]): string {
    return rows.map((r) => r[0]).join(', ');
  }
  addPreset(): void {
    this.cfg.update((c) => c ? { ...c, portion_presets: [...c.portion_presets, { name: 'Custom', rows: [['Small', ''], ['Large', '']] }] } : c);
  }
  updatePresetName(i: number, name: string): void {
    this.cfg.update((c) => c ? { ...c, portion_presets: c.portion_presets.map((p, idx) => (idx === i ? { ...p, name } : p)) } : c);
  }
  updatePresetLabels(i: number, raw: string): void {
    const rows: [string, string][] = raw.split(',').map((s) => s.trim()).filter(Boolean).map((l) => [l, '']);
    if (!rows.length) return;
    this.cfg.update((c) => c ? { ...c, portion_presets: c.portion_presets.map((p, idx) => (idx === i ? { ...p, rows } : p)) } : c);
  }
  removePreset(i: number): void {
    this.cfg.update((c) => c && c.portion_presets.length > 1 ? { ...c, portion_presets: c.portion_presets.filter((_, idx) => idx !== i) } : c);
  }

  addGuideSection(): void {
    const sec: GuideSection = {
      audience: 'customer', icon: 'fa-circle-info', title_en: 'New Section', title_hi: 'नया सेक्शन',
      items: [{ title_en: 'Step 1:', title_hi: 'चरण 1:', text_en: 'Describe here.', text_hi: 'यहाँ लिखें।' }],
    };
    this.cfg.update((c) => c ? { ...c, guide_sections: [...c.guide_sections, sec] } : c);
  }
  updateGuideSec(si: number, field: 'title_en' | 'title_hi', val: string): void {
    this.cfg.update((c) => c ? { ...c, guide_sections: c.guide_sections.map((s, idx) => (idx === si ? { ...s, [field]: val } : s)) } : c);
  }
  removeGuideSection(si: number): void {
    this.cfg.update((c) => c ? { ...c, guide_sections: c.guide_sections.filter((_, idx) => idx !== si) } : c);
  }
  addGuideItem(si: number): void {
    this.cfg.update((c) => c ? {
      ...c,
      guide_sections: c.guide_sections.map((s, idx) => (idx === si ? { ...s, items: [...s.items, { title_en: 'New Step:', title_hi: 'नया चरण:', text_en: '', text_hi: '' }] } : s)),
    } : c);
  }
  updateGuideItem(si: number, ii: number, field: 'title_en' | 'title_hi' | 'text_en' | 'text_hi', val: string): void {
    this.cfg.update((c) => c ? {
      ...c,
      guide_sections: c.guide_sections.map((s, idx) => (idx === si ? { ...s, items: s.items.map((it, j) => (j === ii ? { ...it, [field]: val } : it)) } : s)),
    } : c);
  }
  removeGuideItem(si: number, ii: number): void {
    this.cfg.update((c) => c ? {
      ...c,
      guide_sections: c.guide_sections.map((s, idx) => (idx === si ? { ...s, items: s.items.filter((_, j) => j !== ii) } : s)),
    } : c);
  }

  addI18nPair(): void {
    this.cfg.update((c) => c ? { ...c, i18n_overrides: { ...c.i18n_overrides, 'New phrase': 'नया वाक्य' } } : c);
  }
  renameI18nKey(oldKey: string, newKey: string): void {
    const nk = newKey.trim();
    if (!nk || nk === oldKey) return;
    this.cfg.update((c) => {
      if (!c) return c;
      const next = { ...c.i18n_overrides };
      const val = next[oldKey] ?? '';
      delete next[oldKey];
      next[nk] = val;
      return { ...c, i18n_overrides: next };
    });
  }
  setI18nVal(key: string, val: string): void {
    this.cfg.update((c) => c ? { ...c, i18n_overrides: { ...c.i18n_overrides, [key]: val } } : c);
  }
  removeI18nKey(key: string): void {
    this.cfg.update((c) => {
      if (!c) return c;
      const next = { ...c.i18n_overrides };
      delete next[key];
      return { ...c, i18n_overrides: next };
    });
  }

  async savePlatformConfig(): Promise<void> {
    const c = this.cfg();
    if (!c || this.savingCfg()) return;
    this.savingCfg.set(true);
    try {
      const saved = await this.api.put<PlatformConfig>(API_CONSTANT.saPlatformConfig, c);
      this.cfg.set(saved);
      this.platform.apply(saved);
      this.notify.success('Platform settings & Guide saved live!');
    } catch (err) {
      this.notify.error((err as Error).message);
    } finally {
      this.savingCfg.set(false);
    }
  }

  async logout(): Promise<void> {
    await this.session.logout();
    void this.router.navigate(['/staff/login']);
  }
}
