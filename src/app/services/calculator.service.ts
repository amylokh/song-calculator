import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  constructor() { }

  evaluate(expression: string): number {
    try {
      // Remove spaces and validate expression
      const cleanExpression = expression.replace(/\s+/g, '');
      
      // Basic validation
      if (!cleanExpression || /[^\d+\-*/.()]/.test(cleanExpression)) {
        throw new Error('Invalid expression');
      }

      // Using Function constructor as eval alternative (safer in this context)
      const result = Function('"use strict"; return (' + cleanExpression + ')')();
      return parseFloat(result.toFixed(10)); // Limit decimal places
    } catch (error) {
      throw new Error('Invalid calculation');
    }
  }

  formatExpression(expression: string): string {
    return expression.replace(/\*/g, '×').replace(/\//g, '÷');
  }

  getLastOperator(expression: string): string {
    const operators = ['+', '-', '*', '/'];
    let lastOperator = '';
    let lastIndex = -1;

    operators.forEach(op => {
      const index = expression.lastIndexOf(op);
      if (index > lastIndex) {
        lastIndex = index;
        lastOperator = op;
      }
    });

    return lastOperator;
  }

  isCompleteExpression(expression: string): boolean {
    if (!expression) return false;
    const cleanExpression = expression.trim();
    // Check if expression ends with an operator
    return !/[+\-*/]$/.test(cleanExpression) && /[\d]$/.test(cleanExpression);
  }
}
