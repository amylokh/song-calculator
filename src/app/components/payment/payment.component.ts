import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService } from '../../services/payment.service';
import { Calculation } from '../../models/calculation.model';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent implements OnInit {
  calculation: Calculation | null = null;
  paymentAmount = 10;
  paymentCurrency = 'INR';
  selectedMethod = 'upi';
  isProcessing = false;
  paymentSuccess = false;
  amountError = '';
  minAmount = 10;

  paymentMethods = [
    { id: 'upi', name: 'UPI', icon: '📱', description: 'Google Pay, PhonePe, BHIM' }
  ];

  upiProviders = [
    { id: 'gpay', name: 'Google Pay', icon: '🅖' },
    { id: 'phonepe', name: 'PhonePe', icon: '📱' },
    { id: 'bhim', name: 'BHIM', icon: '🏦' }
  ];

  selectedUpiProvider = 'gpay';

  constructor(
    private paymentService: PaymentService,
    private router: Router
  ) {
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

  selectPaymentMethod(methodId: string): void {
    this.selectedMethod = methodId;
  }

  selectUpiProvider(providerId: string): void {
    this.selectedUpiProvider = providerId;
  }

  isPaymentAmountValid(): boolean {
    return this.paymentAmount >= this.minAmount;
  }

  isPayButtonEnabled(): boolean {
    return this.isPaymentAmountValid() && !this.isProcessing;
  }

  onAmountChange(): void {
    if (this.paymentAmount < this.minAmount) {
      this.amountError = `Amount must be at least ₹${this.minAmount}`;
    } else {
      this.amountError = '';
    }
  }

  incrementAmount(): void {
    this.paymentAmount += 1;
    this.onAmountChange();
  }

  decrementAmount(): void {
    if (this.paymentAmount > this.minAmount) {
      this.paymentAmount -= 1;
      this.onAmountChange();
    }
  }

  processPayment(): void {
    this.isProcessing = true;

    const providerName = this.upiProviders.find(p => p.id === this.selectedUpiProvider)?.name || 'UPI';

    this.paymentService.processPayment(providerName, this.paymentAmount).subscribe({
      next: (response) => {
        this.isProcessing = false;
        this.paymentSuccess = true;

        // Store payment success and navigate to results after a delay
        setTimeout(() => {
          if (this.calculation) {
            this.calculation.paid = true;
            this.router.navigate(['/results'], {
              state: { calculation: this.calculation }
            });
          }
        }, 2000);
      },
      error: (error) => {
        this.isProcessing = false;
        alert('Payment failed. Please try again.');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
