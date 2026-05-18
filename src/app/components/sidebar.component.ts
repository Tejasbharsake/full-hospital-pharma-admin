import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface NavItem {
  id: string;
  label: string;
  iconSvg: string;
  category: 'core' | 'backoffice' | 'intelligence' | 'admin';
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-full flex flex-col glass-panel border-r border-brand-border-light dark:border-brand-border-dark transition-all duration-300"
         [ngClass]="{'w-64': !isCollapsed, 'w-20': isCollapsed}">
      
      <!-- Workspace / Branding Header -->
      <div class="p-5 flex items-center gap-3 border-b border-brand-border-light dark:border-brand-border-dark relative overflow-hidden">
        <!-- Accent Neon Circle Background -->
        <div class="absolute -top-10 -left-10 w-20 h-20 bg-brand-cyan/20 blur-xl pointer-events-none rounded-full"></div>
        
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center flex-shrink-0 shadow-glow-cyan animate-pulse-ring">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        
        <div class="flex flex-col text-left transition-opacity duration-300" [ngClass]="{'opacity-0 hidden': isCollapsed, 'opacity-100': !isCollapsed}">
          <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            AEGIS
          </span>
          <span class="text-xs font-medium text-brand-cyan tracking-widest uppercase">
            HEALTH SYSTEMS
          </span>
        </div>
      </div>

      <!-- Workspace Selection Toggles -->
      <div class="p-3" *ngIf="!isCollapsed">
        <div class="p-1 rounded-xl bg-slate-950/60 border border-brand-border-dark flex items-center gap-1">
          <button (click)="state.currentWorkspace.set('hospital')"
                  [ngClass]="{'bg-brand-blue/20 text-brand-cyan border border-brand-cyan/30 shadow-glow-cyan': state.currentWorkspace() === 'hospital', 'text-slate-400 hover:text-slate-200': state.currentWorkspace() !== 'hospital'}"
                  class="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5">
            Hospital
          </button>
          <button (click)="state.currentWorkspace.set('pharma')"
                  [ngClass]="{'bg-brand-purple/20 text-brand-purple-light border border-brand-purple/30 shadow-glow-purple': state.currentWorkspace() === 'pharma', 'text-slate-400 hover:text-slate-200': state.currentWorkspace() !== 'pharma'}"
                  class="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5">
            Pharma Hub
          </button>
        </div>
      </div>

      <!-- Collapsed Workspace Indicators -->
      <div class="p-2 flex flex-col items-center gap-2" *ngIf="isCollapsed">
        <button (click)="state.currentWorkspace.set('hospital')"
                [ngClass]="{'bg-brand-blue/25 text-brand-cyan border border-brand-cyan/40 shadow-glow-cyan': state.currentWorkspace() === 'hospital'}"
                class="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all">
          H
        </button>
        <button (click)="state.currentWorkspace.set('pharma')"
                [ngClass]="{'bg-brand-purple/25 text-brand-purple-light border border-brand-purple/40 shadow-glow-purple': state.currentWorkspace() === 'pharma'}"
                class="w-10 h-10 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all">
          P
        </button>
      </div>

      <!-- Navigation Content -->
      <div class="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        
        <!-- Core Category -->
        <div class="space-y-1">
          <p class="px-3 text-2xs uppercase tracking-wider text-slate-500 font-bold transition-all" *ngIf="!isCollapsed">
            Clinical Operations
          </p>
          <div class="space-y-0.5">
            <ng-container *ngFor="let item of navItems">
              <button *ngIf="item.category === 'core'"
                      (click)="state.currentView.set(item.id)"
                      [ngClass]="{'bg-slate-800/40 text-brand-cyan border-l-2 border-brand-cyan shadow-glow-cyan/5': state.currentView() === item.id, 'text-slate-400 hover:text-white hover:bg-slate-800/20': state.currentView() !== item.id}"
                      class="w-full flex items-center gap-3.5 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200">
                <span class="flex-shrink-0" [innerHTML]="item.iconSvg"></span>
                <span class="transition-opacity duration-200" [ngClass]="{'opacity-0 hidden': isCollapsed}">{{ item.label }}</span>
              </button>
            </ng-container>
          </div>
        </div>

        <!-- Backoffice Category -->
        <div class="space-y-1">
          <p class="px-3 text-2xs uppercase tracking-wider text-slate-500 font-bold transition-all" *ngIf="!isCollapsed">
            Management & Supply
          </p>
          <div class="space-y-0.5">
            <ng-container *ngFor="let item of navItems">
              <button *ngIf="item.category === 'backoffice'"
                      (click)="state.currentView.set(item.id)"
                      [ngClass]="{'bg-slate-800/40 text-brand-purple-light border-l-2 border-brand-purple shadow-glow-purple/5': state.currentView() === item.id, 'text-slate-400 hover:text-white hover:bg-slate-800/20': state.currentView() !== item.id}"
                      class="w-full flex items-center gap-3.5 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200">
                <span class="flex-shrink-0" [innerHTML]="item.iconSvg"></span>
                <span class="transition-opacity duration-200" [ngClass]="{'opacity-0 hidden': isCollapsed}">{{ item.label }}</span>
              </button>
            </ng-container>
          </div>
        </div>

        <!-- Admin Category -->
        <div class="space-y-1">
          <p class="px-3 text-2xs uppercase tracking-wider text-slate-500 font-bold transition-all" *ngIf="!isCollapsed">
            System Admin
          </p>
          <div class="space-y-0.5">
            <ng-container *ngFor="let item of navItems">
              <button *ngIf="item.category === 'admin'"
                      (click)="state.currentView.set(item.id)"
                      [ngClass]="{'bg-slate-800/40 text-brand-cyan border-l-2 border-brand-cyan': state.currentView() === item.id, 'text-slate-400 hover:text-white hover:bg-slate-800/20': state.currentView() !== item.id}"
                      class="w-full flex items-center gap-3.5 py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200">
                <span class="flex-shrink-0" [innerHTML]="item.iconSvg"></span>
                <span class="transition-opacity duration-200" [ngClass]="{'opacity-0 hidden': isCollapsed}">{{ item.label }}</span>
              </button>
            </ng-container>
          </div>
        </div>

      </div>

      <!-- Sidebar Footer / Collapse Toggle -->
      <div class="p-3 border-t border-brand-border-light dark:border-brand-border-dark flex flex-col gap-3">
        <!-- User Info Badge -->
        <div class="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-800/20 transition-all cursor-pointer">
          <img [src]="state.currentUser().avatar" class="w-9 h-9 rounded-lg border border-brand-border-dark shadow-glow-cyan" alt="avatar" />
          <div class="flex flex-col text-left overflow-hidden transition-opacity" [ngClass]="{'opacity-0 hidden': isCollapsed}">
            <span class="text-xs font-semibold text-white truncate">{{ state.currentUser().name }}</span>
            <span class="text-3xs text-slate-500 truncate">{{ state.currentUser().role }}</span>
          </div>
        </div>

        <!-- Collapse Button -->
        <button (click)="toggleCollapse()"
                class="w-full py-1.5 flex items-center justify-center text-slate-400 hover:text-white bg-slate-900/40 hover:bg-slate-900/80 border border-brand-border-dark rounded-lg transition-all text-xs font-semibold gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform duration-300" [ngClass]="{'rotate-180': isCollapsed}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
          <span *ngIf="!isCollapsed">Collapse</span>
        </button>
      </div>

    </div>
  `,
  styles: [`
    .text-2xs { font-size: 0.65rem; letter-spacing: 0.075em; }
    .text-3xs { font-size: 0.55rem; }
    ::-webkit-scrollbar {
      width: 4px;
    }
  `]
})
export class SidebarComponent {
  state = inject(StateService);
  isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  // Raw SVG configurations for lightweight, fast icons
  navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Operations Hub',
      category: 'core',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>`
    },
    {
      id: 'patients',
      label: 'Patient Records',
      category: 'core',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`
    },
    {
      id: 'doctors',
      label: 'Doctor Roster',
      category: 'core',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.952 11.952 0 01-7.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`
    },
    {
      id: 'pharmacy',
      label: 'Pharmacy Control',
      category: 'backoffice',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`
    },
    {
      id: 'billing',
      label: 'Billing & Invoices',
      category: 'backoffice',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 8h6m-5 4h3m-7 8h10a2 2 0 002-2V6a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>`
    },
    {
      id: 'settings',
      label: 'Global Settings',
      category: 'admin',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`
    }
  ];
}
