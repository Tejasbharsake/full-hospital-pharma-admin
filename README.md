# 🏥 Hospital & Pharmacy SaaS Admin Dashboard

> A premium, high-fidelity, and feature-rich Hospital & Pharmacy Management SaaS Admin Dashboard built using **Angular**, **Tailwind CSS**, and **Angular Signals** for real-time state tracking.

---

## ✨ Features

### 1. 📊 Interactive Analytics Dashboard
* **Dynamic Statistics:** Real-time counters for active patients, doctors on duty, pharmacy stock levels, and daily revenue.
* **Patient Vitals Tracking:** Live patient monitoring cards showing heart rate, blood pressure, and recovery status.
* **Activity Stream:** A live feed showing recent clinical events, new admissions, and pharmacy orders.

### 2. 🤖 Integrated AI Clinical Copilot (`src/app/components/ai-copilot.component.ts`)
* **AI-Assisted Diagnostics:** Interactive chat interface to query patient history, analyze drug interactions, and get diagnostic suggestions.
* **Quick Actions:** One-click shortcuts to draft prescriptions, schedule follow-ups, or request lab reports.
* **Smart Context:** Integrated directly with the global clinical state for contextual guidance.

### 3. 🔍 Global Command Palette (`src/app/components/command-palette.component.ts`)
* **Instant Navigation:** Press `Ctrl + K` (or click the search bar) to open an elegant command center.
* **Quick Actions:** Search patients, schedule appointments, view invoices, or run clinical actions instantly.
* **Fuzzy Search:** Blazing fast keyboard-first workflow designed for busy medical professionals.

### 4. 💊 Pharmacy & Inventory Management (`src/app/components/pharmacy.component.ts`)
* **Real-time Stock Tracking:** Beautiful grids displaying medicine name, stock level, status (In Stock / Low Stock / Out of Stock), and pricing.
* **Interactive Pharmacy Orders:** Dispense medicines, generate billing, and update inventory in real-time.

### 5. 👥 Doctors & Patients Directories
* **Doctor Profiles:** Active staff roster with availability status, department filters, and active patient loads.
* **Patient Records:** Detailed cards with medical IDs, primary doctor, admitted department, and dynamic treatment status.

### 6. 🧾 Billing & Invoice System (`src/app/components/billing.component.ts`)
* **Itemized Invoicing:** Generate professional, premium-designed invoices with breakdowns of consultation fees, pharmacy orders, and room charges.
* **Interactive Payment Status:** Track pending vs. paid invoices with smooth visual transitions.

### 7. 🎨 Premium Glassmorphism UI
* **harmonious Color Palette:** A carefully tailored dark mode and clean glassmorphism container styles.
* **Tailwind CSS:** Rich modern typography, custom animations, transitions, and hover micro-interactions.

---

## 🛠️ Architecture & Tech Stack

* **Framework:** [Angular (v19)](https://angular.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **State Management:** Angular Signals (`signal`, `computed`, `effect`) for lightweight, high-performance reactive state management.
* **Icons:** Dynamic SVGs tailored for hospital themes.

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18.x or v20.x recommended)
* Angular CLI

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Tejasbharsake/full-hospital-pharma-admin.git
   cd full-hospital-pharma-admin
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:4200/`.

---

## 📂 Project Structure

```bash
src/app/
├── components/
│   ├── ai-copilot.component.ts       # AI Clinical Assistant Panel
│   ├── billing.component.ts          # Billing & Invoice Generator
│   ├── command-palette.component.ts  # Global Ctrl+K Search Palette
│   ├── dashboard.component.ts        # Main SaaS Analytics Dashboard
│   ├── doctors.component.ts          # Doctor Directory & Roster
│   ├── landing.component.ts          # Beautiful Marketing Portal
│   ├── navbar.component.ts           # Premium Header Layout
│   ├── patients.component.ts         # Patient Database & Records
│   ├── pharmacy.component.ts         # Pharmacy Inventory & Stocks
│   ├── settings.component.ts         # SaaS Config Panel
│   └── sidebar.component.ts          # Navigation sidebar component
└── services/
    └── state.service.ts              # Global Signals State Management
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
