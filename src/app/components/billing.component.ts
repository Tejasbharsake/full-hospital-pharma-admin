import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface Invoice {
  id: string;
  patientName: string;
  date: string;
  totalAmount: number;
  gstAmount: number;
  insuranceShare: number;
  netPayable: number;
  status: 'settled' | 'pending' | 'draft-po';
  paymentMode?: string;
}

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      
      <!-- Banner Ribbon -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold tracking-tight text-white">Financial & Billing Ledger</h2>
          <p class="text-xs text-slate-400 font-medium mt-0.5">Unified ledger mapping patient payments, insurance claims, and supplier POs.</p>
        </div>

        <div class="flex items-center gap-2">
          <!-- Claims Summary -->
          <div class="p-1.5 rounded-xl bg-slate-950/60 border border-brand-border-dark flex items-center gap-2 text-3xs font-bold px-3 text-slate-400">
            <span>Pre-Auth Rate: <strong class="text-emerald-400">97.8%</strong></span>
            <span>•</span>
            <span>Claims Settled: <strong class="text-white">1,489</strong></span>
          </div>
        </div>
      </div>

      <!-- Main Layout Columns -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <!-- Left: Invoices & Receipts Table (2/3 columns) -->
        <div class="xl:col-span-2 glass-panel p-4 space-y-4 text-left">
          <div class="flex items-center justify-between border-b border-slate-900 pb-3">
            <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Invoices & Procurement Orders</h3>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-brand-border-dark bg-slate-950/40 text-slate-500 text-3xs font-bold uppercase tracking-wider">
                  <th class="py-3 px-3">Reference ID</th>
                  <th class="py-3 px-3">Subject / Patient</th>
                  <th class="py-3 px-3">Base & GST</th>
                  <th class="py-3 px-3">Insurance Share</th>
                  <th class="py-3 px-3">Net Due</th>
                  <th class="py-3 px-3">Payment Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/60 text-xs text-slate-300">
                <tr *ngFor="let inv of invoices()"
                    (click)="selectedInvoice.set(inv)"
                    [class.border-l-2]="selectedInvoice()?.id === inv.id"
                    [class.border-l-brand-cyan]="selectedInvoice()?.id === inv.id"
                    [ngClass]="{'bg-brand-blue/5': selectedInvoice()?.id === inv.id}"
                    class="hover:bg-slate-800/20 cursor-pointer transition-all">
                  <td class="py-3.5 px-3 font-mono font-semibold text-slate-500">{{ inv.id }}</td>
                  <td class="py-3.5 px-3">
                    <div class="flex flex-col">
                      <span class="font-bold text-white">{{ inv.patientName }}</span>
                      <span class="text-4xs text-slate-500 mt-0.5">Compiled Date: {{ inv.date }}</span>
                    </div>
                  </td>
                  <td class="py-3.5 px-3 font-semibold">
                    <div class="flex flex-col">
                      <span>$ {{ inv.totalAmount | number:'1.2-2' }}</span>
                      <span class="text-4xs text-slate-500 mt-0.5">GST 18%: $ {{ inv.gstAmount | number:'1.2-2' }}</span>
                    </div>
                  </td>
                  <td class="py-3.5 px-3 font-semibold text-slate-400">
                    $ {{ inv.insuranceShare | number:'1.2-2' }}
                  </td>
                  <td class="py-3.5 px-3 font-bold text-white">
                    $ {{ inv.netPayable | number:'1.2-2' }}
                  </td>
                  <td class="py-3.5 px-3">
                    <span [ngClass]="{
                      'bg-emerald-950 text-emerald-400 border border-emerald-500/20': inv.status === 'settled',
                      'bg-amber-950 text-amber-400 border border-amber-500/20': inv.status === 'pending',
                      'bg-brand-purple/20 text-brand-purple-light border border-brand-purple/35 shadow-glow-purple': inv.status === 'draft-po'
                    }" class="px-2.5 py-0.5 rounded text-4xs font-bold uppercase">
                      {{ inv.status === 'draft-po' ? 'PO DRAFT' : inv.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Right: QR Code settle & claim tracker (1/3 columns) -->
        <div class="space-y-6">
          
          <!-- QR Payment Code widget -->
          <div *ngIf="selectedInvoice()" class="glass-panel p-5 space-y-4 text-left border border-brand-cyan/20 relative overflow-hidden">
            <div class="absolute -right-12 -top-12 w-20 h-20 bg-brand-cyan/5 blur-xl pointer-events-none rounded-full"></div>
            
            <div class="border-b border-brand-border-dark pb-3">
              <span class="text-4xs font-mono font-bold text-brand-cyan uppercase tracking-wider">Checkout Terminal</span>
              <h4 class="text-sm font-bold text-white mt-0.5">Pay Bill: {{ selectedInvoice()?.id }}</h4>
            </div>

            <!-- Dynamic QR Code Card -->
            <div class="p-4 bg-slate-950 rounded-2xl flex flex-col items-center justify-center space-y-3 relative group cursor-pointer"
                 (click)="settleInvoice()">
              
              <!-- QR Block -->
              <div class="w-32 h-32 bg-white p-2.5 rounded-xl shadow-glow-cyan flex items-center justify-center relative">
                <div class="grid grid-cols-5 gap-1.5 w-full h-full opacity-90">
                  <div class="bg-black rounded-xs"></div><div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div>
                </div>
                <span class="absolute inset-0 bg-brand-cyan/95 text-white text-xs font-extrabold flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                  <span>SETTLE BILL</span>
                  <span class="text-4xs mt-1">$ {{ selectedInvoice()?.netPayable | number:'1.2-2' }} DUE</span>
                </span>
              </div>

              <div class="text-center font-semibold text-slate-500 text-3xs uppercase tracking-wide">
                {{ selectedInvoice()?.status === 'settled' ? 'INVOICE PAID ✅' : 'CLICK SCAN TO SETTLE' }}
              </div>
            </div>

            <!-- Pre-auth status progression slider -->
            <div class="space-y-2.5">
              <span class="text-3xs uppercase tracking-wider text-slate-500 font-bold">Insurance Claim Clearance Pipeline</span>
              <div class="space-y-1.5 text-xs">
                <div class="flex justify-between font-semibold text-slate-300">
                  <span>BCBS Pre-Auth Settlement</span>
                  <span class="text-brand-cyan">Clearance Approved</span>
                </div>
                <!-- Progress Line -->
                <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                  <div class="bg-brand-cyan h-full shadow-glow-cyan" style="width: 100%;"></div>
                </div>
              </div>
            </div>

          </div>

          <!-- PO draft confirmation box if Pfizer active -->
          <div *ngIf="selectedInvoice()?.status === 'draft-po'" 
               class="p-4 bg-brand-purple/10 border border-brand-purple/30 rounded-xl space-y-2 text-left">
            <span class="text-3xs uppercase tracking-wider text-brand-purple-light font-bold">Supplier Draft Pending Signoff</span>
            <p class="text-xs text-slate-300 leading-relaxed font-medium">
              This purchase order was auto-compiled by the AI Clinical Copilot. Click button below to release dispatch coordinates and notify supplier Pfizer Corp.
            </p>
            <button (click)="approvePo()" 
                    class="w-full py-1.5 bg-gradient-to-r from-brand-cyan to-brand-purple text-white text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-glow-cyan">
              Release Procurement PO
            </button>
          </div>

        </div>

      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
  `]
})
export class BillingComponent {
  state = inject(StateService);

  invoices = signal<Invoice[]>([
    {
      id: 'INV-8890',
      patientName: 'Clara Oswald (EHR: P-9082)',
      date: '17/05/2026',
      totalAmount: 1800.00,
      gstAmount: 324.00,
      insuranceShare: 1600.00,
      netPayable: 524.00,
      status: 'pending',
      paymentMode: 'Aegis Wallet'
    },
    {
      id: 'INV-4412',
      patientName: 'John Doe (EHR: P-1024)',
      date: '17/05/2026',
      totalAmount: 120.00,
      gstAmount: 21.60,
      insuranceShare: 90.00,
      netPayable: 51.60,
      status: 'settled',
      paymentMode: 'Credit Card / Visa'
    },
    {
      id: 'PO-7781',
      patientName: 'Pfizer Distribution Corp (Supplier)',
      date: '17/05/2026',
      totalAmount: 4250.00,
      gstAmount: 765.00,
      insuranceShare: 0,
      netPayable: 5015.00,
      status: 'draft-po'
    }
  ]);

  selectedInvoice = signal<Invoice | null>(null);

  constructor() {
    this.selectedInvoice.set(this.invoices()[0]);

    // Handle StateService actions! If user executes 'draft_po' from AI copilot, append Pfizer PO in pending draft status
    const originalExecute = this.state.executeAction.bind(this.state);
    this.state.executeAction = (actionCode: string) => {
      originalExecute(actionCode);
      if (actionCode === 'draft_po') {
        const pfizerPoExists = this.invoices().some(inv => inv.id === 'PO-7781');
        if (!pfizerPoExists) {
          const newPo: Invoice = {
            id: 'PO-7781',
            patientName: 'Pfizer Distribution Corp (Supplier)',
            date: '17/05/2026',
            totalAmount: 4250.00,
            gstAmount: 765.00,
            insuranceShare: 0,
            netPayable: 5015.00,
            status: 'draft-po'
          };
          this.invoices.update(list => [newPo, ...list]);
        }
        // Jump to PO-7781 selection
        const pfizer = this.invoices().find(inv => inv.id === 'PO-7781');
        if (pfizer) {
          this.selectedInvoice.set(pfizer);
        }
      }
    };
  }

  settleInvoice() {
    const inv = this.selectedInvoice();
    if (!inv || inv.status === 'settled') return;

    this.invoices.update(list => 
      list.map(i => {
        if (i.id === inv.id) {
          const updated = { ...i, status: 'settled' as const };
          this.selectedInvoice.set(updated);
          return updated;
        }
        return i;
      })
    );

    this.state.addNotification({
      type: 'success',
      title: 'Invoice Settled',
      message: `Payment of $ ${inv.netPayable} received successfully. Receipt generated.`,
      module: 'billing'
    });
  }

  approvePo() {
    const inv = this.selectedInvoice();
    if (!inv) return;

    this.invoices.update(list => 
      list.map(i => {
        if (i.id === inv.id) {
          const updated = { ...i, status: 'settled' as const };
          this.selectedInvoice.set(updated);
          return updated;
        }
        return i;
      })
    );

    this.state.addNotification({
      type: 'success',
      title: 'Procurement PO Transmitted',
      message: 'PO #7781 successfully released. Supplier Pfizer notified to dispatch drug crates.',
      module: 'pharmacy'
    });
  }
}
