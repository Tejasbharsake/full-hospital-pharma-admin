import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from './services/state.service';
import { SidebarComponent } from './components/sidebar.component';
import { NavbarComponent } from './components/navbar.component';
import { CommandPaletteComponent } from './components/command-palette.component';
import { AiCopilotComponent } from './components/ai-copilot.component';
import { DashboardComponent } from './components/dashboard.component';
import { PatientsComponent } from './components/patients.component';
import { DoctorsComponent } from './components/doctors.component';
import { PharmacyComponent } from './components/pharmacy.component';
import { BillingComponent } from './components/billing.component';
import { SettingsComponent } from './components/settings.component';
import { LandingComponent } from './components/landing.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    CommandPaletteComponent,
    AiCopilotComponent,
    DashboardComponent,
    PatientsComponent,
    DoctorsComponent,
    PharmacyComponent,
    BillingComponent,
    SettingsComponent,
    LandingComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Aegis Healthcare & Pharmacy Admin';
  state = inject(StateService);
}
