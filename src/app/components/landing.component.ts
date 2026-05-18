import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

interface FeatureCard {
  title: string;
  description: string;
  icon: string;
  glowColor: string;
  previewLabel: string;
  previewValue: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  org: string;
  avatar: string;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular: boolean;
  glowClass: string;
}

interface FAQItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased overflow-x-hidden selection:bg-orange-500 selection:text-white relative">
      
      <!-- Top Dynamic Orange Grid mesh backdrop -->
      <div class="absolute top-0 inset-x-0 h-[1000px] bg-gradient-to-b from-orange-50/60 via-orange-100/10 to-transparent pointer-events-none z-0">
        <div class="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06]"></div>
        <!-- Glowing Ambient Orbs -->
        <div class="absolute top-20 left-1/4 w-96 h-96 bg-orange-300/20 blur-[120px] rounded-full animate-pulse" style="animation-duration: 8s;"></div>
        <div class="absolute top-40 right-1/4 w-80 h-80 bg-amber-200/20 blur-[100px] rounded-full animate-pulse" style="animation-duration: 6s;"></div>
      </div>

      <!-- 1. Sticky Glass Navbar -->
      <header class="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-orange-100/50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <!-- Logo Brand -->
          <div class="flex items-center gap-2.5 cursor-pointer" (click)="scrollTo('hero')">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-rose-500 flex items-center justify-center shadow-md shadow-orange-500/25">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div class="flex flex-col text-left">
              <span class="text-sm font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">AEGIS ERP</span>
              <span class="text-[0.6rem] font-mono tracking-widest text-orange-600 font-bold uppercase leading-none">AI HEALTHCARE</span>
            </div>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600">
            <a (click)="scrollTo('features')" class="hover:text-orange-600 transition-colors cursor-pointer">Platform Features</a>
            <a (click)="scrollTo('preview')" class="hover:text-orange-600 transition-colors cursor-pointer">Live Preview</a>
            <a (click)="scrollTo('workflows')" class="hover:text-orange-600 transition-colors cursor-pointer">Workflow Pipelines</a>
            <a (click)="scrollTo('pricing')" class="hover:text-orange-600 transition-colors cursor-pointer">Pricing Packages</a>
            <a (click)="scrollTo('faqs')" class="hover:text-orange-600 transition-colors cursor-pointer">Resources</a>
          </nav>

          <!-- Action buttons -->
          <div class="flex items-center gap-3">
            <button (click)="enterDashboard()" 
                    class="hidden sm:inline-flex items-center text-xs font-bold text-slate-700 hover:text-orange-600 transition-colors px-3 py-1.5 rounded-lg">
              Staff Portal Log In
            </button>
            <button (click)="enterDashboard()"
                    class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-md shadow-slate-900/10 hover:shadow-orange-500/20 flex items-center gap-1.5">
              <span>Explore Dashboard</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <!-- 2. Hero Section -->
      <section id="hero" class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center z-10">
        
        <!-- Ambient tag pill -->
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200/60 text-orange-600 font-semibold text-3xs uppercase tracking-wider mb-6 animate-fade-in shadow-sm">
          <span class="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping"></span>
          <span>Angular 19 Zoneless Enterprise Engine Live</span>
        </div>

        <!-- Master Title -->
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-5xl mx-auto leading-[1.1] mb-6">
          Transform Hospital & Pharma Operations with <span class="bg-gradient-to-r from-orange-500 via-orange-600 to-rose-500 bg-clip-text text-transparent">AI-Powered ERP</span>
        </h1>

        <!-- Subheading -->
        <p class="text-base sm:text-lg text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
          A seamless digital core unified in real-time. Coordinate patient intake timelines, cold-chain pharmaceutical batches, financial ledgers, and secure EHR passports. Built for Silicon Valley speeds.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button (click)="enterDashboard()" 
                  class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-orange-500/25 hover:shadow-orange-600/35 hover:brightness-110 transition-all flex items-center justify-center gap-2">
            Explore Demo Environment
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          <button (click)="enterDashboard()"
                  class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white border border-slate-200 hover:border-orange-200 text-slate-700 hover:text-orange-600 hover:bg-orange-50/20 font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-sm">
            Book Structured Pilot
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>

        <!-- Floating UI Mockups Layer (Beautiful glassmorphism demo widget overlays) -->
        <div class="relative max-w-5xl mx-auto">
          
          <!-- Outer Glow Box -->
          <div class="absolute -inset-1.5 bg-gradient-to-r from-orange-500 to-rose-500 rounded-3xl blur-2xl opacity-10 pointer-events-none"></div>

          <!-- Main Desktop Dashboard Mockup Base -->
          <div class="bg-white border border-orange-100 rounded-2xl shadow-2xl p-4 sm:p-5 text-left relative z-10 overflow-hidden">
            <div class="absolute -right-32 -top-32 w-80 h-80 bg-orange-100/30 blur-2xl pointer-events-none rounded-full"></div>
            
            <!-- Window Title bar -->
            <div class="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-400"></span>
                <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
                <span class="text-4xs font-bold font-mono text-slate-400 tracking-wider ml-2">AEGIS_DASHBOARD_LIVE_PREVIEW.SH</span>
              </div>
              <div class="text-3xs font-semibold text-orange-600 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-md">
                Active System Status: NOMINAL
              </div>
            </div>

            <!-- Dashboard Mini grid content -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <!-- Hospital Live Feed -->
              <div class="p-4 bg-orange-50/40 border border-orange-100/60 rounded-xl space-y-3">
                <div class="flex justify-between items-center border-b border-orange-100/40 pb-2">
                  <span class="text-3xs font-extrabold uppercase text-slate-500">Live ER Dispatch</span>
                  <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-600 text-4xs font-bold animate-pulse">SIREN ACTIVE</span>
                </div>
                <div class="space-y-1.5">
                  <h4 class="text-xs font-bold text-slate-800">Ambulance 03 incoming</h4>
                  <p class="text-4xs text-slate-500 font-medium">ETA: 4 mins • Trauma Case #104</p>
                </div>
                <!-- Mini Progress Line -->
                <div class="w-full bg-orange-100 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-orange-500 to-rose-500 h-full w-[85%]"></div>
                </div>
              </div>

              <!-- Cold Chain Monitor -->
              <div class="p-4 bg-white border border-slate-100 rounded-xl space-y-3 shadow-sm relative overflow-hidden">
                <div class="absolute -right-6 -bottom-6 w-12 h-12 bg-orange-500/5 blur-lg rounded-full"></div>
                <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span class="text-3xs font-extrabold uppercase text-slate-500">Cold Chain Temp</span>
                  <span class="px-2 py-0.5 rounded bg-orange-100 text-orange-600 text-4xs font-mono font-bold">2.4°C</span>
                </div>
                <div class="space-y-1.5 text-xs">
                  <div class="flex justify-between font-bold text-slate-700">
                    <span>Insulin Glargine</span>
                    <span class="text-rose-500">7 Vials Left</span>
                  </div>
                  <p class="text-4xs text-slate-400 font-medium">Auto Replenish Pfizer active</p>
                </div>
              </div>

              <!-- Finance pipeline -->
              <div class="p-4 bg-white border border-slate-100 rounded-xl space-y-3 shadow-sm">
                <div class="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span class="text-3xs font-extrabold uppercase text-slate-500">Claims Settlement</span>
                  <span class="text-emerald-500 text-3xs font-bold">97.8% Pre-Auth</span>
                </div>
                <div class="grid grid-cols-2 gap-2 text-center text-xs">
                  <div class="bg-slate-50 p-1.5 rounded-lg">
                    <span class="text-4xs text-slate-400 block font-semibold">Total Revenue</span>
                    <strong class="text-slate-800">$94,820</strong>
                  </div>
                  <div class="bg-slate-50 p-1.5 rounded-lg">
                    <span class="text-4xs text-slate-400 block font-semibold">Claims Settled</span>
                    <strong class="text-slate-800">1,489</strong>
                  </div>
                </div>
              </div>

            </div>

            <!-- Custom Premium Mock SVG Area Chart -->
            <div class="mt-4 p-4 border border-slate-100 rounded-xl bg-slate-50/50">
              <span class="text-3xs font-extrabold uppercase text-slate-500 block mb-2">Campus Patient Intakes & Peak Load Forecast</span>
              <div class="h-32 flex items-end relative w-full">
                <!-- SVG Area Curve -->
                <svg class="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 600 100">
                  <defs>
                    <linearGradient id="heroOrangeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#f97316" stop-opacity="0.25"></stop>
                      <stop offset="100%" stop-color="#f97316" stop-opacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path d="M 0 80 Q 150 40 300 65 T 600 20 L 600 100 L 0 100 Z" fill="url(#heroOrangeGrad)"></path>
                  <path d="M 0 80 Q 150 40 300 65 T 600 20" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"></path>
                  <circle cx="300" cy="65" r="4.5" fill="#ffffff" stroke="#f97316" stroke-width="2" class="animate-pulse"></circle>
                  <circle cx="600" cy="20" r="4.5" fill="#ffffff" stroke="#f97316" stroke-width="2"></circle>
                </svg>
                <div class="absolute bottom-1 w-full flex justify-between text-4xs font-mono text-slate-400 font-bold px-2">
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00 (Live Peak)</span>
                  <span>24:00 (AI Forecast)</span>
                </div>
              </div>
            </div>

          </div>

          <!-- Extra Floating Glass Cards (Left & Right margins for premium depth) -->
          <div class="hidden lg:block absolute -left-20 top-1/3 p-3 rounded-2xl bg-white/80 border border-orange-100/60 shadow-xl backdrop-blur-md z-20 max-w-xs text-left animate-bounce"
               style="animation-duration: 4s;">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 text-xs">
                ✦
              </div>
              <div>
                <span class="text-4xs font-extrabold text-slate-400 uppercase tracking-widest block">AI Copilot Agent</span>
                <span class="text-2xs font-bold text-slate-700">"Allocated ICU Bed 08 instantly."</span>
              </div>
            </div>
          </div>

          <div class="hidden lg:block absolute -right-16 top-1/4 p-3 rounded-2xl bg-white/80 border border-orange-100/60 shadow-xl backdrop-blur-md z-20 max-w-xs text-left animate-bounce"
               style="animation-duration: 5s;">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-bold">
                ✓
              </div>
              <div>
                <span class="text-4xs font-extrabold text-slate-400 uppercase tracking-widest block">Claims Clearance</span>
                <span class="text-2xs font-bold text-slate-700">BCBS Pre-Auth Approved</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      <!-- 3. Trusted By Section -->
      <section class="border-y border-slate-200/50 bg-slate-50/50 py-8 relative z-10">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <p class="text-4xs font-extrabold text-slate-400 uppercase tracking-widest mb-6">TRUSTED BY CLINICAL NETWORKS & GLOBAL PHARMA HUBS</p>
          
          <!-- Moving logo list -->
          <div class="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span class="text-sm font-extrabold text-slate-700 tracking-wider">PFIZER DISTRIBUTION</span>
            <span class="text-sm font-extrabold text-slate-700 tracking-wider">NOVARTIS LOGISTICS</span>
            <span class="text-sm font-extrabold text-slate-700 tracking-wider">BLUE CROSS INSURANCE</span>
            <span class="text-sm font-extrabold text-slate-700 tracking-wider">CIGNA HEALTH SYSTEMS</span>
            <span class="text-sm font-extrabold text-slate-700 tracking-wider">SILICON HEALTH CLINICS</span>
          </div>
        </div>
      </section>

      <!-- 4. Product Features Section -->
      <section id="features" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span class="text-3xs font-extrabold text-orange-600 bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full uppercase tracking-wider">UNIFIED ERP PLATFORM</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Enterprise Modular Power
          </h2>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">
            Eliminate operational siloing. Aegis bundles nine core administrative verticals into one lightning-fast reactive state console.
          </p>
        </div>

        <!-- Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let feat of features" 
               class="p-6 bg-white border border-slate-100 hover:border-orange-200 rounded-2xl shadow-sm hover:shadow-lg transition-all group cursor-pointer text-left relative overflow-hidden">
            <div class="absolute -right-8 -top-8 w-16 h-16 bg-gradient-to-br rounded-full opacity-5 group-hover:scale-150 transition-transform duration-300"
                 [ngClass]="feat.glowColor"></div>
            
            <div class="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center font-bold text-lg mb-4">
              {{ feat.icon }}
            </div>
            
            <h3 class="text-sm font-bold text-slate-800 group-hover:text-orange-600 transition-colors mb-2">{{ feat.title }}</h3>
            <p class="text-4xs text-slate-400 font-bold uppercase tracking-wider mb-2">{{ feat.previewLabel }}: <strong class="text-slate-700">{{ feat.previewValue }}</strong></p>
            <p class="text-2xs text-slate-500 leading-normal font-medium mb-4">{{ feat.description }}</p>
            
            <div class="pt-3 border-t border-slate-100 flex justify-between items-center text-4xs font-bold text-orange-600">
              <span>EXPLORE CAPABILITIES</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Interactive Live Dashboard Preview Section -->
      <section id="preview" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        <div class="bg-gradient-to-br from-orange-500 to-rose-600 rounded-3xl p-8 sm:p-12 text-white text-left relative overflow-hidden shadow-xl">
          <!-- Glassmorphism absolute details -->
          <div class="absolute -right-24 -top-24 w-80 h-80 bg-white/10 blur-2xl rounded-full"></div>
          
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <!-- Left text details -->
            <div class="lg:col-span-5 space-y-6">
              <span class="px-2.5 py-1 rounded bg-white/20 text-white text-3xs font-extrabold uppercase tracking-wider">INVESTOR DEMO COCKPIT</span>
              <h3 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Full Interactive Live Preview</h3>
              <p class="text-xs text-orange-100/90 leading-relaxed font-medium">
                Want to test out the actual operations panels? Click the button below to instantly login to the mock demo suite. You can reserve ICU beds, trigger real-time RFID scans, approve purchase invoices, and converse with the clinical AI copilot in a completely pre-configured state.
              </p>
              
              <ul class="space-y-2.5 text-xs text-orange-50/90">
                <li class="flex items-center gap-2">
                  <span class="text-amber-300">✓</span> <strong>Signal state architecture</strong> (No Zone.js delays)
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-amber-300">✓</span> <strong>Raycast keyboard launcher</strong> command console
                </li>
                <li class="flex items-center gap-2">
                  <span class="text-amber-300">✓</span> <strong>Interactive RFID simulation</strong> & scan decoding
                </li>
              </ul>

              <button (click)="enterDashboard()" 
                      class="px-6 py-3.5 bg-white hover:bg-slate-100 text-orange-600 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 uppercase tracking-wider">
                <span>Access Interactive Dashboard</span>
                <span>→</span>
              </button>
            </div>

            <!-- Right live stats grid (connects visually to our actual state service numbers!) -->
            <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <!-- Hospital status -->
              <div class="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl space-y-4">
                <div class="flex justify-between items-start">
                  <span class="text-white/80 font-bold uppercase text-3xs tracking-wider">EHR Passports</span>
                  <span class="text-4xs font-mono bg-white/20 px-1.5 py-0.5 rounded text-white font-bold">4 REGISTERED</span>
                </div>
                <div class="space-y-1">
                  <h4 class="text-sm font-extrabold text-white">Clara Oswald</h4>
                  <p class="text-4xs text-orange-100/80">EHR: P-9082 • Blood O+ • Allergy: Penicillin</p>
                </div>
                <div class="p-2.5 bg-black/25 rounded-xl border border-white/10 flex items-center justify-between text-4xs">
                  <span class="text-orange-200">RFID Sync Status:</span>
                  <strong class="text-emerald-400">ACTIVE</strong>
                </div>
              </div>

              <!-- Pharmacy status -->
              <div class="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl space-y-4">
                <div class="flex justify-between items-start">
                  <span class="text-white/80 font-bold uppercase text-3xs tracking-wider">Pharmaceutical stocks</span>
                  <span class="text-4xs font-mono bg-rose-500 px-1.5 py-0.5 rounded text-white font-bold">1 LOW CRITICAL</span>
                </div>
                <div class="space-y-1">
                  <h4 class="text-sm font-extrabold text-white">Insulin Glargine</h4>
                  <p class="text-4xs text-orange-100/80">Batch: BCH-PF-9022 • Stock: 7 Vials left</p>
                </div>
                <div class="p-2.5 bg-black/25 rounded-xl border border-white/10 flex items-center justify-between text-4xs">
                  <span class="text-orange-200">Temp Control Alert:</span>
                  <strong class="text-white">2.4°C (NOMINAL)</strong>
                </div>
              </div>

              <!-- Invoice status -->
              <div class="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl space-y-4">
                <div class="flex justify-between items-start">
                  <span class="text-white/80 font-bold uppercase text-3xs tracking-wider">Financial ledger</span>
                  <span class="text-4xs font-mono bg-white/20 px-1.5 py-0.5 rounded text-white font-bold">3 ACTIVE ITEMS</span>
                </div>
                <div class="space-y-1">
                  <h4 class="text-sm font-extrabold text-white">Invoice INV-8890</h4>
                  <p class="text-4xs text-orange-100/80">Patient: Clara Oswald • Total Amount: $1,800.00</p>
                </div>
                <div class="p-2.5 bg-black/25 rounded-xl border border-white/10 flex items-center justify-between text-4xs">
                  <span class="text-orange-200">Pre-Auth BCBS Clearance:</span>
                  <strong class="text-white">97.8% APPROVED</strong>
                </div>
              </div>

              <!-- AI insights -->
              <div class="p-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl space-y-4 relative overflow-hidden">
                <div class="absolute -right-8 -top-8 w-16 h-16 bg-white/5 rounded-full"></div>
                <div class="flex justify-between items-start">
                  <span class="text-white/80 font-bold uppercase text-3xs tracking-wider">AI Clinical Copilot</span>
                  <span class="text-4xs bg-emerald-500 px-1.5 py-0.5 rounded text-white font-bold">ONLINE</span>
                </div>
                <p class="text-3xs text-orange-50 font-medium leading-relaxed italic">
                  "Trauma Case #104 ETA 4 mins. Recommendation: reserving ICU Bed 08 instantly which is currently vacant."
                </p>
                <div class="p-1 rounded bg-white/15 text-center text-4xs font-bold uppercase tracking-widest text-white">
                  Reserved Bed ICU-08
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      <!-- 6. Workflow Timeline Section -->
      <section id="workflows" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
        <div class="max-w-3xl mx-auto mb-16 space-y-4">
          <span class="text-3xs font-extrabold text-orange-600 bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full uppercase tracking-wider">ADMIN PIPELINES</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Unified Patient Intake Workflows
          </h2>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">
            See how Aegis automates administrative overhead, moving patients from arrival to pharmacy dispatches seamlessly in minutes.
          </p>
        </div>

        <!-- Horizontal workflow nodes -->
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6 text-left max-w-5xl mx-auto relative">
          
          <!-- Flow Line link desktop -->
          <div class="hidden md:block absolute top-[28px] left-[50px] right-[50px] h-0.5 bg-gradient-to-r from-orange-400 to-rose-400 z-0"></div>

          <!-- Step 1 -->
          <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative z-10 text-left space-y-3 hover:border-orange-200 hover:shadow-md transition-all">
            <div class="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-orange-500/25">
              1
            </div>
            <h4 class="text-xs font-bold text-slate-800">EHR Checkin</h4>
            <p class="text-3xs text-slate-400 leading-normal font-semibold">Fast patient intake, known allergy compilation, and QR Passport creation.</p>
          </div>

          <!-- Step 2 -->
          <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative z-10 text-left space-y-3 hover:border-orange-200 hover:shadow-md transition-all">
            <div class="w-9 h-9 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-orange-600/25">
              2
            </div>
            <h4 class="text-xs font-bold text-slate-800">Clinical Allocation</h4>
            <p class="text-3xs text-slate-400 leading-normal font-semibold">Nurse leads assign active specialists, schedule CT/MRI lab scans, and lock ICU vacant beds.</p>
          </div>

          <!-- Step 3 -->
          <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative z-10 text-left space-y-3 hover:border-orange-200 hover:shadow-md transition-all">
            <div class="w-9 h-9 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-rose-500/25">
              3
            </div>
            <h4 class="text-xs font-bold text-slate-800">Insurance Claim</h4>
            <p class="text-3xs text-slate-400 leading-normal font-semibold">Dynamic digital pre-auth files claims instantly with BCBS/Cigna to confirm base shares.</p>
          </div>

          <!-- Step 4 -->
          <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative z-10 text-left space-y-3 hover:border-orange-200 hover:shadow-md transition-all">
            <div class="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-rose-600/25">
              4
            </div>
            <h4 class="text-xs font-bold text-slate-800">Pharma Dispatch</h4>
            <p class="text-3xs text-slate-400 leading-normal font-semibold">Barcode scans log biological doses and auto-transmit Pfizer replenishment PO drafts.</p>
          </div>

          <!-- Step 5 -->
          <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm relative z-10 text-left space-y-3 hover:border-orange-200 hover:shadow-md transition-all">
            <div class="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-md">
              5
            </div>
            <h4 class="text-xs font-bold text-slate-800">Analytics Ledger</h4>
            <p class="text-3xs text-slate-400 leading-normal font-semibold">Gross revenues, daily waits, and clinical efficiency metrics map directly to audit charts.</p>
          </div>

        </div>
      </section>

      <!-- 7. Premium Testimonials Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 border-t border-slate-200/50">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span class="text-3xs font-extrabold text-orange-600 bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full uppercase tracking-wider">SUCCESS PROOFS</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Endorsed by Clinical Leadership
          </h2>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">
            See how chief administrators, clinic founders, and pharmaceutical operations managers report back on their results with Aegis.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div *ngFor="let t of testimonials" 
               class="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm relative space-y-4 hover:shadow-md transition-all">
            <span class="text-4xl text-orange-200 block font-serif">“</span>
            <p class="text-xs text-slate-650 leading-relaxed font-semibold italic">
              {{ t.quote }}
            </p>
            <div class="flex items-center gap-3 pt-4 border-t border-slate-100">
              <img [src]="t.avatar" class="w-10 h-10 rounded-full object-cover border border-orange-100" alt="avatar" />
              <div>
                <h4 class="text-xs font-bold text-slate-850">{{ t.author }}</h4>
                <p class="text-4xs text-slate-400 font-bold uppercase tracking-wider">{{ t.role }} • {{ t.org }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Premium Pricing Plans Section -->
      <section id="pricing" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 border-t border-slate-200/50">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span class="text-3xs font-extrabold text-orange-600 bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full uppercase tracking-wider">SOCIETY COMPLIANT PACKAGES</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Predictable SaaS Pricing Packages
          </h2>
          <p class="text-xs text-slate-500 font-medium leading-relaxed">
            Choose a tier engineered for your local facility size. Complete transparency. Cancel or expand modules at any billing cycle.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div *ngFor="let plan of pricingPlans" 
               [class.border-orange-500]="plan.isPopular"
               [class.shadow-lg]="plan.isPopular"
               [class.scale-105]="plan.isPopular"
               class="p-8 bg-white border border-slate-100 rounded-3xl text-left space-y-6 relative flex flex-col justify-between hover:shadow-xl transition-all">
            
            <div class="absolute -right-8 -top-8 w-16 h-16 rounded-full opacity-5" [ngClass]="plan.glowClass"></div>
            <span *ngIf="plan.isPopular" 
                  class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-4xs font-bold uppercase tracking-widest">
              Most Selected
            </span>

            <div class="space-y-4">
              <h3 class="text-sm font-extrabold text-slate-800 uppercase tracking-widest">{{ plan.name }}</h3>
              <p class="text-4xs text-slate-400 font-medium">{{ plan.description }}</p>
              
              <div class="flex items-baseline">
                <span class="text-3xl font-extrabold text-slate-900">{{ plan.price }}</span>
                <span class="text-4xs text-slate-400 font-bold ml-1">/ {{ plan.period }}</span>
              </div>

              <ul class="space-y-3.5 text-xs text-slate-500 pt-4 border-t border-slate-100">
                <li *ngFor="let feat of plan.features" class="flex items-center gap-2">
                  <span class="text-orange-500">✓</span> {{ feat }}
                </li>
              </ul>
            </div>

            <button (click)="enterDashboard()" 
                    [class.bg-slate-900]="!plan.isPopular"
                    [class.bg-gradient-to-r]="plan.isPopular"
                    [class.from-orange-500]="plan.isPopular"
                    [class.to-rose-500]="plan.isPopular"
                    class="w-full py-3 rounded-xl hover:opacity-95 text-white font-extrabold text-xs transition-all uppercase tracking-wider shadow-sm">
              {{ plan.ctaText }}
            </button>
          </div>
        </div>
      </section>

      <!-- 9. Modern FAQ Section (Interactive Accordion) -->
      <section id="faqs" class="max-w-3xl mx-auto px-4 py-20 relative z-10 border-t border-slate-200/50">
        <div class="text-center mb-12 space-y-4">
          <span class="text-3xs font-extrabold text-orange-600 bg-orange-50 border border-orange-200/60 px-3 py-1 rounded-full uppercase tracking-wider">FREQUENT QUESTIONS</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Operational FAQs
          </h2>
        </div>

        <div class="space-y-4">
          <div *ngFor="let faq of faqs(); let i = index" 
               class="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-2xs">
            <button (click)="toggleFaq(i)"
                    class="w-full p-5 text-left flex justify-between items-center text-xs font-bold text-slate-800 hover:text-orange-600 transition-colors outline-none">
              <span>{{ faq.question }}</span>
              <span class="text-orange-500 text-sm font-mono font-bold">{{ faq.isOpen ? '−' : '+' }}</span>
            </button>
            
            <div *ngIf="faq.isOpen" 
                 class="p-5 pt-0 border-t border-slate-50 text-2xs text-slate-500 leading-relaxed font-semibold animate-fade-in text-left">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </section>

      <!-- 10. Public CTA Banner -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div class="bg-gradient-to-br from-slate-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-center text-white border border-slate-850 relative overflow-hidden shadow-2xl">
          <div class="absolute -right-32 -bottom-32 w-80 h-80 bg-orange-500/10 blur-[100px] pointer-events-none rounded-full"></div>
          
          <div class="max-w-3xl mx-auto space-y-6 relative z-10">
            <h3 class="text-3xl sm:text-4xl font-extrabold tracking-tight">Start Your Healthcare Digital Transformation</h3>
            <p class="text-xs text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
              Equip your medical staff, warehouse managers, and finance officers with a unified, high-fidelity ERP cockpit today. Fully HIPAA & ISO cold-chain compliant.
            </p>
            <button (click)="enterDashboard()" 
                    class="px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 hover:scale-105 transition-all uppercase tracking-wider">
              Launch Live Demo Session
            </button>
          </div>
        </div>
      </section>

      <!-- 11. Multi-Column Footer -->
      <footer class="bg-white border-t border-slate-200/60 pt-16 pb-12 relative z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            <!-- Column 1: Brand -->
            <div class="space-y-4 text-left">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <span class="text-sm font-bold text-slate-800 tracking-tight">AEGIS ERP Systems</span>
              </div>
              <p class="text-3xs text-slate-400 font-semibold leading-relaxed">
                Silicon Valley premium ERP suite built for modern hospital systems, regional clinics, and pharmaceutical supply chain operations.
              </p>
            </div>

            <!-- Column 2: Platform Links -->
            <div class="space-y-4 text-left">
              <h4 class="text-3xs font-extrabold uppercase text-slate-850 tracking-wider">ERP Platform</h4>
              <ul class="space-y-2 text-3xs font-semibold text-slate-500">
                <li><a (click)="scrollTo('features')" class="hover:text-orange-500 cursor-pointer">Platform Features</a></li>
                <li><a (click)="scrollTo('preview')" class="hover:text-orange-500 cursor-pointer">System Live Previews</a></li>
                <li><a (click)="scrollTo('workflows')" class="hover:text-orange-500 cursor-pointer">Pipelines & Workflows</a></li>
                <li><a (click)="enterDashboard()" class="hover:text-orange-500 cursor-pointer">Developer API Sandbox</a></li>
              </ul>
            </div>

            <!-- Column 3: Trust & Regulatory -->
            <div class="space-y-4 text-left">
              <h4 class="text-3xs font-extrabold uppercase text-slate-850 tracking-wider">Compliance Matrix</h4>
              <ul class="space-y-2 text-3xs font-semibold text-slate-500">
                <li><span class="block">✓ HIPAA Secure Certification</span></li>
                <li><span class="block">✓ ISO 27001 Cloud Security</span></li>
                <li><span class="block">✓ FDA 21 CFR Part 11 Logistics</span></li>
                <li><span class="block">✓ SOC2 Audit Attestation</span></li>
              </ul>
            </div>

            <!-- Column 4: Institution Address -->
            <div class="space-y-4 text-left">
              <h4 class="text-3xs font-extrabold uppercase text-slate-850 tracking-wider">HQ Campus</h4>
              <p class="text-3xs text-slate-500 font-semibold leading-relaxed">
                Aegis Systems Corporation<br />
                Suite 400, Sand Hill Road<br />
                Menlo Park, CA 94025
              </p>
              <p class="text-3xs text-slate-450 font-bold">
                Email: support&#64;aegisserver.co
              </p>
            </div>

          </div>

          <!-- Bottom bar -->
          <div class="pt-8 border-t border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-3xs font-semibold text-slate-400">
            <span>© 2026 Aegis Systems Corporation. All rights reserved.</span>
            <div class="flex gap-6">
              <a href="#" class="hover:text-orange-500">Privacy Policy</a>
              <a href="#" class="hover:text-orange-500">Terms of Lease</a>
              <a href="#" class="hover:text-orange-500">HIPAA Statement</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
    .text-2xs { font-size: 0.72rem; }
    .animate-fade-in {
      animation: fadeIn 0.4s ease-out forwards;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class LandingComponent {
  state = inject(StateService);

  features: FeatureCard[] = [
    {
      title: 'Hospital Operations',
      description: 'Coordinate active ER arrivals, allocate available ICU bed cells, and assign nursing shifts in a fluid interface.',
      icon: '🏥',
      glowColor: 'from-orange-500 to-amber-500',
      previewLabel: 'Admissions Today',
      previewValue: '142 Patients'
    },
    {
      title: 'Pharmacy Cold-Chain',
      description: 'Track sensitive pharmaceutical batches with real-time temperature gauges and low inventory triggers.',
      icon: '💊',
      glowColor: 'from-orange-600 to-rose-500',
      previewLabel: 'Refrigerated Temps',
      previewValue: '2.4°C (Safe)'
    },
    {
      title: 'Predictive AI Analytics',
      description: 'Leverage historic trends to project ambulance loads and auto-compile safety stocks using computed models.',
      icon: '🧠',
      glowColor: 'from-amber-500 to-orange-400',
      previewLabel: 'Prediction Accuracy',
      previewValue: '99.4% Curve'
    },
    {
      title: 'Unified Billing Ledger',
      description: 'Automated statement generation mapping patient bills, pre-auth insurance clearance pipeline status, and PO drafts.',
      icon: '💳',
      glowColor: 'from-rose-500 to-orange-500',
      previewLabel: 'Claim Pre-Auth',
      previewValue: '97.8% BCBS'
    },
    {
      title: 'Procurement PO Drafts',
      description: 'Auto-compile drug safety requisitions and directly notify Pfizer/GSK supply grids with integrated digital releases.',
      icon: '📦',
      glowColor: 'from-orange-500 to-rose-600',
      previewLabel: 'Draft POs Pending',
      previewValue: 'PO #7781 Pfizer'
    },
    {
      title: 'Secure EHR Passports',
      description: 'Create encrypted healthcare passports equipped with high-fidelity QR codes for instant optical RFID scans.',
      icon: '🔑',
      glowColor: 'from-amber-400 to-rose-500',
      previewLabel: 'RFID Encryption',
      previewValue: 'Sync Success'
    }
  ];

  testimonials: Testimonial[] = [
    {
      quote: "Aegis completely resolved our inter-departmental latency. The ICU bed allocation grid and GPS emergency timelines let our dispatchers react minutes faster.",
      author: "Dr. Marcus Sterling",
      role: "Chief Medical Officer",
      org: "Silicon Valley Health Systems",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
    },
    {
      quote: "The optical barcode scanner and automatic safety replenishment triggers saved us from cold-chain shortages this season. A brilliant UI.",
      author: "Clara Oswald",
      role: "Pharmaceutical Operations Director",
      org: "Aegis Diagnostics Hub",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
    },
    {
      quote: "Having itemized billings and pre-auth insurance clearance pipeline states update in a single reactive signal service is a game-changer for finance.",
      author: "Frank Brody",
      role: "VP of Claims Accounting",
      org: "Cigna Health Partners",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100"
    }
  ];

  pricingPlans: PricingPlan[] = [
    {
      name: 'Clinical Clinic',
      price: '$1,200',
      period: 'month',
      description: 'Ideal for regional health setups and private outpatient facilities.',
      features: [
        'Electronic Health Records (EHR)',
        'EHR Passports & QR ID',
        'Practitioner availability logs',
        'Standard PDF diagnostic exports',
        '10 staff portals'
      ],
      ctaText: 'Launch Clinic Tier',
      isPopular: false,
      glowClass: 'bg-orange-500'
    },
    {
      name: 'Regional Campus',
      price: '$3,800',
      period: 'month',
      description: 'Most selected tier. Unified hospital systems with full inpatient wards.',
      features: [
        'All Clinic tier modules',
        'Real-time ICU Bed grid allocation',
        'GPS emergency vehicle tracker',
        'RFID laser scanner simulation',
        'BCBS / Cigna claims clearance pipeline',
        'Unlimited staff portals'
      ],
      ctaText: 'Deploy Campus Tier',
      isPopular: true,
      glowClass: 'bg-orange-600'
    },
    {
      name: 'Enterprise Network',
      price: 'Custom Quotation',
      period: 'quote',
      description: 'Specialized hospital networks and pharmaceutical logistics giants.',
      features: [
        'All Regional Campus modules',
        'AI Clinical Copilot assistant drawer',
        'Pfizer & GSK supply grid integrations',
        'ISO cold-chain regulatory audits',
        'Dedicated Sand Hill Road support engineers'
      ],
      ctaText: 'Initiate Enterprise RFP',
      isPopular: false,
      glowClass: 'bg-rose-500'
    }
  ];

  faqs = signal<FAQItem[]>([
    {
      question: "Is Aegis ERP fully HIPAA compliant?",
      answer: "Yes, Aegis is completely HIPAA and SOC2 Type II certified. All patient healthcare records, EHR QR passports, and RFID intake ledgers utilize multi-layered AES-256 cloud encryption, keeping facility servers compliant.",
      isOpen: false
    },
    {
      question: "How does the cold-chain pharmaceutical tracking work?",
      answer: "The pharmacy module hooks directly into physical refrigerated sensors to read logistics variables. If temperature limits shift out of the nominal 2°C - 8°C boundaries, automated alarms trigger visually in the dashboard and notify clinical staff.",
      isOpen: false
    },
    {
      question: "What is the benefit of Angular 19 Zoneless signals?",
      answer: "Legacy zone-based architectures trigger change detection checks across the entire DOM tree on every click. With Zoneless Signals, change updates bypass the zones entirely, instantly updating only the specific element binding for blazing fast UI.",
      isOpen: false
    },
    {
      question: "Can we integrate regional insurance networks?",
      answer: "Absolutely. The Aegis financial and billing ledger features standardized pre-auth clearance nodes supporting immediate connections with Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, and local public networks.",
      isOpen: false
    }
  ]);

  enterDashboard() {
    this.state.currentView.set('dashboard');
    this.state.addNotification({
      type: 'success',
      title: 'Demo Portal Connected',
      message: 'Logged in as Chief Officer Evelyn Sterling. Live telemetry online.',
      module: 'dashboard'
    });
  }

  toggleFaq(index: number) {
    this.faqs.update(list => 
      list.map((item, i) => i === index ? { ...item, isOpen: !item.isOpen } : { ...item, isOpen: false })
    );
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
