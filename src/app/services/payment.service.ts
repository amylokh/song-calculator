import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor() { }

  processPayment(method: string, amount: number): Observable<{ success: boolean; transactionId: string; message: string }> {
    // Simulate payment processing with a delay
    const transactionId = 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // For now, always return success
    return of({
      success: true,
      transactionId: transactionId,
      message: `Payment of INR ${amount} via ${method} successful!`
    }).pipe(
      delay(2000) // Simulate network delay
    );
  }

  generateOrderId(): string {
    return 'ORDER_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
  }
}
