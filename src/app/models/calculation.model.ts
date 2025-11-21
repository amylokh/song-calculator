export interface Calculation {
  expression: string;
  result: number;
  paid: boolean;
}

export interface PaymentData {
  amount: number;
  currency: string;
  method: string;
}
