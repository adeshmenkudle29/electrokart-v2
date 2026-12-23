import { permanentRedirect } from "next/navigation";

// The old combined page is now two separate policies.
export default function ShippingAndRefundRedirect() {
  permanentRedirect("/shipping-policy");
}
