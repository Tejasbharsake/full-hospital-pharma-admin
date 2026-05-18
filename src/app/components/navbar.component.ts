import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-16 border-b border-brand-border-light dark:border-brand-border-dark px-6 flex items-center justify-between sticky top-0 z-30 glass-panel rounded-none">
      
      <!-- Left: Breadcrumbs & Active Status -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <span>Aegis Systems</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
          <span class="text-brand-cyan tracking-wider capitalize">{{ getBreadcrumb(state.currentView()) }}</span>
        </div>
        
        <!-- Live Server Status Indicator -->
        <div class="flex items-center gap-1.5 bg-slate-900/60 border border-emerald-500/20 px-2.5 py-1 rounded-full text-3xs font-bold text-emerald-400">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          LIVE EHR SYNCED
        </div>
      </div>

      <!-- Center/Right: Tenant, Search, Controls -->
      <div class="flex items-center gap-4">
        
        <!-- Tenant Switcher Dropdown (Multi-Tenant) -->
        <div class="relative hidden md:block">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/40 hover:bg-slate-900/80 border border-brand-border-dark cursor-pointer transition-all"
               (click)="toggleTenantMenu()">
            <span class="text-xs font-medium text-slate-300">{{ state.selectedTenant() }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          <!-- Dropdown menu -->
          <div *ngIf="showTenantMenu" 
               class="absolute top-10 right-0 w-64 glass-panel border border-brand-border-dark p-2 shadow-premium z-50 text-left space-y-1">
            <p class="px-2 py-1 text-4xs uppercase tracking-wider text-slate-500 font-bold">Select Active Tenant</p>
            <button *ngFor="let tenant of tenants" 
                    (click)="selectTenant(tenant)"
                    [class.text-brand-cyan]="state.selectedTenant() === tenant"
                    class="w-full text-left px-2 py-1.5 rounded-md text-xs hover:bg-slate-800/40 text-slate-300 hover:text-white transition-all">
              {{ tenant }}
            </button>
          </div>
        </div>

        <!-- Global Search Bar trigger (Raycast style) -->
        <div class="relative w-64 md:w-80 cursor-pointer" (click)="state.toggleCommandPalette()">
          <div class="w-full h-9 rounded-lg bg-slate-950/60 hover:bg-slate-950/90 border border-brand-border-light dark:border-brand-border-dark flex items-center justify-between px-3 text-slate-400 transition-all hover:border-slate-700">
            <div class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span class="text-xs">Search everywhere...</span>
            </div>
            <kbd class="px-1.5 py-0.5 rounded bg-slate-800/80 text-4xs text-slate-400 font-mono border border-slate-700 shadow-sm">Ctrl + K</kbd>
          </div>
        </div>

        <!-- Controls: Theme Toggle -->
        <button (click)="state.toggleTheme()"
                class="w-9 h-9 rounded-lg bg-slate-900/40 hover:bg-slate-900/80 border border-brand-border-light dark:border-brand-border-dark flex items-center justify-center text-slate-300 hover:text-white transition-all relative overflow-hidden">
          <!-- Light icon -->
          <svg *ngIf="state.theme() === 'dark'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-amber-400 animate-float" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </svg>
          <!-- Dark icon -->
          <svg *ngIf="state.theme() === 'light'" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>

        <!-- Controls: Notification Center Toggle -->
        <button (click)="toggleNotifications()"
                class="w-9 h-9 rounded-lg bg-slate-900/40 hover:bg-slate-900/80 border border-brand-border-light dark:border-brand-border-dark flex items-center justify-center text-slate-300 hover:text-white transition-all relative">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <!-- Glowing Notification Badge -->
          <span *ngIf="state.unreadCount() > 0"
                class="absolute -top-1 -right-1 w-4-5 h-4-5 bg-rose-500 rounded-full flex items-center justify-center text-4xs font-bold text-white ring-2 ring-slate-950 animate-bounce">
            {{ state.unreadCount() }}
          </span>
        </button>

        <!-- Dynamic Slide-out Overlay triggers -->
        <button (click)="toggleAiDrawer()"
                class="px-3 h-9 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-purple hover:brightness-110 text-white font-semibold text-xs tracking-wider transition-all flex items-center gap-1.5 shadow-glow-cyan">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI COPILOT
        </button>

      </div>

    </header>
  `,
  styles: [`
    .text-4xs { font-size: 0.5rem; }
    .text-3xs { font-size: 0.6rem; }
    .w-4-5 { width: 1.1rem; }
    .h-4-5 { height: 1.1rem; }
  `]
})
export class NavbarComponent {
  state = inject(StateService);
  showTenantMenu = false;

  tenants = [
    'Silicon Valley Medical Corp (HQ)',
    'Saratoga Urgent Care Center',
    'Palo Alto Pharma Distribution'
  ];

  getBreadcrumb(view: string): string {
    switch (view) {
      case 'dashboard': return 'Operations Hub';
      case 'patients': return 'Patient Records';
      case 'doctors': return 'Doctor Roster';
      case 'pharmacy': return 'Pharmacy Control';
      case 'billing': return 'Billing & Invoices';
      case 'settings': return 'Global Settings';
      default: return view;
    }
  }

  toggleTenantMenu() {
    this.showTenantMenu = !this.showTenantMenu;
  }

  selectTenant(tenant: string) {
    this.state.selectedTenant.set(tenant);
    this.showTenantMenu = false;
    this.state.addNotification({
      type: 'info',
      title: 'Tenant Swapped',
      message: `Swapped view focus to ${tenant}. Access logs loaded.`,
      module: 'settings'
    });
  }

  toggleNotifications() {
    // We will just mark all notifications read when this is clicked for premium UX
    if (this.state.unreadCount() > 0) {
      this.state.markAllNotificationsAsRead();
      this.state.addNotification({
        type: 'success',
        title: 'Feed Cleared',
        message: 'All current live notifications read.',
        module: 'notifications'
      });
    } else {
      // Toggle back and force a mock notification
      this.state.addNotification({
        type: 'info',
        title: 'System Health Nominal',
        message: 'Security audits, server latency (14ms) and backup databases are operating optimally.',
        module: 'settings'
      });
    }
  }

  toggleAiDrawer() {
    // Set view to dashboard and trigger AI search/chat
    const rightPanel = document.getElementById('ai-copilot-drawer');
    if (rightPanel) {
      rightPanel.classList.toggle('translate-x-full');
    }
  }
}
