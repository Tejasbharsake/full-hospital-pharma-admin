import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface Bed {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'reserved';
  patient?: string;
  ward: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      
      <!-- Top Row: Dynamic Welcome and AI Insight Summary Panel -->
      <div class="glass-panel border-l-4 border-l-brand-cyan p-5 relative overflow-hidden">
        <div class="absolute -right-20 -top-20 w-60 h-60 bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 blur-3xl pointer-events-none rounded-full"></div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1">
            <h2 class="text-xl font-bold tracking-tight text-white font-sans">
              Welcome Back, {{ state.currentUser().name }}
            </h2>
            <p class="text-xs text-slate-400 font-medium">
              Active Session: <span class="text-brand-cyan font-bold">{{ state.selectedTenant() }}</span> • Latency: <span class="text-emerald-400 font-bold">14ms</span> • Clinical systems nominal.
            </p>
          </div>
          <div class="p-3 bg-slate-900/60 border border-brand-border-dark rounded-xl max-w-md flex items-start gap-2.5">
            <div class="p-1 rounded bg-brand-cyan/10 text-brand-cyan flex-shrink-0 animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div class="text-left">
              <p class="text-3xs uppercase tracking-widest text-brand-cyan font-bold">AI Clinical Assistant</p>
              <p class="text-2xs text-slate-300 font-medium leading-normal">
                "An ambulance arrival (Trauma Case #104) is expected in 3 mins. I recommend reserving <span class="text-brand-purple-light font-bold">ICU Bed 08</span> which is currently vacant."
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- KPI Widgets Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- Total Patients -->
        <div class="glass-panel p-4-5 flex flex-col justify-between h-28 relative overflow-hidden group hover:border-brand-cyan/35 transition-all">
          <div class="absolute -right-8 -top-8 w-16 h-16 bg-brand-cyan/5 blur-xl group-hover:bg-brand-cyan/15 rounded-full transition-all"></div>
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-2xs uppercase tracking-wider font-bold">Total Patient Records</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7" />
            </svg>
          </div>
          <div class="space-y-1">
            <h3 class="text-2xl font-bold text-white tracking-tight">14,809</h3>
            <span class="text-3xs font-semibold text-emerald-400 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +12.4% this month
            </span>
          </div>
        </div>

        <!-- OPD Count -->
        <div class="glass-panel p-4-5 flex flex-col justify-between h-28 relative overflow-hidden group hover:border-brand-blue/35 transition-all">
          <div class="absolute -right-8 -top-8 w-16 h-16 bg-brand-blue/5 blur-xl group-hover:bg-brand-blue/15 rounded-full transition-all"></div>
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-2xs uppercase tracking-wider font-bold">OPD Active / Daily</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-brand-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div class="space-y-1">
            <h3 class="text-2xl font-bold text-white tracking-tight">148 / 624</h3>
            <span class="text-3xs font-semibold text-emerald-400 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +8.3% vs yesterday
            </span>
          </div>
        </div>

        <!-- Emergency Cases -->
        <div class="glass-panel p-4-5 flex flex-col justify-between h-28 relative overflow-hidden group hover:border-rose-500/35 transition-all">
          <!-- Glow indicator for critical -->
          <div class="absolute -right-8 -top-8 w-16 h-16 bg-rose-550/10 blur-xl group-hover:bg-rose-550/20 rounded-full transition-all"></div>
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-2xs uppercase tracking-wider font-bold">Emergency Queue</span>
            <span class="px-2 py-0.5 rounded-full bg-rose-950 text-rose-400 border border-rose-500/20 text-4xs font-bold animate-pulse">CRITICAL</span>
          </div>
          <div class="space-y-1">
            <h3 class="text-2xl font-bold text-white tracking-tight">4 Active</h3>
            <span class="text-3xs font-semibold text-rose-400 flex items-center gap-1">
              Trauma: Siren 03 approaching
            </span>
          </div>
        </div>

        <!-- Revenue Dashboard -->
        <div class="glass-panel p-4-5 flex flex-col justify-between h-28 relative overflow-hidden group hover:border-brand-purple/35 transition-all">
          <div class="absolute -right-8 -top-8 w-16 h-16 bg-brand-purple/5 blur-xl group-hover:bg-brand-purple/15 rounded-full transition-all"></div>
          <div class="flex items-center justify-between text-slate-400">
            <span class="text-2xs uppercase tracking-wider font-bold">Daily Gross Revenue</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 8H9m3 0h3m-3 8H9m3 0h3" />
            </svg>
          </div>
          <div class="space-y-1">
            <h3 class="text-2xl font-bold text-white tracking-tight">$94,820</h3>
            <span class="text-3xs font-semibold text-emerald-400 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              +15.7% from targets
            </span>
          </div>
        </div>

      </div>

      <!-- Main Visual Section: Charts & ICU Grid -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <!-- Left: Admissions & Patient Arrivals Forecast Chart (2/3 columns) -->
        <div class="xl:col-span-2 glass-panel p-5 space-y-4">
          <div class="flex items-center justify-between border-b border-brand-border-dark pb-3">
            <div>
              <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Patient Admissions & AI Occupancy Forecast</h4>
              <p class="text-4xs text-slate-500 font-medium mt-0.5">Continuous hourly updates vs machine-learning projection curves</p>
            </div>
            
            <!-- Chart Legend -->
            <div class="flex items-center gap-4 text-3xs font-semibold">
              <div class="flex items-center gap-1.5 text-brand-cyan">
                <span class="w-2.5 h-1.5 rounded-full bg-brand-cyan"></span>
                EHR Historic
              </div>
              <div class="flex items-center gap-1.5 text-brand-purple-light">
                <span class="w-2.5 h-0.5 border-t-2 border-dashed border-brand-purple-light"></span>
                AI Predictive Path
              </div>
            </div>
          </div>

          <!-- Premium Hand-crafted SVG Chart (Stripe aesthetic) -->
          <div class="relative h-64 w-full flex items-end">
            <!-- Grid Lines -->
            <div class="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div class="w-full border-t border-slate-900/80"></div>
              <div class="w-full border-t border-slate-900/80"></div>
              <div class="w-full border-t border-slate-900/80"></div>
              <div class="w-full border-t border-slate-900/80"></div>
              <div class="w-full"></div> <!-- baseline -->
            </div>

            <!-- Custom Premium SVG Line Gradient Curve -->
            <svg class="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 600 200">
              <defs>
                <!-- Line Gradients -->
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.3"></stop>
                  <stop offset="100%" stop-color="#06b6d4" stop-opacity="0"></stop>
                </linearGradient>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#a855f7" stop-opacity="0.15"></stop>
                  <stop offset="100%" stop-color="#a855f7" stop-opacity="0"></stop>
                </linearGradient>
              </defs>

              <!-- Historic Area Fill -->
              <path d="M 0 160 Q 100 130 200 145 T 400 80 L 400 200 L 0 200 Z" fill="url(#cyanGrad)"></path>
              <!-- Prediction Area Fill -->
              <path d="M 400 80 Q 480 60 600 35 L 600 200 L 400 200 Z" fill="url(#purpleGrad)"></path>

              <!-- Historic Line -->
              <path d="M 0 160 Q 100 130 200 145 T 400 80" fill="none" stroke="#06b6d4" stroke-width="3.5" stroke-linecap="round"></path>
              <!-- Predictive Path (Dashed) -->
              <path d="M 400 80 Q 480 60 600 35" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="6,6" stroke-linecap="round"></path>

              <!-- Glowing Indicator Nodes -->
              <circle cx="400" cy="80" r="5" fill="#ffffff" stroke="#06b6d4" stroke-width="3" class="animate-pulse"></circle>
              <circle cx="600" cy="35" r="4.5" fill="#ffffff" stroke="#a855f7" stroke-width="3.5"></circle>
            </svg>

            <!-- Chart Hover Card Overlay -->
            <div class="absolute top-10 left-1/2 -translate-x-1/2 p-2 bg-slate-950/90 border border-brand-border-dark rounded-lg text-left shadow-lg pointer-events-none flex items-center gap-3">
              <div class="flex flex-col">
                <span class="text-4xs text-slate-500 font-bold uppercase">Intersection Alert</span>
                <span class="text-2xs text-white font-semibold">18:00 (Live Admissions Peak)</span>
              </div>
              <div class="flex flex-col border-l border-slate-800 pl-2">
                <span class="text-3xs text-brand-cyan font-bold">142 Cases</span>
                <span class="text-3xs text-brand-purple-light font-bold">Forecast: +14% ICU Load</span>
              </div>
            </div>

            <!-- X Axis labels -->
            <div class="absolute bottom-1 w-full flex justify-between text-4xs font-mono text-slate-500 px-2 font-bold">
              <span>08:00</span>
              <span>12:00</span>
              <span>16:00</span>
              <span>20:00 (Live)</span>
              <span>22:00 (AI Forecast)</span>
              <span>02:00 (AI Forecast)</span>
            </div>
          </div>
        </div>

        <!-- Right: ICU Bed Allocation Monitor Grid (1/3 columns) -->
        <div class="glass-panel p-5 space-y-4 flex flex-col justify-between">
          <div class="border-b border-brand-border-dark pb-3">
            <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">ICU Bed Grid Management</h4>
            <p class="text-4xs text-slate-500 font-medium mt-0.5">Click cells to manually assign, clear, or view active assignments</p>
          </div>

          <!-- Status Indicators -->
          <div class="grid grid-cols-3 gap-1.5 text-4xs font-bold text-center">
            <span class="p-1 rounded bg-slate-900 border border-emerald-500/30 text-emerald-400">Available ({{ getCount('available') }})</span>
            <span class="p-1 rounded bg-slate-900 border border-rose-500/30 text-rose-400">Occupied ({{ getCount('occupied') }})</span>
            <span class="p-1 rounded bg-slate-900 border border-brand-purple/30 text-brand-purple-light">Reserved ({{ getCount('reserved') }})</span>
          </div>

          <!-- Beds Grid -->
          <div class="grid grid-cols-4 gap-2 py-2">
            <button *ngFor="let bed of beds()" 
                    (click)="toggleBedStatus(bed)"
                    [ngClass]="{
                      'bg-emerald-950/40 border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/30': bed.status === 'available',
                      'bg-rose-950/40 border-rose-500/40 text-rose-400 hover:bg-rose-900/30': bed.status === 'occupied',
                      'bg-brand-purple/20 border-brand-purple/40 text-brand-purple-light shadow-glow-purple': bed.status === 'reserved'
                    }"
                    class="h-14 border rounded-xl flex flex-col items-center justify-center p-1.5 transition-all text-left">
              <span class="text-3xs font-mono font-bold">{{ bed.name }}</span>
              <span class="text-4xs opacity-80 mt-0.5 truncate max-w-full font-sans">
                {{ bed.status === 'available' ? 'Vacant' : (bed.patient || 'Active') }}
              </span>
            </button>
          </div>

          <!-- Bottom Alert action -->
          <div class="p-2.5 rounded-lg bg-slate-900/40 border border-brand-border-dark flex items-center justify-between text-3xs font-medium">
            <span class="text-slate-400">ICU Capacity Utilization: <strong class="text-white">88%</strong></span>
            <button (click)="state.currentView.set('patients')" class="text-brand-cyan hover:underline font-bold">Manage Admissions</button>
          </div>
        </div>

      </div>

      <!-- Bottom Row: Emergency ambulance tracker and Activity Log -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Emergency Ambulance tracking panel -->
        <div class="glass-panel p-5 space-y-4">
          <div class="border-b border-brand-border-dark pb-3 flex justify-between items-center">
            <div>
              <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Real-Time Ambulance GPS Tracking</h4>
              <p class="text-4xs text-slate-500 font-medium mt-0.5">Active vehicles with patient trauma updates</p>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-cyan-950 text-brand-cyan border border-cyan-500/20 text-4xs font-bold">1 VEHICLE APPROACHING</span>
          </div>

          <div class="space-y-3">
            <div *ngFor="let am of ambulances" 
                 [class.border-brand-cyan]="am.status === 'en-route'"
                 class="p-3 bg-slate-900/40 border border-brand-border-dark rounded-xl flex items-center justify-between transition-all">
              <div class="flex items-center gap-3">
                <!-- Vehicle Icon -->
                <div [ngClass]="{'bg-brand-cyan/10': am.status === 'en-route', 'text-brand-cyan': am.status === 'en-route'}"
                     class="w-10 h-10 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center flex-shrink-0 relative">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M21 16v-4a1 1 0 00-1-1h-7m7 5H3" />
                  </svg>
                  <!-- Siren blinker -->
                  <span *ngIf="am.status === 'en-route'" class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                </div>
                <div class="flex flex-col text-left">
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-semibold text-white">{{ am.id }}</span>
                    <span class="text-4xs text-slate-500 font-bold uppercase">{{ am.crew }}</span>
                  </div>
                  <span class="text-3xs text-slate-400 mt-0.5">{{ am.eta }} • {{ am.medicalCase }}</span>
                </div>
              </div>
              
              <!-- Tracker detail status -->
              <div class="text-right">
                <span [class.text-brand-cyan]="am.status === 'en-route'"
                      [class.text-slate-500]="am.status === 'standby'"
                      class="text-xs font-mono font-bold">{{ am.status === 'en-route' ? 'GPS En-Route' : 'Standby' }}</span>
                <p class="text-4xs text-slate-500 font-semibold mt-0.5">{{ am.location }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Real-Time Activity logs -->
        <div class="glass-panel p-5 space-y-4">
          <div class="border-b border-brand-border-dark pb-3">
            <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Clinical Activity Timeline</h4>
            <p class="text-4xs text-slate-500 font-medium mt-0.5">Real-time EHR, pharmacy receipts and test logs</p>
          </div>

          <div class="space-y-4 h-48 overflow-y-auto pr-1">
            <div *ngFor="let log of activityLogs" class="relative pl-6 pb-2 border-l border-brand-border-dark last:border-0 text-left">
              <!-- Timeline node dot -->
              <div class="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-slate-950 border-2 border-brand-cyan flex items-center justify-center shadow-glow-cyan"></div>
              
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-white">{{ log.title }}</span>
                <span class="text-4xs text-slate-500 font-mono font-bold">{{ log.time }}</span>
              </div>
              <p class="text-3xs text-slate-400 mt-1 leading-normal font-medium">{{ log.message }}</p>
              <div class="flex items-center gap-2 mt-1.5">
                <span class="text-4xs uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-brand-border-dark text-slate-500 font-bold">
                  {{ log.module }}
                </span>
                <span *ngIf="log.user" class="text-4xs text-slate-600 font-semibold">Logged by {{ log.user }}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
    .text-2xs { font-size: 0.72rem; }
    .p-4-5 { padding: 1.15rem; }
  `]
})
export class DashboardComponent {
  state = inject(StateService);

  // Signal beds so they update when the AI orders bed reserve
  beds = signal<Bed[]>([
    { id: 'b1', name: 'Bed ICU-01', status: 'occupied', patient: 'Clara O.', ward: 'ICU-A' },
    { id: 'b2', name: 'Bed ICU-02', status: 'occupied', patient: 'Arthur M.', ward: 'ICU-A' },
    { id: 'b3', name: 'Bed ICU-03', status: 'available', ward: 'ICU-A' },
    { id: 'b4', name: 'Bed ICU-04', status: 'occupied', patient: 'Sarah K.', ward: 'ICU-A' },
    { id: 'b5', name: 'Bed ICU-05', status: 'available', ward: 'ICU-B' },
    { id: 'b6', name: 'Bed ICU-06', status: 'available', ward: 'ICU-B' },
    { id: 'b7', name: 'Bed ICU-07', status: 'occupied', patient: 'Frank L.', ward: 'ICU-B' },
    { id: 'b8', name: 'Bed ICU-08', status: 'available', ward: 'ICU-B' } // Vacant
  ]);

  ambulances = [
    {
      id: 'Ambulance 03',
      crew: 'ALS Team A',
      eta: '4 mins ETA',
      medicalCase: 'Cardiac Arrest / Respiratory distress',
      status: 'en-route',
      location: 'Route 101 North (Highway)'
    },
    {
      id: 'Ambulance 09',
      crew: 'BLS Team B',
      eta: 'Standby',
      medicalCase: 'N/A',
      status: 'standby',
      location: 'Block C Bay'
    }
  ];

  activityLogs = [
    {
      title: 'Emergency Alarm Dispatched',
      message: 'ALS Ambulance 03 carrying critical cardiac case checked in GPS perimeter. Medical team pre-auth confirmed.',
      time: '18:01',
      module: 'emergency',
      user: 'EHR Dispatcher'
    },
    {
      title: 'MRI Lab Report Released',
      message: 'MRI scans for patient Clara Oswald (ID: P-9082) finalized, compiled, and compiled into PDF. Signed by Chief Alistair Vance.',
      time: '17:40',
      module: 'laboratory',
      user: 'Dr. A. Vance'
    },
    {
      title: 'Pfizer Order Drafted',
      message: 'System automatically compiled safety replenishments: Insulin Glargine (100 Vials) and drafted Purchase Order #7781.',
      time: '16:55',
      module: 'pharmacy',
      user: 'State Engine'
    },
    {
      title: 'Insurance Claim Filed',
      message: 'Apre-auth surgical request for Marcus Brody (Claim: C-8890) filed successfully with Blue Cross Blue Shield.',
      time: '15:20',
      module: 'billing',
      user: 'Finance Assistant'
    }
  ];

  constructor() {
    // Monitor StateService actions! If user runs 'reserve_bed' from AI Copilot, reserve Bed ICU-08
    const originalExecute = this.state.executeAction.bind(this.state);
    this.state.executeAction = (actionCode: string) => {
      originalExecute(actionCode);
      if (actionCode === 'reserve_bed') {
        this.beds.update(list => 
          list.map(b => b.id === 'b8' ? { ...b, status: 'reserved', patient: 'Case #104' } : b)
        );
      }
    };
  }

  getCount(status: Bed['status']): number {
    return this.beds().filter(b => b.status === status).length;
  }

  toggleBedStatus(bed: Bed) {
    // Toggle between available and occupied for interactive UI UX
    this.beds.update(list => 
      list.map(b => {
        if (b.id === bed.id) {
          const nextStatus = b.status === 'available' ? 'occupied' : b.status === 'occupied' ? 'reserved' : 'available';
          const nextPatient = nextStatus === 'occupied' ? 'Manual P.' : nextStatus === 'reserved' ? 'Case #104' : undefined;
          return { ...b, status: nextStatus, patient: nextPatient };
        }
        return b;
      })
    );

    this.state.addNotification({
      type: 'info',
      title: 'ICU Grid Updated',
      message: `Bed ${bed.name} status manually set to occupied.`,
      module: 'ipd'
    });
  }
}
