import { PaymentInterface } from "../interfaces/payment.interface";

/**
 * Concrete strategy for UPI payments.
 * Extends payment behavior without modifying `Payment`.
 */
export class UPIPayment implements PaymentInterface {
  processPayment(): void {
    console.log("Processing UPI payment");
  }
}
