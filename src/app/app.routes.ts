import { Routes } from '@angular/router';
import { CalculatorComponent } from './components/calculator/calculator.component';
import { PaymentComponent } from './components/payment/payment.component';
import { ResultsComponent } from './components/results/results.component';

export const routes: Routes = [
  { path: '', component: CalculatorComponent },
  { path: 'payment', component: PaymentComponent },
  { path: 'results', component: ResultsComponent },
  { path: '**', redirectTo: '' }
];
