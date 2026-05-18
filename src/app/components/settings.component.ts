import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 text-left">
      
      <!-- Page Header -->
      <div>
        <h2 class="text-xl font-bold tracking-tight text-white">System Settings</h2>
        <p class="text-xs text-slate-400 font-medium mt-0.5">Control organization workspace, branding tokens, security policies, and email alerts.</p>
      </div>

      <!-- Main Layout Columns -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Form and Switchers -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Theme & Display Mode Card -->
          <div class="glass-panel p-5 space-y-4">
            <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Visual Interface Configuration</h3>
            
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 bg-slate-950/60 border border-brand-border-dark rounded-xl">
              <div>
                <span class="text-xs font-bold text-white">Interface Theme Mode</span>
                <p class="text-4xs text-slate-500 font-semibold mt-0.5">Switch between premium dark neon mode and clinical light mode.</p>
              </div>
              
              <div class="flex gap-2">
                <button (click)="state.theme.set('dark')"
                        [ngClass]="{
                          'bg-brand-blue/20': state.theme() === 'dark',
                          'border-brand-cyan/40': state.theme() === 'dark'
                        }"
                        [class.text-brand-cyan]="state.theme() === 'dark'"
                        class="px-4 py-2 border border-brand-border-dark bg-slate-900 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition-all shadow-sm">
                  Dark Neon
                </button>
                <button (click)="state.theme.set('light')"
                        [ngClass]="{
                          'bg-brand-blue/20': state.theme() === 'light',
                          'border-brand-cyan/40': state.theme() === 'light'
                        }"
                        [class.text-brand-cyan]="state.theme() === 'light'"
                        class="px-4 py-2 border border-brand-border-dark bg-slate-900 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition-all shadow-sm">
                  Light Glass
                </button>
              </div>
            </div>
          </div>

          <!-- Organizational Branding Form -->
          <div class="glass-panel p-5 space-y-4">
            <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Organization Branding Parameters</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Institution Name</label>
                <input #corpName type="text" [value]="state.selectedTenant()" 
                       class="w-full bg-slate-950 border border-brand-border-dark px-3.5 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
              </div>
              <div class="space-y-1.5">
                <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Facility Code Reference</label>
                <input type="text" value="SV-HQ-CAMPUS-01" disabled 
                       class="w-full bg-slate-950/50 border border-slate-900 px-3.5 py-2 text-xs text-slate-600 rounded-lg outline-none cursor-not-allowed" />
              </div>
              <div class="space-y-1.5">
                <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Admin Email Server (SMTP)</label>
                <input #smtpServer type="text" value="smtp.aegissystems.co" 
                       class="w-full bg-slate-950 border border-brand-border-dark px-3.5 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
              </div>
              <div class="space-y-1.5">
                <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Secure Port</label>
                <input type="number" value="587" 
                       class="w-full bg-slate-950 border border-brand-border-dark px-3.5 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
              </div>
            </div>

            <div class="flex justify-end pt-2">
              <button (click)="saveBranding(corpName.value, smtpServer.value)" 
                      class="px-5 py-2 bg-brand-cyan hover:brightness-110 text-white text-xs font-bold rounded-lg transition-all shadow-glow-cyan">
                Save System Parameters
              </button>
            </div>
          </div>

        </div>

        <!-- Right 1 Col: Security and Preferences sliders -->
        <div class="space-y-6">
          
          <div class="glass-panel p-5 space-y-4">
            <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Clinical Alerts & Safety Sliders</h3>
            
            <div class="space-y-4 text-xs font-medium">
              <!-- Safety stock limit slider -->
              <div class="space-y-1.5">
                <div class="flex justify-between text-slate-300 font-semibold">
                  <span>Pharmacy Restock Threshold</span>
                  <span class="text-brand-purple-light">10 Units</span>
                </div>
                <input type="range" min="5" max="50" value="10" 
                       class="w-full accent-brand-purple h-1 rounded bg-slate-900 border border-slate-800" />
                <p class="text-4xs text-slate-500 font-medium">Triggers automated purchase drafting if stock drops below this value.</p>
              </div>

              <!-- Siren alert toggle -->
              <div class="flex items-center justify-between p-3 bg-slate-950/60 border border-brand-border-dark rounded-xl">
                <div>
                  <span class="text-xs font-bold text-white">Trauma Audio Blinker</span>
                  <p class="text-4xs text-slate-500 font-semibold mt-0.5">Play urgent alert siren on ambulance checkin.</p>
                </div>
                <!-- Toggle switch -->
                <button (click)="alertAudio.set(!alertAudio())" 
                        [class.bg-brand-blue]="alertAudio()" 
                        [class.bg-slate-900]="!alertAudio()"
                        class="w-10 h-5-5 rounded-full p-0.5 border border-brand-border-dark transition-colors relative flex items-center">
                  <span [class.translate-x-4-5]="alertAudio()"
                        class="w-4 h-4 rounded-full bg-white transition-transform duration-200 block shadow-md"></span>
                </button>
              </div>
            </div>

          </div>

          <!-- Support diagnostics box -->
          <div class="p-4 bg-slate-900/60 border border-brand-border-dark rounded-xl text-left space-y-1.5">
            <span class="text-3xs uppercase tracking-wider text-slate-500 font-bold">EHR Diagnostic Stats</span>
            <div class="space-y-1 text-3xs font-semibold text-slate-400">
              <p>Node Status: <strong class="text-emerald-400">HEALTHY</strong></p>
              <p>Crypto Registry: <strong class="text-slate-300">RFID SYNCED</strong></p>
              <p>Session Lease: <strong class="text-brand-cyan">23 hours left</strong></p>
            </div>
          </div>

        </div>

      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
    .h-5-5 { height: 1.35rem; }
    .translate-x-4-5 { transform: translateX(1.15rem); }
  `]
})
export class SettingsComponent {
  state = inject(StateService);

  alertAudio = signal<boolean>(true);

  saveBranding(name: string, smtp: string) {
    if (!name.trim()) return;

    this.state.selectedTenant.set(name);
    
    this.state.addNotification({
      type: 'success',
      title: 'Branding Saved',
      message: `System parameters successfully updated. Server context changed to SMTP ${smtp}.`,
      module: 'settings'
    });
  }
}
