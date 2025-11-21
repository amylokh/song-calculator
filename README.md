# 💰 MathMoney - Premium Calculator

A quirky and funny calculator app that requires payment to unlock calculation results! Pay INR 10 via UPI to see your premium calculation results. Perfect for those who believe math should be monetized! 🚀

## Features

- 🧮 **Basic Calculator**: Supports addition, subtraction, multiplication, and division
- 💳 **Razorpay-style Payment Gateway**: Beautiful UI inspired by Razorpay
- 📱 **UPI Payment Simulation**: Choose from Google Pay, PhonePe, or BHIM
- 💵 **Pay-to-see-results**: Each calculation requires INR 10 payment
- 📊 **Results Display**: Shows complete calculation expression and result after payment
- 📱 **Fully Responsive**: Works seamlessly on mobile, tablet, and desktop
- ✨ **Smooth User Flow**: Intuitive navigation between calculator, payment, and results

## User Flow

1. **Calculator Page**: User enters numbers and selects operations (+, -, ×, ÷)
2. **Hit Equals (=)**: Triggers navigation to payment gateway
3. **Payment Gateway**: User selects UPI provider and completes payment
4. **Success Page**: Shows the calculation expression and unlocked result
5. **New Calculation**: User can start a new calculation or go back

## Tech Stack

- **Framework**: Angular 17.3
- **Language**: TypeScript
- **Styling**: SCSS
- **State Management**: Component state with Angular Router
- **Services**: 
  - `CalculatorService`: Handles mathematical operations
  - `PaymentService`: Simulates payment processing

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── calculator/         # Main calculator component
│   │   ├── payment/            # Payment gateway component
│   │   └── results/            # Results display component
│   ├── models/
│   │   └── calculation.model.ts # Data models
│   ├── services/
│   │   ├── calculator.service.ts
│   │   └── payment.service.ts
│   ├── app.routes.ts           # Routing configuration
│   ├── app.component.ts        # Root component
│   └── app.component.html
├── styles.scss                 # Global styles
└── main.ts                     # Application entry point
```

## Development server

Run `npm start` or `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `npm run build` or `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `npm test` or `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Key Components

### Calculator Component
- Displays numeric keypad (0-9), operations (+, -, ×, ÷), and decimal point
- Shows current calculation expression and display value
- Handles number input, operator handling, decimal management
- Evaluates expression and navigates to payment when equals is pressed

### Payment Component
- Simulates Razorpay-style payment gateway
- Shows amount to pay (INR 10)
- Allows UPI provider selection (Google Pay, PhonePe, BHIM)
- Displays security information and payment processing state
- Shows success animation and redirects to results on payment completion

### Results Component
- Displays the calculation expression and result
- Shows payment confirmation badge
- Provides copy-to-clipboard functionality
- Option to perform a new calculation

## Services

### CalculatorService
- `evaluate(expression)`: Evaluates mathematical expressions safely
- `formatExpression(expression)`: Formats operators for display (× and ÷)
- `getLastOperator(expression)`: Identifies the last operator in expression
- `isCompleteExpression(expression)`: Validates if expression is complete

### PaymentService
- `processPayment(method, amount)`: Simulates payment processing with 2-second delay
- `generateOrderId()`: Creates unique order IDs for transactions
- Always returns success (can be enhanced for real payment gateway)

## Design Highlights

- **Color Scheme**: Purple gradient (667eea to 764ba2) for modern look
- **Responsive Design**: Mobile-first approach with breakpoints at 480px and 768px
- **Smooth Animations**: Scale animations on buttons, success animations on payment
- **Accessibility**: Proper button styling, touch-friendly sizing
- **User Experience**: Clear visual feedback for all interactions

## How to Use

1. Start the dev server: `npm start`
2. Navigate to `http://localhost:4200/`
3. Enter a calculation (e.g., 12 + 8)
4. Press the equals button (=)
5. Select a UPI provider on the payment page
6. Click "Pay ₹10"
7. View your results on the next page!

## Future Enhancements

- Integration with real Razorpay API
- Multiple payment gateways (Card, Net Banking, Wallet)
- Payment failure simulation
- Calculation history
- More advanced math operations
- Dark mode toggle
- Multi-language support

## License

MIT

---

**Built with quirky humor and premium math calculations™** 🧮💎
