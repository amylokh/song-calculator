import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Calculation } from '../../models/calculation.model';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule, FooterComponent],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent implements OnInit {
  calculation: Calculation | null = null;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['calculation']) {
      this.calculation = navigation.extras.state['calculation'];
    }
  }

  ngOnInit(): void {
    if (!this.calculation) {
      this.router.navigate(['/']);
    }
  }

  newCalculation(): void {
    this.router.navigate(['/']);
  }

  copyResult(): void {
    if (this.calculation?.result) {
      navigator.clipboard.writeText(this.calculation.result.toString()).then(() => {
        alert('Result copied to clipboard!');
      });
    }
  }
}
