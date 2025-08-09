import { Routes } from '@angular/router';

//Pages components
import { Dashboard } from './pages/dashboard/dashboard';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';
import { CalculatorComponent } from './pages/calculator.component/calculator.component';

export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'profile', component: Profile },
  { path: 'settings', component: Settings },
  { path: 'calculator', component: CalculatorComponent },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // Redirigir por defecto
  //   { path: '**', redirectTo: 'dashboard' }, // Ruta por defecto si no existe
];
