import { PaymentInterface } from "../interfaces/payment.interface";

/**
 * WITH Open/Closed Principle (OCP)
 *
 * `Payment` depends on the `PaymentInterface` abstraction rather than concrete classes.
 * It is CLOSED for modification: adding new payment methods (e.g., Cash, Crypto)
 * does not require changing this class.
 */
export class Payment {
  constructor(private payment: PaymentInterface) {}

  process(): void {
    this.payment.processPayment();
  }
}
