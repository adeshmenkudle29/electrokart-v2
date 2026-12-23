import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS, PAYMENT_TERMS, POLICY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for buying electronic components and ordering custom PCB, 3D printing and battery pack services from ElectroKart.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <InfoPageLayout
      title="Terms of Service"
      subtitle="The terms that apply when you buy components or order custom manufacturing from ElectroKart."
      category="Policies"
      sections={[
        {
          heading: "1. About These Terms",
          paragraphs: [
            `This website (${BUSINESS.domain}) is operated by ${BUSINESS.legalName}, a ${BUSINESS.businessType.toLowerCase()}. By browsing the website or placing an order, you agree to these terms, our Shipping Policy, our Cancellation & Refund Policy and our Privacy Policy.`,
          ],
        },
        {
          heading: "2. Orders and Pricing",
          paragraphs: [
            "All prices are in Indian Rupees (₹) and are inclusive of all applicable taxes. ElectroKart does not issue GST invoices; after every order you can download an order receipt with the items and amounts.",
            "Prices and stock can change without notice. An order is confirmed only after we accept it and receive the required payment. We may cancel an order if an item is out of stock, a price was shown incorrectly or a payment fails, and we will refund any amount you have paid.",
          ],
        },
        {
          heading: "3. Payments",
          paragraphs: [
            "Online payments are made through Razorpay using the payment methods shown at checkout, such as UPI, debit and credit cards, netbanking and wallets. We never see or store your card or bank details.",
          ],
        },
        {
          heading: "4. Cash on Delivery and Advance Payment",
          bullets: [
            `Cash on Delivery (COD) is available on a part-payment basis. To confirm a COD order, you pay ${PAYMENT_TERMS.codAdvancePct}% of the order total online in advance. The remaining ${100 - PAYMENT_TERMS.codAdvancePct}% is paid to the delivery person when the parcel arrives.`,
            `Custom PCB manufacturing and 3D printing orders need a ${PAYMENT_TERMS.customAdvancePct}% advance payment online. The remaining ${100 - PAYMENT_TERMS.customAdvancePct}% is paid on delivery.`,
            "If a COD parcel is refused or cannot be delivered, the rules in the Cancellation & Refund Policy apply.",
          ],
        },
        {
          heading: "5. Using Electronic Components Safely",
          paragraphs: [
            "Electronic parts, lithium batteries, drone parts and EV parts need care. You are responsible for choosing parts that suit your project and for using them correctly, including the right voltage, current, polarity, wiring, charging method and heat management, as given in the manufacturer's datasheet.",
            "We are not responsible for damage, loss or injury caused by wrong wiring, over-voltage, reverse polarity, short circuits, incorrect soldering, static discharge, wrong charging, physical damage or any other misuse of a product. Our products are not meant for medical, life-support or other safety-critical use.",
          ],
        },
        {
          heading: "6. Custom Manufacturing (PCB, 3D Printing, Battery Packs)",
          bullets: [
            "Custom items are made from the files and specifications you provide. You are responsible for your design being correct and complete, and for having the right to use and manufacture it.",
            "We check files before production and may contact you or reject a file that cannot be manufactured. Online prices are shown at the time of ordering and are confirmed after we review your file and specifications.",
            "Small variations in size, colour and finish are normal in manufacturing.",
            "Once production starts, a custom order cannot be cancelled. See the Cancellation & Refund Policy for details.",
          ],
        },
        {
          heading: "7. Shipping, Cancellation and Returns",
          paragraphs: [
            `We dispatch orders within ${24} hours and deliver all over India. Orders can be cancelled within ${POLICY.cancelWindowHours} hours, and we do not accept returns for change of mind. If an item is dead on arrival, wrong or damaged in transit, you must report it within ${POLICY.claimWindowDays} days of delivery. The full details are in the Shipping Policy and the Cancellation & Refund Policy, which are part of these terms.`,
          ],
        },
        {
          heading: "8. Your Account",
          paragraphs: [
            "Please give correct information and keep your login details safe. You are responsible for all activity under your account.",
          ],
        },
        {
          heading: "9. Things You Must Not Do",
          bullets: [
            "Use the website for anything unlawful or to harm others.",
            "Upload files you do not have the right to use, or files meant to make weapons or other illegal items.",
            "Try to break, copy or misuse the website or its content.",
          ],
        },
        {
          heading: "10. Our Content",
          paragraphs: [
            "The ElectroKart name, logo, website design and our own text and images belong to us. Product names and brands belong to their respective owners. Please do not copy our content without permission.",
          ],
        },
        {
          heading: "11. Limit of Liability",
          paragraphs: [
            "To the extent allowed by law, our total liability for any claim related to an order is limited to the amount you paid for the product or service in question. We are not liable for indirect or consequential losses such as lost time, lost profit or damage to other equipment.",
          ],
        },
        {
          heading: "12. Governing Law and Disputes",
          paragraphs: [
            "These terms are governed by the laws of India. We encourage you to contact us first so we can solve the problem; any dispute that cannot be settled will be handled by the courts that have jurisdiction under Indian law.",
          ],
        },
        {
          heading: "13. Changes and Contact",
          paragraphs: [
            `We may update these terms from time to time; the version on this page applies to new orders. Questions? Contact us at ${BUSINESS.email} or ${BUSINESS.phone}.`,
          ],
        },
      ]}
    />
  );
}
