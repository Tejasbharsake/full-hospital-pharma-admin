import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  status: 'consulting' | 'in-surgery' | 'offline';
  rating: number;
  patientsToday: number;
  waitTime: string;
  nurseAssigned: string;
}

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      
      <!-- Header banner -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold tracking-tight text-white">Practitioner Roster</h2>
          <p class="text-xs text-slate-400 font-medium mt-0.5">Clinical staff, scheduling matrix, nurse allocation logs.</p>
        </div>
        
        <div class="flex items-center gap-2">
          <div class="p-1 rounded-xl bg-slate-950/60 border border-brand-border-dark flex items-center gap-1.5 text-3xs font-bold px-3 py-2 text-slate-400">
            <span>Clinical Strength: <strong class="text-white">12 Doctors Active</strong></span>
            <span>•</span>
            <span>On-Duty Ratio: <strong class="text-brand-cyan">92%</strong></span>
          </div>
        </div>
      </div>

      <!-- Main Layout: Grid of Doctor Cards & Timeline Scheduler -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        <!-- Doctors Cards Grid (2/3 columns) -->
        <div class="xl:col-span-2 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div *ngFor="let doc of doctors()" 
                 (click)="selectDoctor(doc)"
                 [class.border-brand-cyan]="selectedDoc()?.id === doc.id"
                 class="glass-panel p-4-5 cursor-pointer hover:border-slate-700 transition-all flex flex-col justify-between h-48 relative overflow-hidden group text-left">
              <div class="absolute -right-8 -top-8 w-16 h-16 bg-slate-900 blur-xl group-hover:bg-brand-cyan/5 rounded-full transition-all"></div>
              
              <!-- Card Header -->
              <div class="flex justify-between items-start">
                <div class="flex items-center gap-3">
                  <img [src]="doc.avatar" class="w-12 h-12 rounded-xl object-cover border border-brand-border-dark shadow-sm" alt="avatar" />
                  <div>
                    <h4 class="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">{{ doc.name }}</h4>
                    <span class="text-4xs uppercase tracking-widest text-brand-cyan font-bold">{{ doc.specialty }}</span>
                  </div>
                </div>

                <!-- Status Badge -->
                <span [ngClass]="{
                  'bg-emerald-950 text-emerald-400 border border-emerald-500/20': doc.status === 'consulting',
                  'bg-rose-950 text-rose-400 border border-rose-500/20': doc.status === 'in-surgery',
                  'bg-slate-900 text-slate-500 border border-slate-700/25': doc.status === 'offline'
                }" class="px-2 py-0.5 rounded text-4xs font-bold uppercase">
                  {{ doc.status }}
                </span>
              </div>

              <!-- Performance metrics -->
              <div class="grid grid-cols-3 gap-2 border-t border-slate-900 pt-3 text-3xs font-semibold text-slate-400">
                <div class="flex flex-col">
                  <span>Rating Scale</span>
                  <span class="text-xs font-bold text-white flex items-center gap-0.5 mt-0.5">
                    ★ {{ doc.rating }}
                  </span>
                </div>
                <div class="flex flex-col">
                  <span>OPD Load</span>
                  <span class="text-xs font-bold text-white mt-0.5">{{ doc.patientsToday }} Patients</span>
                </div>
                <div class="flex flex-col">
                  <span>Avg Wait</span>
                  <span class="text-xs font-bold text-brand-purple-light mt-0.5">{{ doc.waitTime }}</span>
                </div>
              </div>

              <!-- Assigned Nurse and scheduling trigger -->
              <div class="flex items-center justify-between text-3xs font-medium border-t border-slate-900 pt-2.5">
                <span class="text-slate-500">Nurse Lead: <strong class="text-slate-300">{{ doc.nurseAssigned }}</strong></span>
                <button (click)="toggleDutyStatus(doc); $event.stopPropagation()" 
                        class="text-4xs uppercase text-brand-cyan hover:underline font-bold">
                  Toggle Duty
                </button>
              </div>

            </div>

          </div>
        </div>

        <!-- Consultation Scheduler & Nurse Assignment Panel (1/3 columns) -->
        <div class="glass-panel p-5 space-y-5 text-left">
          <div class="border-b border-brand-border-dark pb-3.5">
            <h4 class="text-xs font-bold text-slate-200 uppercase tracking-wider">Staff Scheduling Matrix</h4>
            <p class="text-4xs text-slate-500 font-medium mt-0.5">Selected: <strong class="text-white">{{ selectedDoc()?.name || 'Please select a practitioner' }}</strong></p>
          </div>

          <!-- Schedule Grid Blocks -->
          <div class="space-y-3">
            <span class="text-3xs uppercase tracking-wider text-slate-500 font-bold">Active Availability Blocks</span>
            <div class="grid grid-cols-1 gap-2.5">
              
              <!-- Morning slot -->
              <div class="p-3 bg-slate-950 border border-brand-border-dark rounded-xl flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-amber-400">
                    ☀
                  </div>
                  <div>
                    <span class="text-xs font-bold text-white">Morning Slot (09:00 - 13:00)</span>
                    <p class="text-4xs text-slate-500 font-semibold">Active consultations: 8 Booked</p>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded bg-brand-blue/20 text-brand-cyan text-4xs font-bold uppercase">COMPLETED</span>
              </div>

              <!-- Afternoon Slot -->
              <div class="p-3 bg-slate-950 border border-brand-border-dark rounded-xl flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400">
                    ⛅
                  </div>
                  <div>
                    <span class="text-xs font-bold text-white">Mid-Day Slot (14:00 - 18:00)</span>
                    <p class="text-4xs text-slate-500 font-semibold">Remaining cases: 3 Scheduled</p>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-4xs font-bold uppercase animate-pulse">RUNNING</span>
              </div>

              <!-- Evening slot -->
              <div class="p-3 bg-slate-950 border border-brand-border-dark rounded-xl flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-500">
                    🌙
                  </div>
                  <div>
                    <span class="text-xs font-bold text-white">Evening Emergency (19:00 - 22:00)</span>
                    <p class="text-4xs text-slate-500 font-semibold">Trauma call available</p>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400 text-4xs font-bold uppercase">STANDBY</span>
              </div>

            </div>
          </div>

          <!-- Nurse Assignment controls -->
          <div class="p-3.5 bg-slate-950 border border-brand-border-dark rounded-xl space-y-3">
            <span class="text-3xs uppercase tracking-wider text-slate-500 font-bold">Allocate Head Nurse Lead</span>
            <div class="flex gap-2">
              <select #nurseSelect class="w-full bg-slate-900 border border-brand-border-dark text-xs text-white rounded-lg p-2 outline-none focus:border-brand-cyan transition-all">
                <option value="Nurse Evelyn W.">Nurse Evelyn W.</option>
                <option value="Nurse Alana M.">Nurse Alana M.</option>
                <option value="Nurse Jordan T.">Nurse Jordan T.</option>
              </select>
              <button (click)="assignNurse(nurseSelect.value)" 
                      class="px-4 py-2 bg-brand-cyan hover:brightness-110 text-white text-xs font-bold rounded-lg transition-all shadow-glow-cyan">
                Allocate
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
export class DoctorsComponent {
  state = inject(StateService);

  doctors = signal<Doctor[]>([
    {
      id: 'D-01',
      name: 'Dr. Evelyn Sterling',
      specialty: 'Chief Cardiologist',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150',
      status: 'consulting',
      rating: 4.9,
      patientsToday: 18,
      waitTime: '12 mins',
      nurseAssigned: 'Nurse Evelyn W.'
    },
    {
      id: 'D-02',
      name: 'Dr. Alistair Vance',
      specialty: 'Radiologist Lead',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
      status: 'consulting',
      rating: 4.8,
      patientsToday: 14,
      waitTime: '15 mins',
      nurseAssigned: 'Nurse Alana M.'
    },
    {
      id: 'D-03',
      name: 'Dr. Sarah Peterson',
      specialty: 'Emergency Surgeon',
      avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=150',
      status: 'in-surgery',
      rating: 5.0,
      patientsToday: 6,
      waitTime: '0 mins (Trauma)',
      nurseAssigned: 'Nurse Jordan T.'
    },
    {
      id: 'D-04',
      name: 'Dr. Raymond Holt',
      specialty: 'Neurology Specialist',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=150',
      status: 'offline',
      rating: 4.7,
      patientsToday: 0,
      waitTime: 'Offline',
      nurseAssigned: 'None'
    }
  ]);

  selectedDoc = signal<Doctor | null>(null);

  constructor() {
    // Default select first doctor
    this.selectedDoc.set(this.doctors()[0]);
  }

  selectDoctor(doc: Doctor) {
    this.selectedDoc.set(doc);
  }

  toggleDutyStatus(doc: Doctor) {
    this.doctors.update(list => 
      list.map(d => {
        if (d.id === doc.id) {
          const nextStatus: 'offline' | 'consulting' | 'in-surgery' = d.status === 'offline' ? 'consulting' : d.status === 'consulting' ? 'in-surgery' : 'offline';
          const updated: Doctor = { ...d, status: nextStatus };
          if (this.selectedDoc()?.id === d.id) {
            this.selectedDoc.set(updated);
          }
          return updated;
        }
        return d;
      })
    );

    this.state.addNotification({
      type: 'info',
      title: 'Practitioner Status Swapped',
      message: `Staff ${doc.name} duty state manually adjusted.`,
      module: 'doctors'
    });
  }

  assignNurse(nurse: string) {
    const doc = this.selectedDoc();
    if (!doc) return;

    this.doctors.update(list => 
      list.map(d => {
        if (d.id === doc.id) {
          const updated = { ...d, nurseAssigned: nurse };
          this.selectedDoc.set(updated);
          return updated;
        }
        return d;
      })
    );

    this.state.addNotification({
      type: 'success',
      title: 'Staff Allocation Finalized',
      message: `Head Lead ${nurse} allocated to supervise ${doc.name}'s afternoon consultation list.`,
      module: 'hrms'
    });
  }
}
