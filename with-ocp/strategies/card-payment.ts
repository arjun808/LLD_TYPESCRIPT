import { PaymentInterface } from "../interfaces/payment.interface";

/**
 * Concrete strategy for card payments.
 * Extends payment behavior without modifying `Payment`.
 */
export class CardPayment implements PaymentInterface {
  processPayment(): void {
    console.log("Processing card payment");
  }
}
