import { Component, inject, ElementRef, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Backdrop Blur Overlay -->
    <div *ngIf="state.commandPaletteOpen()" 
         class="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-start justify-center pt-24 px-4 transition-all duration-300"
         (click)="closePalette()">
      
      <!-- Command Center Window -->
      <div class="w-full max-w-2xl bg-brand-navy/95 border border-brand-border-light dark:border-brand-border-dark shadow-premium rounded-2xl overflow-hidden glass-panel flex flex-col max-h-[500px]"
           (click)="$event.stopPropagation()">
        
        <!-- Input Header -->
        <div class="flex items-center gap-3 px-4 py-3 border-b border-brand-border-light dark:border-brand-border-dark bg-slate-950/40">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input #searchInput 
                 type="text" 
                 [value]="state.searchQuery()"
                 (input)="onSearchInput($event)"
                 placeholder="Type a command or search record (e.g. Clara, Insulin, Doctor, Bed)..." 
                 class="w-full bg-transparent border-0 outline-none text-slate-100 text-sm placeholder-slate-500 font-sans" />
          <button (click)="closePalette()" 
                  class="px-2 py-0.5 rounded bg-slate-900 border border-brand-border-dark text-slate-500 text-3xs font-mono hover:text-white transition-all">
            ESC
          </button>
        </div>

        <!-- Palette Contents -->
        <div class="flex-1 overflow-y-auto p-2 space-y-3">
          
          <!-- Query Search Results -->
          <div *ngIf="state.searchQuery().trim() !== ''" class="space-y-1">
            <p class="px-2 py-1 text-4xs uppercase tracking-widest text-slate-500 font-bold">Search Results</p>
            <div *ngIf="state.filteredSearchResults().length === 0" class="p-4 text-center text-xs text-slate-500">
              No matching records found. Try typing <span class="text-brand-cyan font-semibold">"Clara"</span>, <span class="text-brand-cyan font-semibold">"Insulin"</span>, or <span class="text-brand-cyan font-semibold">"Vance"</span>.
            </div>
            <button *ngFor="let result of state.filteredSearchResults()"
                    (click)="triggerResult(result.route)"
                    class="w-full text-left p-2.5 rounded-xl hover:bg-slate-800/40 border border-transparent hover:border-brand-border-dark flex items-center justify-between transition-all group">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:text-brand-cyan transition-colors">
                  {{ result.category[0] }}
                </div>
                <div class="flex flex-col text-left">
                  <span class="text-xs font-semibold text-white">{{ result.title }}</span>
                  <span class="text-3xs text-slate-500">{{ result.description }}</span>
                </div>
              </div>
              <span class="text-4xs uppercase tracking-widest text-slate-600 bg-slate-950 px-2 py-0.5 rounded border border-slate-900 font-bold group-hover:text-brand-cyan transition-colors">
                {{ result.category }}
              </span>
            </button>
          </div>

          <!-- Static Menu Options (When search input is empty) -->
          <div *ngIf="state.searchQuery().trim() === ''" class="space-y-3">
            
            <!-- Quick Actions -->
            <div class="space-y-1">
              <p class="px-2 py-1 text-4xs uppercase tracking-widest text-slate-500 font-bold">Quick Operations</p>
              <button *ngFor="let action of quickActions"
                      (click)="triggerAction(action.code)"
                      class="w-full text-left p-2.5 rounded-xl hover:bg-slate-800/40 border border-transparent hover:border-brand-border-dark flex items-center justify-between transition-all group">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-brand-purple group-hover:text-brand-cyan transition-all">
                    <span [innerHTML]="action.iconSvg"></span>
                  </div>
                  <div class="flex flex-col text-left">
                    <span class="text-xs font-semibold text-white group-hover:text-brand-cyan transition-colors">{{ action.label }}</span>
                    <span class="text-3xs text-slate-500">{{ action.desc }}</span>
                  </div>
                </div>
                <span class="text-4xs font-mono text-slate-600 group-hover:text-brand-cyan">Action</span>
              </button>
            </div>

            <!-- Quick Navigation -->
            <div class="space-y-1">
              <p class="px-2 py-1 text-4xs uppercase tracking-widest text-slate-500 font-bold">Jump To Section</p>
              <div class="grid grid-cols-2 gap-1">
                <button *ngFor="let nav of navShortcuts"
                        (click)="triggerNavigation(nav.view)"
                        class="text-left p-2.5 rounded-xl hover:bg-slate-800/40 border border-transparent hover:border-brand-border-dark flex items-center gap-3 transition-all group">
                  <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-brand-cyan transition-all">
                    <span [innerHTML]="nav.iconSvg"></span>
                  </div>
                  <div class="flex flex-col">
                    <span class="text-xs font-semibold text-white group-hover:text-brand-cyan transition-colors">{{ nav.label }}</span>
                  </div>
                </button>
              </div>
            </div>

          </div>

        </div>

        <!-- Footer Help -->
        <div class="px-4 py-2 border-t border-brand-border-light dark:border-brand-border-dark bg-slate-950/80 flex items-center justify-between text-4xs text-slate-500 font-medium">
          <div class="flex items-center gap-2">
            <span>Use <kbd class="px-1 py-0.5 rounded bg-slate-900 border border-slate-800">↑↓</kbd> to navigate</span>
            <span>•</span>
            <span><kbd class="px-1 py-0.5 rounded bg-slate-900 border border-slate-800">Enter</kbd> to select</span>
          </div>
          <span>Aegis Intelligence Terminal</span>
        </div>

      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
  `]
})
export class CommandPaletteComponent {
  state = inject(StateService);

  @ViewChild('searchInput') searchInputElement!: ElementRef<HTMLInputElement>;

  constructor() {
    // Focus search input when palette opens
    effect(() => {
      if (this.state.commandPaletteOpen()) {
        setTimeout(() => {
          this.searchInputElement?.nativeElement?.focus();
        }, 100);
      }
    });
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.state.searchQuery.set(value);
  }

  closePalette() {
    this.state.commandPaletteOpen.set(false);
    this.state.searchQuery.set('');
  }

  triggerResult(route: string) {
    this.state.currentView.set(route);
    this.closePalette();
  }

  triggerNavigation(view: string) {
    this.state.currentView.set(view);
    this.closePalette();
  }

  triggerAction(code: string) {
    if (code === 'theme') {
      this.state.toggleTheme();
    } else {
      this.state.executeAction(code);
    }
    this.closePalette();
  }

  quickActions = [
    {
      code: 'reserve_bed',
      label: 'Allocate ICU Bed 08',
      desc: 'Instantly reserve the open ICU slot for trauma team use',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>`
    },
    {
      code: 'draft_po',
      label: 'Draft Pfizer Insulin Order',
      desc: 'Initiate auto-draft purchase order for 100 vials of insulin',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.952 11.952 0 01-7.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`
    },
    {
      code: 'theme',
      label: 'Toggle Dark / Light Theme',
      desc: 'Swap system visual modes instantly',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`
    }
  ];

  navShortcuts = [
    {
      view: 'dashboard',
      label: 'Operations Hub',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" /></svg>`
    },
    {
      view: 'patients',
      label: 'Patient Records',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7" /></svg>`
    },
    {
      view: 'doctors',
      label: 'Doctor Roster',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4" /></svg>`
    },
    {
      view: 'pharmacy',
      label: 'Pharmacy Control',
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477" /></svg>`
    }
  ];
}
