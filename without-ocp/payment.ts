/**
 * WITHOUT Open/Closed Principle (OCP)
 *
 * Violation:
 * Every time a new payment method is introduced (e.g., UPI or CASH),
 * we have to open and modify the `Payment` class by adding another `else if` branch.
 * This increases the risk of breaking existing, tested payment logic.
 */

export enum PaymentType {
  UPI = "UPI",
  CARD = "CARD",
  CASH = "CASH",
  NET_BANKING = "NET_BANKING",
}

class Payment {
  private paymentType: PaymentType;

  constructor(type: PaymentType) {
    this.paymentType = type;
  }

  // Violates OCP: must be modified whenever a new PaymentType is added
  processPayment(): void {
    if (this.paymentType === PaymentType.CARD) {
      console.log("Processing card payment");
    } else if (this.paymentType === PaymentType.NET_BANKING) {
      console.log("Processing net banking payment");
    } else {
      console.log(`Unsupported payment type: ${this.paymentType}`);
    }
  }
}

// Example usage
const cardPayment = new Payment(PaymentType.CARD);
cardPayment.processPayment();

const netBankingPayment = new Payment(PaymentType.NET_BANKING);
netBankingPayment.processPayment();
