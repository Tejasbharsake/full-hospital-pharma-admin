import { Component, inject, ElementRef, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-ai-copilot',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Sliding Right Drawer Panel -->
    <div id="ai-copilot-drawer" 
         class="fixed top-0 right-0 h-full w-[420px] max-w-full bg-brand-navy/95 border-l border-brand-border-light dark:border-brand-border-dark shadow-premium z-40 transform translate-x-full transition-transform duration-300 ease-in-out glass-panel flex flex-col rounded-none">
      
      <!-- Drawer Header -->
      <div class="p-4 border-b border-brand-border-light dark:border-brand-border-dark flex items-center justify-between bg-slate-950/40">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center shadow-glow-cyan">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 class="text-xs font-bold text-slate-100 uppercase tracking-widest">AEGIS AI COPILOT</h3>
            <span class="text-4xs text-brand-cyan font-semibold">CLINICAL & PHARMA INTEL</span>
          </div>
        </div>
        
        <button (click)="closeDrawer()" 
                class="w-7 h-7 rounded hover:bg-slate-900 border border-transparent hover:border-brand-border-dark flex items-center justify-center text-slate-400 hover:text-white transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Chat Messages Container -->
      <div #chatContainer class="flex-1 overflow-y-auto p-4 space-y-4">
        
        <!-- Welcome Message / System Details -->
        <div class="p-3.5 rounded-xl bg-slate-900/60 border border-brand-border-dark text-slate-400 space-y-2 text-2xs">
          <div class="flex items-center gap-1.5 text-brand-cyan font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Active Context & Capabilities
          </div>
          <p class="leading-relaxed">
            I am fully synchronized with patient databases, radiology files, pharmacy supplies, and active bed metrics. I can auto-execute commands like:
          </p>
          <ul class="list-disc pl-4 space-y-1 text-slate-500 font-medium">
            <li>"Allocate ICU Bed 08 to Trauma Arrival"</li>
            <li>"Draft Safety Purchase Order for Insulin"</li>
            <li>"Which pharmacy batches expire next?"</li>
          </ul>
        </div>

        <!-- Render Message Logs -->
        <div *ngFor="let msg of state.chatHistory()" class="flex flex-col"
             [ngClass]="{'items-end': msg.sender === 'user', 'items-start': msg.sender === 'ai'}">
          
          <!-- Bubble Body -->
          <div [ngClass]="{
            'bg-brand-blue/90 text-white rounded-t-xl rounded-bl-xl': msg.sender === 'user',
            'bg-slate-900/80 text-slate-100 rounded-t-xl rounded-br-xl border border-brand-border-dark shadow-sm': msg.sender === 'ai'
          }" class="max-w-[85%] px-3.5 py-2.5 text-xs font-medium leading-relaxed">
            
            <p>{{ msg.text }}</p>

            <!-- Render Embed Actions if present (investor demo hotkeys) -->
            <div *ngIf="msg.actions && msg.actions.length > 0" class="mt-3 pt-2.5 border-t border-brand-border-dark flex flex-col gap-1.5">
              <button *ngFor="let act of msg.actions"
                      (click)="state.executeAction(act.actionCode)"
                      class="w-full py-1.5 px-2 bg-gradient-to-r from-brand-cyan to-brand-purple text-white text-3xs font-bold rounded hover:brightness-110 transition-all flex items-center justify-center gap-1 shadow-glow-cyan uppercase">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                {{ act.label }}
              </button>
            </div>

          </div>

          <!-- Time Indicator -->
          <span class="text-4xs text-slate-600 mt-1 font-mono px-1">
            {{ msg.timestamp | date:'shortTime' }}
          </span>
        </div>

      </div>

      <!-- Quick Suggestion Pills -->
      <div class="px-4 py-2 border-t border-brand-border-light dark:border-brand-border-dark flex items-center gap-1.5 overflow-x-auto whitespace-nowrap bg-slate-950/20 scrollbar-none">
        <button *ngFor="let suggestion of suggestions"
                (click)="sendSuggestion(suggestion)"
                class="px-2.5 py-1 bg-slate-900/60 hover:bg-slate-900 border border-brand-border-dark text-slate-400 hover:text-white rounded-full text-3xs font-semibold tracking-wide transition-all">
          {{ suggestion }}
        </button>
      </div>

      <!-- Message Input box -->
      <div class="p-3 border-t border-brand-border-light dark:border-brand-border-dark bg-slate-950/40">
        <div class="flex items-center gap-2 bg-slate-950/90 border border-brand-border-dark rounded-xl px-3 py-1.5">
          <input #inputBox
                 type="text"
                 placeholder="Ask Copilot anything..."
                 (keydown.enter)="sendMessage(inputBox.value); inputBox.value = ''"
                 class="w-full bg-transparent border-0 outline-none text-xs text-white placeholder-slate-500 font-sans" />
          
          <button (click)="sendMessage(inputBox.value); inputBox.value = ''"
                  class="w-7 h-7 rounded-lg bg-brand-cyan hover:brightness-110 flex items-center justify-center text-white transition-all shadow-glow-cyan">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .text-4xs { font-size: 0.55rem; }
    .text-3xs { font-size: 0.65rem; }
    .text-2xs { font-size: 0.7rem; }
    .scrollbar-none::-webkit-scrollbar {
      display: none;
    }
  `]
})
export class AiCopilotComponent {
  state = inject(StateService);

  @ViewChild('chatContainer') chatContainerElement!: ElementRef<HTMLDivElement>;

  suggestions = [
    'Reserve ICU Bed 08',
    'Replenish Insulin safety stock',
    'Doctor schedule wait times',
    'Clear chat console'
  ];

  constructor() {
    // Automatically scroll to the bottom of the chat logs when a new message arrives
    effect(() => {
      // Access the array to register dependency in signal
      const len = this.state.chatHistory().length;
      setTimeout(() => {
        if (this.chatContainerElement) {
          const el = this.chatContainerElement.nativeElement;
          el.scrollTop = el.scrollHeight;
        }
      }, 100);
    });
  }

  closeDrawer() {
    const rightPanel = document.getElementById('ai-copilot-drawer');
    if (rightPanel) {
      rightPanel.classList.add('translate-x-full');
    }
  }

  sendMessage(text: string) {
    if (!text.trim()) return;
    this.state.sendAiMessage(text);
  }

  sendSuggestion(suggestion: string) {
    this.state.sendAiMessage(suggestion);
  }
}
