import { Injectable, signal, computed, effect } from '@angular/core';

export interface MedicalNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'critical';
  title: string;
  message: string;
  time: string;
  read: boolean;
  module: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  actions?: Array<{ label: string; actionCode: string }>;
}

export interface SearchResult {
  title: string;
  description: string;
  category: string;
  route: string;
}

export interface Patient {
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

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  status: string;
  rating: number;
  patientsToday: number;
  waitTime: string;
  nurseAssigned: string;
}

export interface Medication {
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

export interface Invoice {
  id: string;
  patientName: string;
  date: string;
  totalAmount: number;
  gstAmount: number;
  insuranceShare: number;
  netPayable: number;
  status: string;
  paymentMode?: string;
}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  // Dynamic runtime API endpoint configuration for production containerized scaling
  private apiUrl = typeof window !== 'undefined' && (window as any).env?.apiUrl 
    ? (window as any).env.apiUrl 
    : 'https://localhost:7150/api';

  // Theme state
  theme = signal<'dark' | 'light'>('dark');

  // Command palette state
  commandPaletteOpen = signal<boolean>(false);

  // Active view state (Multi-tab workspace tracker)
  currentView = signal<string>('landing');

  // Workspace focus (Hospital ERP vs Pharma Hub vs Global Audit)
  currentWorkspace = signal<'hospital' | 'pharma' | 'global'>('hospital');

  // Tenant / Organization Selection
  selectedTenant = signal<string>('Silicon Valley Medical Corp (HQ)');

  // Global Search Queries
  searchQuery = signal<string>('');

  // Active user details
  currentUser = signal({
    name: 'Dr. Evelyn Sterling',
    role: 'Chief Medical & Pharma Officer',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120'
  });

  // Database-backed Signals
  patientsList = signal<Patient[]>([]);
  doctorsList = signal<Doctor[]>([]);
  medicationsList = signal<Medication[]>([]);
  invoicesList = signal<Invoice[]>([]);
  notifications = signal<MedicalNotification[]>([]);
  chatHistory = signal<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Hello Evelyn! I am your AI Clinical & Pharmaceutical Copilot. I have indexed today's schedules, OPD queues, emergency entries, and pharma supply routes. How can I assist you in running the campus today?",
      timestamp: new Date()
    }
  ]);

  dashboardStats = signal({
    activePatients: 0,
    doctorsOnDuty: 0,
    pharmacyStockAlerts: 0,
    dailyRevenue: 0
  });

  // Search Index mock data (falls back to this)
  private searchIndex = [
    { title: 'Clara Oswald', description: 'Patient (ID: P-9082) • Active in Ward ICU-A', category: 'Patient', route: 'patients' },
    { title: 'John Doe', description: 'Patient (ID: P-1024) • OPD Queue #08', category: 'Patient', route: 'patients' },
    { title: 'Marcus Brody', description: 'Patient (ID: P-4055) • Insurance pending', category: 'Patient', route: 'patients' },
    { title: 'Dr. Evelyn Sterling', description: 'Chief Officer • Cardiology & Pharma', category: 'Doctor', route: 'doctors' },
    { title: 'Dr. Alistair Vance', description: 'Radiology Expert • MRI Specialist', category: 'Doctor', route: 'doctors' },
    { title: 'Insulin Glargine (Lantus)', description: 'Medicine • 7 vials left • Expiry 06/2026', category: 'Pharmacy', route: 'pharmacy' },
    { title: 'Paracetamol 500mg', description: 'Medicine • 14,200 tablets • Warehouse B', category: 'Pharmacy', route: 'pharmacy' },
    { title: 'Bed Allocations', description: 'Bed grids & ICU ward utilization board', category: 'Operations', route: 'dashboard' },
    { title: 'Ambulance GPS Tracker', description: 'Real-time vehicle location map', category: 'Emergency', route: 'dashboard' }
  ];

  // Computed search results based on query
  filteredSearchResults = computed<SearchResult[]>(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return [];
    return this.searchIndex.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });

  // Computed unread notifications count
  unreadCount = computed(() => this.notifications().filter(n => !n.read).length);

  constructor() {
    // Load initial data from live backend
    this.refreshAllData();

    // Automatically apply theme CSS classes to the HTML body
    effect(() => {
      const currentTheme = this.theme();
      const body = document.body;
      const html = document.documentElement;

      if (currentTheme === 'light') {
        body.classList.add('light');
        html.classList.add('light');
      } else {
        body.classList.remove('light');
        html.classList.remove('light');
      }
    });

    // Keyboard shortcut setup for command palette (Ctrl + K)
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          this.toggleCommandPalette();
        }
      });
    }
  }

  // Load / Refresh all database entries from .NET backend API
  async refreshAllData() {
    try {
      const [patientsRes, doctorsRes, medsRes, invoicesRes, statsRes, notifsRes] = await Promise.all([
        fetch(`${this.apiUrl}/patients`),
        fetch(`${this.apiUrl}/doctors`),
        fetch(`${this.apiUrl}/pharmacy/inventory`),
        fetch(`${this.apiUrl}/billing/invoices`),
        fetch(`${this.apiUrl}/dashboard/stats`),
        fetch(`${this.apiUrl}/dashboard/notifications`)
      ]);

      if (patientsRes.ok) this.patientsList.set(await patientsRes.json());
      if (doctorsRes.ok) this.doctorsList.set(await doctorsRes.json());
      if (medsRes.ok) this.medicationsList.set(await medsRes.json());
      if (invoicesRes.ok) this.invoicesList.set(await invoicesRes.json());
      if (statsRes.ok) this.dashboardStats.set(await statsRes.json());
      if (notifsRes.ok) {
        const notifData = await notifsRes.json();
        // Map time field if empty
        const mappedNotifs = notifData.map((n: any) => ({
          id: n.id,
          type: n.type,
          title: n.title,
          message: n.message,
          time: n.time || 'Just now',
          read: n.read,
          module: n.module
        }));
        this.notifications.set(mappedNotifs);
      }
    } catch (err) {
      console.warn("Backend API not reachable. Using simulated state updates.", err);
      // Fallback mocks if required
    }
  }

  // Toggle dark/light theme
  toggleTheme() {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }

  // Toggle Command Palette
  toggleCommandPalette() {
    this.commandPaletteOpen.update(v => !v);
  }

  // Read all notifications
  async markAllNotificationsAsRead() {
    try {
      await fetch(`${this.apiUrl}/dashboard/notifications/read-all`, { method: 'PUT' });
      this.refreshAllData();
    } catch {
      this.notifications.update(list => 
        list.map(n => ({ ...n, read: true }))
      );
    }
  }

  // Add new notification dynamically
  async addNotification(n: Omit<MedicalNotification, 'id' | 'time' | 'read'>) {
    const newNotif: MedicalNotification = {
      ...n,
      id: 'n_' + Date.now(),
      time: 'Just now',
      read: false
    };
    this.notifications.update(list => [newNotif, ...list]);
  }

  // Submit Fast Patient Intake (CRUD - Insert)
  async submitPatientIntake(patient: Patient) {
    try {
      const res = await fetch(`${this.apiUrl}/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient)
      });
      if (res.ok) {
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to commit patient intake to backend", err);
      // Offline fallback
      this.patientsList.update(list => [patient, ...list]);
    }
  }

  // Settle Invoice (CRUD - Update)
  async settleInvoice(invoiceId: string, paymentMode: string) {
    try {
      const res = await fetch(`${this.apiUrl}/billing/invoices/${invoiceId}/settle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMode })
      });
      if (res.ok) {
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to settle invoice via backend", err);
    }
  }

  // Create PO Draft (CRUD - Insert)
  async createPoDraft(po: Invoice) {
    try {
      const res = await fetch(`${this.apiUrl}/billing/invoices/po-draft`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(po)
      });
      if (res.ok) {
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to create PO Draft on backend", err);
    }
  }

  // Release Purchase Order (CRUD - Update)
  async releasePo(invoiceId: string) {
    try {
      const res = await fetch(`${this.apiUrl}/billing/invoices/${invoiceId}/release-po`, {
        method: 'POST'
      });
      if (res.ok) {
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to release PO via backend", err);
    }
  }

  // Scan RFID Barcode (Pharma - Update)
  async scanBarcode() {
    try {
      const res = await fetch(`${this.apiUrl}/pharmacy/scan-barcode`, {
        method: 'POST'
      });
      if (res.ok) {
        await this.refreshAllData();
        return await res.json();
      }
    } catch (err) {
      console.error("Failed to execute barcode scan on backend", err);
    }
    return null;
  }

  // Replenish safety levels (Pharma - Update)
  async replenishSafetyLevels() {
    try {
      const res = await fetch(`${this.apiUrl}/pharmacy/replenish`, {
        method: 'POST'
      });
      if (res.ok) {
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to replenish safety levels on backend", err);
    }
  }

  // Send message to AI Assistant (Copilot Integration)
  async sendAiMessage(text: string) {
    if (!text.trim()) return;

    // Append user message
    const userMsg: ChatMessage = {
      sender: 'user',
      text: text,
      timestamp: new Date()
    };
    this.chatHistory.update(history => [...history, userMsg]);

    try {
      const res = await fetch(`${this.apiUrl}/aicopilot/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        const reply = await res.json();
        const aiMsg: ChatMessage = {
          sender: 'ai',
          text: reply.text,
          timestamp: new Date(reply.timestamp),
          actions: reply.actions || undefined
        };
        this.chatHistory.update(history => [...history, aiMsg]);
        await this.refreshAllData();
      }
    } catch (err) {
      console.warn("AI backend offline. Running simulated fallback.", err);
      // Simulated fallback
      setTimeout(() => {
        let aiText = 'Understood. I have initiated a background query across the EHR, CRM, and Supply Chain databases.';
        this.chatHistory.update(history => [...history, {
          sender: 'ai',
          text: aiText,
          timestamp: new Date()
        }]);
      }, 800);
    }
  }

  // Trigger actions from AI Suggestions or command palette
  async executeAction(actionCode: string) {
    try {
      const res = await fetch(`${this.apiUrl}/aicopilot/execute-action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionCode })
      });
      if (res.ok) {
        const data = await res.json();
        this.chatHistory.update(history => [...history, {
          sender: 'ai',
          text: data.reply,
          timestamp: new Date()
        }]);
        await this.refreshAllData();
      }
    } catch (err) {
      console.error("Failed to execute AI shortcut action on backend", err);
    }

    // Always process client-side routing triggers
    switch (actionCode) {
      case 'go_to_ipd':
        this.currentView.set('ipd');
        break;
      case 'go_to_pharmacy':
        this.currentView.set('pharmacy');
        break;
      case 'go_to_doctors':
        this.currentView.set('doctors');
        break;
    }
  }
}
