import { Payment } from "./payment/payment";
import { CardPayment } from "./strategies/card-payment";
import { UPIPayment } from "./strategies/upi-payment";

/**
 * Entry point for the OCP-compliant payment example.
 * To support a new payment method, create a new strategy class
 * implementing `PaymentInterface` and pass it into `Payment`.
 */
const cardPayment = new Payment(new CardPayment());
cardPayment.process();

const upiPayment = new Payment(new UPIPayment());
upiPayment.process();
