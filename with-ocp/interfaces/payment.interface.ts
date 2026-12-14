/**
 * Abstraction (Contract) for all payment strategies.
 *
 * New payment methods only need to implement this interface—
 * no existing classes need to be modified.
 */
export interface PaymentInterface {
  processPayment(): void;
}
