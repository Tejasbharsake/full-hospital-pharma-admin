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

@Injectable({
  providedIn: 'root'
})
export class StateService {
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

  // Simulated live medical notification feed
  notifications = signal<MedicalNotification[]>([
    {
      id: 'n1',
      type: 'critical',
      title: 'Emergency Admission',
      message: 'Trauma Case #104 arriving via Ambulance 03 in 4 mins. Severe respiratory distress. Team Red dispatched.',
      time: 'Just now',
      read: false,
      module: 'emergency'
    },
    {
      id: 'n2',
      type: 'warning',
      title: 'Low Pharmacy Inventory',
      message: 'Insulin Glargine (Lantus) stock is below critical safety threshold (7 vials left).',
      time: '12m ago',
      read: false,
      module: 'pharmacy'
    },
    {
      id: 'n3',
      type: 'success',
      title: 'Lab Report Released',
      message: 'MRI Scan for patient Clara Oswald (ID: P-9082) is ready and signed by Dr. Vance.',
      time: '1h ago',
      read: true,
      module: 'laboratory'
    },
    {
      id: 'n4',
      type: 'info',
      title: 'Insurance Claim Settled',
      message: 'Cigna Health pre-auth approved for surgery scheduling of patient Marcus Brody.',
      time: '3h ago',
      read: true,
      module: 'billing'
    }
  ]);

  // AI Chat Logs
  chatHistory = signal<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'Hello Evelyn! I am your AI Clinical & Pharmaceutical Copilot. I have indexed today\'s schedules, OPD queues, emergency entries, and pharma supply routes. How can I assist you in running the campus today?',
      timestamp: new Date()
    }
  ]);

  // Search Index mock data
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

  // Toggle dark/light theme
  toggleTheme() {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }

  // Toggle Command Palette
  toggleCommandPalette() {
    this.commandPaletteOpen.update(v => !v);
  }

  // Read all notifications
  markAllNotificationsAsRead() {
    this.notifications.update(list => 
      list.map(n => ({ ...n, read: true }))
    );
  }

  // Add new notification dynamically
  addNotification(n: Omit<MedicalNotification, 'id' | 'time' | 'read'>) {
    const newNotif: MedicalNotification = {
      ...n,
      id: 'n_' + Date.now(),
      time: 'Just now',
      read: false
    };
    this.notifications.update(list => [newNotif, ...list]);
  }

  // Send message to AI Assistant
  sendAiMessage(text: string) {
    if (!text.trim()) return;

    // Append user message
    this.chatHistory.update(history => [...history, {
      sender: 'user',
      text: text,
      timestamp: new Date()
    }]);

    // Simulate AI thinking and reply
    setTimeout(() => {
      let aiText = '';
      let actions: ChatMessage['actions'] = [];

      const query = text.toLowerCase();

      if (query.includes('bed') || query.includes('icu') || query.includes('allocate')) {
        aiText = 'I\'ve checked the IPD Ward Management status. ICU Bed 08 is currently open. Would you like me to reserve it for the emergency patient arriving in 4 minutes?';
        actions = [
          { label: 'Reserve Bed ICU-08', actionCode: 'reserve_bed' },
          { label: 'Show Bed Grid', actionCode: 'go_to_ipd' }
        ];
      } else if (query.includes('insulin') || query.includes('stock') || query.includes('pharma')) {
        aiText = 'We have 7 vials of Insulin Glargine left at Pharmacy Block A. I can auto-draft a purchase order to Pfizer Distribution Corp for 100 vials to replenish safety levels.';
        actions = [
          { label: 'Draft Purchase Order', actionCode: 'draft_po' },
          { label: 'View Pharmacy Inventory', actionCode: 'go_to_pharmacy' }
        ];
      } else if (query.includes('schedule') || query.includes('doctor')) {
        aiText = 'Dr. Evelyn Sterling has 3 consults booked for the afternoon. Dr. Alistair Vance is available in Radiology for specialized CT review if required.';
        actions = [
          { label: 'View Doctor Calendar', actionCode: 'go_to_doctors' }
        ];
      } else if (query.includes('clear') || query.includes('reset')) {
        aiText = 'Console states and conversation buffers cleared. What healthcare workflow would you like to model?';
      } else {
        aiText = 'Understood. I have initiated a background query across the EHR, CRM, and Supply Chain databases. I can help you search files, update patient charts, book consultation slots, or schedule drug batch dispatches. What is your next instruction?';
      }

      this.chatHistory.update(history => [...history, {
        sender: 'ai',
        text: aiText,
        timestamp: new Date(),
        actions: actions.length > 0 ? actions : undefined
      }]);
    }, 800);
  }

  // Trigger actions from AI Suggestions or command palette
  executeAction(actionCode: string) {
    switch (actionCode) {
      case 'reserve_bed':
        this.addNotification({
          type: 'success',
          title: 'ICU Bed Allocated',
          message: 'ICU Bed 08 successfully allocated to Emergency Patient Trauma Case #104.',
          module: 'ipd'
        });
        this.chatHistory.update(history => [...history, {
          sender: 'ai',
          text: '✅ ICU Bed 08 successfully allocated. Team notified via ICU Token Display.',
          timestamp: new Date()
        }]);
        break;
      case 'draft_po':
        this.addNotification({
          type: 'success',
          title: 'Purchase Order Drafted',
          message: 'PO #7781 generated for Pfizer Distribution Corp (100 Insulin vials). Pending Finance signoff.',
          module: 'billing'
        });
        this.chatHistory.update(history => [...history, {
          sender: 'ai',
          text: '✅ PO #7781 drafted for Pfizer Distribution. The draft is now available in your Billing & Invoices tab.',
          timestamp: new Date()
        }]);
        break;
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
