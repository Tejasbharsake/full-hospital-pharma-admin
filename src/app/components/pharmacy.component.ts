import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface Medication {
  id: string;
  name: string;
  batchCode: string;
  stock: number;
  expiryDate: string;
  daysToExpiry: number;
  tempLimit: string;
  supplier: string;
  price: number;
}

@Component({
  selector: 'app-pharmacy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      
      <!-- Top actions panel -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold tracking-tight text-white">Pharmacy Stock & Supply</h2>
          <p class="text-xs text-slate-400 font-medium mt-0.5">Cold-chain logistics, batch-expiry warnings, procurement logs.</p>
        </div>
        
        <div class="flex items-center gap-2">
          <!-- Replenish Alert Trigger -->
          <button (click)="autoReplenish()" 
                  class="px-3.5 py-1.5 bg-gradient-to-r from-brand-purple to-brand-purple-light hover:brightness-110 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-glow-purple">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.2" />
            </svg>
            Replenish Safety Levels
          </button>
        </div>
      </div>

      <!-- Main Columns: Stock grid & Scanner Simulator -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <!-- Medicine Stocks Table (2/3 columns) -->
        <div class="xl:col-span-2 glass-panel p-4 space-y-4 text-left">
          <div class="flex items-center justify-between border-b border-slate-900 pb-3">
            <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Indexed Pharmaceutical Batches</h3>
            
            <div class="flex items-center gap-4 text-3xs font-semibold">
              <span class="text-rose-400 flex items-center gap-1">
                <span class="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span> Critical safety limit (vials < 10)
              </span>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-brand-border-dark bg-slate-950/40 text-slate-500 text-3xs font-bold uppercase tracking-wider">
                  <th class="py-3 px-3">Batch Code</th>
                  <th class="py-3 px-3">Medicine Name</th>
                  <th class="py-3 px-3">Stock Count</th>
                  <th class="py-3 px-3">Expiry Matrix</th>
                  <th class="py-3 px-3">Storage Temp</th>
                  <th class="py-3 px-3">Logistics Vendor</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/60 text-xs text-slate-300">
                <tr *ngFor="let med of meds()"
                    (click)="selectedMed.set(med)"
                    [class.border-l-2]="selectedMed()?.id === med.id"
                    [class.border-l-brand-purple]="selectedMed()?.id === med.id"
                    [ngClass]="{'bg-brand-purple/5': selectedMed()?.id === med.id}"
                    [class.glow-purple-border]="med.stock < 10"
                    class="hover:bg-slate-800/20 cursor-pointer transition-all">
                  <td class="py-3.5 px-3 font-mono font-semibold text-slate-500">{{ med.batchCode }}</td>
                  <td class="py-3.5 px-3">
                    <div class="flex flex-col">
                      <span class="font-bold text-white">{{ med.name }}</span>
                      <span class="text-4xs text-slate-500 mt-0.5">Unit Price: $ {{ med.price | number:'1.2-2' }}</span>
                    </div>
                  </td>
                  <td class="py-3.5 px-3 font-bold">
                    <span [class.text-rose-400]="med.stock < 10" [class.text-white]="med.stock >= 10">
                      {{ med.stock }} Units
                    </span>
                    <p class="text-4xs text-slate-500 font-semibold" *ngIf="med.stock < 10">Restock recommended</p>
                  </td>
                  <td class="py-3.5 px-3">
                    <div class="flex flex-col">
                      <span class="font-semibold text-slate-200">{{ med.expiryDate }}</span>
                      <span [ngClass]="{
                        'text-rose-400 font-bold': med.daysToExpiry <= 30,
                        'text-amber-400 font-semibold': med.daysToExpiry > 30 && med.daysToExpiry <= 90,
                        'text-slate-500': med.daysToExpiry > 90
                      }" class="text-4xs mt-0.5">
                        {{ med.daysToExpiry }} Days remaining
                      </span>
                    </div>
                  </td>
                  <td class="py-3.5 px-3">
                    <span [class.text-brand-cyan]="med.tempLimit.includes('2°C')"
                          class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-3xs font-mono font-bold">
                      {{ med.tempLimit }}
                    </span>
                  </td>
                  <td class="py-3.5 px-3 text-slate-500 font-semibold">{{ med.supplier }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Barcode Scanner & Expiry details (1/3 columns) -->
        <div class="space-y-6">
          
          <!-- Barcode Scanner Simulator Mock -->
          <div class="glass-panel p-5 space-y-4 text-left border border-brand-purple/20 relative overflow-hidden">
            <div class="absolute -right-12 -top-12 w-20 h-20 bg-brand-purple/5 blur-xl pointer-events-none rounded-full"></div>
            
            <div class="border-b border-brand-border-dark pb-3">
              <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">RFID Barcode Scanner</h4>
              <p class="text-4xs text-slate-500 font-medium mt-0.5">Simulate optical barcode product logging</p>
            </div>

            <!-- Scanner Laser Animation Display -->
            <div class="h-28 rounded-2xl bg-slate-950 border border-brand-border-dark relative flex flex-col items-center justify-center p-3 overflow-hidden">
              
              <!-- Red Laser Beam line -->
              <div *ngIf="isScanning()" 
                   class="absolute left-0 w-full h-0.5 bg-rose-500 shadow-[0_0_10px_#ef4444] animate-bounce z-10"
                   style="animation-duration: 1.5s;"></div>

              <div class="flex flex-col items-center gap-2 relative z-0">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h2M4 8h16" />
                </svg>
                <span class="text-4xs font-mono tracking-widest text-slate-500 uppercase">
                  {{ isScanning() ? 'LASER SIGNAL SWIPE...' : 'READY FOR INPUT' }}
                </span>
              </div>
            </div>

            <!-- Trigger Button -->
            <button (click)="runMockScanner()" 
                    [disabled]="isScanning()"
                    class="w-full py-2 bg-gradient-to-r from-brand-cyan to-brand-purple hover:brightness-110 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-glow-cyan uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.952 11.952 0 01-7.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              {{ isScanning() ? 'Reading Code...' : 'Trigger Barcode Scan' }}
            </button>
          </div>

          <!-- Medicine Detail Display panel -->
          <div *ngIf="selectedMed()" class="glass-panel p-5 space-y-4 text-left">
            <div class="border-b border-brand-border-dark pb-3">
              <span class="text-4xs font-mono font-bold text-brand-purple-light uppercase tracking-wider">Product Datasheet</span>
              <h4 class="text-sm font-bold text-white mt-0.5">{{ selectedMed()?.name }}</h4>
            </div>

            <!-- Detail grid -->
            <div class="space-y-3.5 text-xs font-medium">
              <div class="flex justify-between">
                <span class="text-slate-500">Chemical Batch Reference</span>
                <span class="text-slate-200 font-mono font-bold">{{ selectedMed()?.batchCode }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Cold Chain Storage</span>
                <span class="text-brand-cyan font-mono font-bold">{{ selectedMed()?.tempLimit }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Indexed Expiry Date</span>
                <span class="text-slate-200 font-bold">{{ selectedMed()?.expiryDate }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Supplier Authority</span>
                <span class="text-slate-200 font-bold">{{ selectedMed()?.supplier }}</span>
              </div>
            </div>

            <!-- Procure action -->
            <div class="pt-2 border-t border-slate-900 flex justify-between gap-2">
              <button (click)="state.currentView.set('billing')" 
                      class="flex-1 py-1.5 bg-slate-950 border border-brand-border-dark hover:bg-slate-900 text-slate-400 hover:text-white rounded-lg text-xs transition-all font-semibold uppercase tracking-wider">
                Create PO
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
    .p-4-5 { padding: 1.15rem; }
  `]
})
export class PharmacyComponent {
  state = inject(StateService);

  isScanning = signal<boolean>(false);

  meds = signal<Medication[]>([
    {
      id: 'm1',
      name: 'Insulin Glargine (Lantus)',
      batchCode: 'BCH-PF-9022',
      stock: 7, // Low Stock Alert
      expiryDate: '12/06/2026',
      daysToExpiry: 26, // Expiring < 30 days
      tempLimit: '2°C - 8°C (Refrigerated)',
      supplier: 'Pfizer Supply Corp',
      price: 42.50
    },
    {
      id: 'm2',
      name: 'Paracetamol 500mg (Panadol)',
      batchCode: 'BCH-NV-4089',
      stock: 14200,
      expiryDate: '24/11/2028',
      daysToExpiry: 920,
      tempLimit: 'Ambient Temp (<25°C)',
      supplier: 'Novartis Logistics',
      price: 1.20
    },
    {
      id: 'm3',
      name: 'Amoxicillin 250mg Suspension',
      batchCode: 'BCH-GSK-0021',
      stock: 310,
      expiryDate: '15/09/2026',
      daysToExpiry: 120,
      tempLimit: 'Ambient Temp (<25°C)',
      supplier: 'GSK Medical Distribution',
      price: 8.90
    },
    {
      id: 'm4',
      name: 'Atorvastatin 20mg (Lipitor)',
      batchCode: 'BCH-PF-1102',
      stock: 80,
      expiryDate: '01/07/2026',
      daysToExpiry: 45,
      tempLimit: 'Ambient Temp (<25°C)',
      supplier: 'Pfizer Supply Corp',
      price: 24.00
    }
  ]);

  selectedMed = signal<Medication | null>(null);

  constructor() {
    this.selectedMed.set(this.meds()[0]);

    // Handle StateService actions! If user executes 'draft_po' or 'replenish' from AI copilot, auto replenish stock
    const originalExecute = this.state.executeAction.bind(this.state);
    this.state.executeAction = (actionCode: string) => {
      originalExecute(actionCode);
      if (actionCode === 'draft_po') {
        this.meds.update(list => 
          list.map(m => m.id === 'm1' ? { ...m, stock: 107, daysToExpiry: 360, expiryDate: '17/05/2027' } : m)
        );
        this.selectedMed.set(this.meds()[0]);
      }
    };
  }

  runMockScanner() {
    this.isScanning.set(true);

    setTimeout(() => {
      this.isScanning.set(false);
      // Automatically scan Lipitor (id: m4) and select it!
      const lipitor = this.meds().find(m => m.id === 'm4');
      if (lipitor) {
        this.selectedMed.set(lipitor);
      }

      this.state.addNotification({
        type: 'success',
        title: 'RFID Scan Decoded',
        message: 'Product: Atorvastatin (Lipitor) BCH-PF-1102 identified. Inventory matches.',
        module: 'pharmacy'
      });
    }, 2000);
  }

  autoReplenish() {
    this.state.executeAction('draft_po');
  }
}
