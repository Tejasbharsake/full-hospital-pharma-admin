import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  status: 'ICU' | 'OPD' | 'Discharged';
  assignedDoctor: string;
  insurance: string;
  bloodType: string;
  allergies: string;
  lastVisit: string;
}

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      
      <!-- Top Action Ribbon -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold tracking-tight text-white">EHR Patient Records</h2>
          <p class="text-xs text-slate-400 font-medium mt-0.5">Centralized Electronic Health Registry. Multi-facility compliant.</p>
        </div>

        <div class="flex items-center gap-2">
          <!-- CSV Export Button -->
          <button (click)="exportCSV()" 
                  class="px-3 py-1.5 bg-slate-900 border border-brand-border-dark text-slate-400 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export Sheet
          </button>
          
          <!-- New Patient Trigger -->
          <button (click)="isRegistering.set(!isRegistering())" 
                  class="px-3.5 py-1.5 bg-brand-cyan hover:brightness-110 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-glow-cyan">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            {{ isRegistering() ? 'Show Records' : 'Register Patient' }}
          </button>
        </div>
      </div>

      <!-- Registration Form Component (Collapsible) -->
      <div *ngIf="isRegistering()" class="glass-panel p-5 space-y-4 border border-brand-cyan/20">
        <h3 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Fast Patient Intake Registration</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Full Legal Name</label>
            <input #pName type="text" placeholder="John Q. Doe" class="w-full bg-slate-950 border border-brand-border-dark px-3 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
          </div>
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Age & Gender</label>
            <div class="flex gap-2">
              <input #pAge type="number" placeholder="42" class="w-1/3 bg-slate-950 border border-brand-border-dark px-3 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
              <select #pGender class="w-2/3 bg-slate-950 border border-brand-border-dark px-2 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Blood Group</label>
            <select #pBlood class="w-full bg-slate-950 border border-brand-border-dark px-2 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all">
              <option value="O+">O Positive (O+)</option>
              <option value="O-">O Negative (O-)</option>
              <option value="A+">A Positive (A+)</option>
              <option value="B+">B Positive (B+)</option>
              <option value="AB+">AB Positive (AB+)</option>
            </select>
          </div>
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Assigned Practitioner</label>
            <input #pDoc type="text" placeholder="Dr. Sterling" class="w-full bg-slate-950 border border-brand-border-dark px-3 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
          </div>
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Insurance Provider</label>
            <input #pIns type="text" placeholder="Cigna Healthcare" class="w-full bg-slate-950 border border-brand-border-dark px-3 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
          </div>
          <div class="space-y-1.5 text-left">
            <label class="text-4xs text-slate-400 uppercase tracking-wider font-bold">Known Allergies</label>
            <input #pAllergies type="text" placeholder="Penicillin, Peanuts" class="w-full bg-slate-950 border border-brand-border-dark px-3 py-2 text-xs text-white rounded-lg focus:border-brand-cyan outline-none transition-all" />
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button (click)="isRegistering.set(false)" class="px-4 py-1.5 bg-slate-950 hover:bg-slate-900 border border-brand-border-dark text-slate-400 text-xs rounded-lg transition-all font-semibold">
            Cancel
          </button>
          <button (click)="submitIntake(pName.value, pAge.value, pGender.value, pBlood.value, pDoc.value, pIns.value, pAllergies.value); pName.value=''" 
                  class="px-5 py-1.5 bg-brand-cyan hover:brightness-110 text-white text-xs font-bold rounded-lg transition-all shadow-glow-cyan">
            Commit EHR Record
          </button>
        </div>
      </div>

      <!-- Main Layout: Table on left, Details on right if selected -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <!-- AG Grid style Records Table -->
        <div [class.xl:col-span-2]="selectedPatient()" [class.xl:col-span-3]="!selectedPatient()" 
             class="glass-panel p-4 space-y-4 overflow-hidden">
          
          <!-- Filters and Search bar -->
          <div class="flex items-center gap-3">
            <div class="relative flex-1">
              <input type="text" 
                     (input)="onSearchInput($event)"
                     placeholder="Filter by name, ID or allergies..." 
                     class="w-full bg-slate-950 border border-brand-border-dark px-3.5 py-2 pl-9 text-xs text-white placeholder-slate-500 rounded-lg outline-none focus:border-brand-cyan transition-all" />
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            <div class="flex items-center gap-1">
              <button *ngFor="let filter of filters" 
                      (click)="activeFilter.set(filter)"
                      [ngClass]="{
                        'bg-brand-blue/20': activeFilter() === filter,
                        'border-brand-cyan/30': activeFilter() === filter
                      }"
                      [class.text-brand-cyan]="activeFilter() === filter"
                      class="px-2.5 py-1.5 border border-brand-border-dark bg-slate-950 text-slate-400 text-3xs font-bold rounded-lg uppercase tracking-wider hover:text-white transition-all">
                {{ filter }}
              </button>
            </div>
          </div>

          <!-- The Table Container -->
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-brand-border-light dark:border-brand-border-dark bg-slate-950/40 text-slate-500 text-3xs font-bold uppercase tracking-wider">
                  <th class="py-3 px-3">EHR ID</th>
                  <th class="py-3 px-3">Patient Name</th>
                  <th class="py-3 px-3">Age/Gender</th>
                  <th class="py-3 px-3">Clinical Status</th>
                  <th class="py-3 px-3">Attending Physician</th>
                  <th class="py-3 px-3">Insurance</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/60 text-xs text-slate-300">
                <tr *ngFor="let patient of filteredPatients()"
                    (click)="selectPatient(patient)"
                    [ngClass]="{'bg-brand-blue/5': selectedPatient()?.id === patient.id}"
                    [class.border-l-2]="selectedPatient()?.id === patient.id"
                    [class.border-l-brand-cyan]="selectedPatient()?.id === patient.id"
                    class="hover:bg-slate-800/20 cursor-pointer transition-all">
                  <td class="py-3.5 px-3 font-mono font-semibold text-slate-500 group-hover:text-brand-cyan">{{ patient.id }}</td>
                  <td class="py-3.5 px-3 font-bold text-white">{{ patient.name }}</td>
                  <td class="py-3.5 px-3 font-semibold">{{ patient.age }}y / {{ patient.gender }}</td>
                  <td class="py-3.5 px-3">
                    <span [ngClass]="{
                      'bg-rose-950 text-rose-400 border border-rose-500/20': patient.status === 'ICU',
                      'bg-sky-950 text-sky-400 border border-sky-500/20': patient.status === 'OPD',
                      'bg-slate-900 text-slate-500 border border-slate-700/20': patient.status === 'Discharged'
                    }" class="px-2 py-0.5 rounded text-4xs font-bold">
                      {{ patient.status }}
                    </span>
                  </td>
                  <td class="py-3.5 px-3 font-semibold">{{ patient.assignedDoctor }}</td>
                  <td class="py-3.5 px-3 font-semibold text-slate-500">{{ patient.insurance }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Sidebar Patient Detail Drawer & QR ID Display -->
        <div *ngIf="selectedPatient()" class="glass-panel p-5 space-y-6 flex flex-col justify-between text-left">
          
          <!-- Drawer Header -->
          <div class="flex items-start justify-between border-b border-brand-border-dark pb-3.5">
            <div>
              <span class="text-4xs text-brand-cyan font-bold font-mono tracking-wider">{{ selectedPatient()?.id }}</span>
              <h3 class="text-sm font-bold text-white mt-0.5">{{ selectedPatient()?.name }}</h3>
              <p class="text-4xs text-slate-500 font-semibold uppercase">{{ selectedPatient()?.age }} yrs • {{ selectedPatient()?.gender }}</p>
            </div>
            
            <button (click)="selectedPatient.set(null)" 
                    class="w-6 h-6 rounded hover:bg-slate-900 border border-transparent hover:border-brand-border-dark flex items-center justify-center text-slate-500 hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Medical QR Passport ID -->
          <div class="p-3 bg-slate-950/60 border border-brand-border-dark rounded-2xl space-y-3 relative overflow-hidden">
            <div class="absolute -right-10 -bottom-10 w-24 h-24 bg-brand-cyan/5 blur-xl pointer-events-none rounded-full"></div>
            
            <div class="flex justify-between items-start">
              <div class="flex items-center gap-2.5">
                <!-- Avatar placeholder -->
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center text-xs font-bold text-white shadow-glow-cyan">
                  {{ getPatientInitials(selectedPatient()) }}
                </div>
                <div class="flex flex-col text-left">
                  <span class="text-2xs font-extrabold text-white leading-normal uppercase">EHR Health Passport</span>
                  <span class="text-4xs font-mono font-bold text-slate-500">SECURE REGISTRY RFID</span>
                </div>
              </div>
              
              <!-- Mock QR Code Box -->
              <div class="w-10 h-10 bg-white p-0.5 rounded border border-slate-400/20 shadow-sm flex flex-col justify-between items-center relative group cursor-pointer"
                   (click)="scanQrAlert()">
                <div class="grid grid-cols-3 gap-0.5 w-full h-full opacity-90">
                  <div class="bg-black rounded-xs"></div><div class="bg-black"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-white"></div><div class="bg-black"></div>
                  <div class="bg-black"></div><div class="bg-black"></div><div class="bg-black"></div>
                </div>
                <span class="absolute inset-0 bg-brand-cyan/90 text-white text-4xs font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                  SCAN
                </span>
              </div>
            </div>

            <!-- Health statistics on passport -->
            <div class="grid grid-cols-2 gap-2 border-t border-slate-900 pt-2.5 text-left text-3xs font-semibold">
              <div class="flex flex-col">
                <span class="text-4xs text-slate-500 uppercase">Blood Group</span>
                <span class="text-xs font-bold text-rose-400 mt-0.5">{{ selectedPatient()?.bloodType }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-4xs text-slate-500 uppercase">Known Allergies</span>
                <span class="text-xs font-bold text-slate-300 mt-0.5 truncate max-w-full" [title]="selectedPatient()?.allergies">
                  {{ selectedPatient()?.allergies || 'None recorded' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Timeline of clinical events -->
          <div class="space-y-2 text-left">
            <h4 class="text-2xs uppercase tracking-wider text-slate-500 font-bold">Clinical Action History</h4>
            <div class="space-y-3.5 pl-2 border-l border-brand-border-dark pt-1">
              <div class="relative pl-4 text-xs">
                <div class="absolute -left-5 top-0.5 w-2 h-2 rounded-full bg-brand-cyan shadow-glow-cyan"></div>
                <span class="text-slate-500 font-mono text-3xs font-bold">May 17, 2026 • 17:40</span>
                <p class="font-bold text-slate-200 mt-0.5">MRI Radiology scan signed</p>
                <p class="text-4xs text-slate-400 mt-0.5">Imaging reviewed by Dr. Vance. Pre-auth settled.</p>
              </div>
              <div class="relative pl-4 text-xs">
                <div class="absolute -left-5 top-0.5 w-2 h-2 rounded-full bg-slate-700"></div>
                <span class="text-slate-500 font-mono text-3xs font-bold">May 12, 2026 • 10:15</span>
                <p class="font-bold text-slate-300 mt-0.5">OPD Intake Checkin</p>
                <p class="text-4xs text-slate-400 mt-0.5">Checked in for routine blood panel diagnostics.</p>
              </div>
            </div>
          </div>

          <!-- Document Upload panel -->
          <div class="p-3 bg-slate-900/40 border border-brand-border-dark rounded-xl space-y-2 text-left">
            <span class="text-3xs uppercase tracking-wider text-slate-500 font-bold">Uploaded Lab & EHR Files</span>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between p-1.5 bg-slate-950 border border-brand-border-dark rounded-lg text-xs">
                <span class="font-medium text-slate-300 truncate max-w-[70%]">MRI_Brain_Scan_C Oswald.pdf</span>
                <span class="text-4xs text-brand-cyan font-bold uppercase cursor-pointer hover:underline">View File</span>
              </div>
              <div class="flex items-center justify-between p-1.5 bg-slate-950 border border-brand-border-dark rounded-lg text-xs">
                <span class="font-medium text-slate-300 truncate max-w-[70%]">Lab_Hematology_12_05.pdf</span>
                <span class="text-4xs text-brand-cyan font-bold uppercase cursor-pointer hover:underline">View File</span>
              </div>
            </div>
            
            <button (click)="uploadMockFile()" 
                    class="w-full py-1.5 bg-slate-950 hover:bg-slate-900 border border-brand-border-dark text-slate-400 text-3xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload Lab Document
            </button>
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
export class PatientsComponent {
  state = inject(StateService);

  isRegistering = signal<boolean>(false);
  selectedPatient = signal<Patient | null>(null);

  searchQuery = signal<string>('');
  activeFilter = signal<string>('ALL');

  filters = ['ALL', 'ICU', 'OPD', 'DISCHARGED'];

  patientsList = signal<Patient[]>([
    {
      id: 'P-9082',
      name: 'Clara Oswald',
      age: 26,
      gender: 'Female',
      status: 'ICU',
      assignedDoctor: 'Dr. Evelyn Sterling',
      insurance: 'Blue Cross Shield',
      bloodType: 'O Positive (O+)',
      allergies: 'Penicillin, Latex',
      lastVisit: '17/05/2026'
    },
    {
      id: 'P-1024',
      name: 'John Doe',
      age: 48,
      gender: 'Male',
      status: 'OPD',
      assignedDoctor: 'Dr. Alistair Vance',
      insurance: 'Cigna Healthcare',
      bloodType: 'A Positive (A+)',
      allergies: 'Shellfish',
      lastVisit: '17/05/2026'
    },
    {
      id: 'P-4055',
      name: 'Marcus Brody',
      age: 63,
      gender: 'Male',
      status: 'OPD',
      assignedDoctor: 'Dr. Sterling',
      insurance: 'Aetna Clinical',
      bloodType: 'B Positive (B+)',
      allergies: 'None',
      lastVisit: '16/05/2026'
    },
    {
      id: 'P-6071',
      name: 'Sarah Connor',
      age: 39,
      gender: 'Female',
      status: 'Discharged',
      assignedDoctor: 'Dr. Alistair Vance',
      insurance: 'United Healthcare',
      bloodType: 'O Negative (O-)',
      allergies: 'Aspirin',
      lastVisit: '10/05/2026'
    }
  ]);

  filteredPatients() {
    let list = this.patientsList();

    // Query Filter
    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.id.toLowerCase().includes(q) ||
        p.allergies.toLowerCase().includes(q)
      );
    }

    // Status Category Filter
    const filter = this.activeFilter();
    if (filter !== 'ALL') {
      list = list.filter(p => p.status.toUpperCase() === filter);
    }

    return list;
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  selectPatient(patient: Patient) {
    this.selectedPatient.set(patient);
  }

  submitIntake(name: string, ageStr: string, gender: string, blood: string, doc: string, ins: string, allergies: string) {
    if (!name.trim()) return;

    const age = parseInt(ageStr) || 30;
    const newPatient: Patient = {
      id: 'P-' + Math.floor(1000 + Math.random() * 9000),
      name: name,
      age: age,
      gender: gender,
      status: 'OPD',
      assignedDoctor: doc || 'Dr. Evelyn Sterling',
      insurance: ins || 'Self Pay',
      bloodType: blood,
      allergies: allergies || 'None',
      lastVisit: '17/05/2026'
    };

    this.patientsList.update(list => [newPatient, ...list]);
    this.isRegistering.set(false);

    this.state.addNotification({
      type: 'success',
      title: 'EHR Record Created',
      message: `Patient ${name} successfully registered. System initialized health passport card.`,
      module: 'patients'
    });
  }

  exportCSV() {
    this.state.addNotification({
      type: 'success',
      title: 'EHR Export Triggered',
      message: 'Compiled clinical ledger exported successfully. Downloaded CSV file format.',
      module: 'billing'
    });
  }

  scanQrAlert() {
    alert(`Aegis RFID Reader: Accessing secure healthcare portal for patient ${this.selectedPatient()?.name}. Auth status: SUCCESS.`);
  }

  uploadMockFile() {
    this.state.addNotification({
      type: 'success',
      title: 'EHR Document Uploaded',
      message: `File: lab_blood_panel_${this.selectedPatient()?.id}.pdf attached to record. Integrity verified.`,
      module: 'laboratory'
    });
  }

  getPatientInitials(patient: Patient | null): string {
    if (!patient || !patient.name) return 'PT';
    const parts = patient.name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
    }
    return parts[0] ? parts[0].substring(0, 2).toUpperCase() : 'PT';
  }
}
