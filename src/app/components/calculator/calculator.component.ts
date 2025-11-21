import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CalculatorService } from '../../services/calculator.service';
import { Calculation } from '../../models/calculation.model';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FooterComponent],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.scss'
})
export class CalculatorComponent {
  expression = '';
  displayValue = '0';
  lastInput = '';

  buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+']
  ];

  constructor(
    private calculatorService: CalculatorService,
    private router: Router
  ) {}

  onButtonClick(value: string): void {
    if (value === '=') {
      this.handleEquals();
    } else if (value === 'C') {
      this.clear();
    } else if (this.isOperator(value)) {
      this.handleOperator(value);
    } else if (value === '.') {
      this.handleDecimal();
    } else {
      this.handleNumber(value);
    }
  }

  private handleNumber(num: string): void {
    if (this.displayValue === '0' && num !== '.') {
      this.displayValue = num;
    } else {
      this.displayValue += num;
    }
    this.lastInput = num;
  }

  private handleOperator(op: string): void {
    if (this.expression === '' && this.displayValue !== '') {
      this.expression = this.displayValue + ' ' + op + ' ';
      this.displayValue = '';
    } else if (this.expression !== '' && this.displayValue !== '') {
      // Complete the current operation first
      try {
        const result = this.calculatorService.evaluate(
          this.expression.replace(/\s+/g, '') + this.displayValue
        );
        this.expression = result.toString() + ' ' + op + ' ';
        this.displayValue = '';
      } catch (error) {
        this.displayValue = 'Error';
      }
    }
  }

  private handleDecimal(): void {
    if (!this.displayValue.includes('.')) {
      this.displayValue = this.displayValue === '' ? '0.' : this.displayValue + '.';
    }
  }

  private handleEquals(): void {
    if (this.expression !== '' && this.displayValue !== '') {
      try {
        const fullExpression = this.expression.replace(/\s+/g, '') + this.displayValue;
        const result = this.calculatorService.evaluate(fullExpression);
        
        // Store calculation data
        const calculation: Calculation = {
          expression: this.expression.trim() + this.displayValue,
          result: result,
          paid: false
        };

        // Navigate to payment gateway
        this.router.navigate(['/payment'], { 
          state: { calculation } 
        });
      } catch (error) {
        this.displayValue = 'Error';
      }
    }
  }

  isOperator(value: string): boolean {
    return ['+', '-', '*', '/'].includes(value);
  }

  clear(): void {
    this.expression = '';
    this.displayValue = '0';
    this.lastInput = '';
  }

  backspace(): void {
    if (this.displayValue.length > 1) {
      this.displayValue = this.displayValue.slice(0, -1);
    } else {
      this.displayValue = '0';
    }
  }
}

