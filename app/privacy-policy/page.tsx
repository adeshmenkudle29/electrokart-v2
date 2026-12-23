import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ElectroKart collects, uses, shares and protects your personal information, payment details and uploaded design files.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      subtitle="How we collect, use, share and protect your personal information and your design files."
      category="Policies"
      sections={[
        {
          heading: "1. Who We Are",
          paragraphs: [
            `This website (${BUSINESS.domain}) is operated by ${BUSINESS.legalName}, a ${BUSINESS.businessType.toLowerCase()}. In this policy "we", "us" and "our" mean ${BUSINESS.legalName}. By using the website or placing an order, you agree to this policy.`,
          ],
        },
        {
          heading: "2. Information We Collect",
          paragraphs: [
            "We collect only the information needed to run your order and support you:",
          ],
          bullets: [
            "Contact and delivery details: name, email address, phone number and shipping address.",
            "Order details: the items you buy, amounts paid and order status.",
            "Design files you upload for PCB manufacturing, 3D printing or battery packs, such as Gerber archives and 3D models (STL, 3MF, STEP and similar).",
            "Account details if you create an account (name, email and saved addresses).",
            "Basic technical data such as browser type and pages visited, to keep the website working properly.",
          ],
        },
        {
          heading: "3. Payment Information",
          paragraphs: [
            "Online payments are processed by Razorpay. Your card, UPI, netbanking or wallet details are entered on Razorpay's secure payment page and are not stored on our servers. We receive only the payment reference and the payment status (paid, failed or refunded).",
          ],
        },
        {
          heading: "4. How We Use Your Information",
          bullets: [
            "To process, pack, ship and track your orders.",
            "To review your design files, prepare quotes and manufacture your custom orders.",
            "To send order updates and answer your questions by phone, WhatsApp, SMS or email.",
            "To process refunds, prevent fraud and meet legal requirements.",
            "To improve the website and our products.",
          ],
        },
        {
          heading: "5. Who We Share It With",
          paragraphs: [
            "We do not sell your personal information. We share it only with the services that are needed to complete your order:",
          ],
          bullets: [
            "Shiprocket and its courier partners: your name, phone number and delivery address, so your parcel can be delivered.",
            "Razorpay: payment and refund processing.",
            "Our website and database hosting providers, who store the website data on our behalf.",
            "Government or legal authorities, when we are required to do so by law.",
          ],
        },
        {
          heading: "6. Your Design Files Stay Yours",
          paragraphs: [
            "Your Gerber files, schematics and 3D models remain your property. We use them only to prepare quotes, check the design and manufacture your order, and we do not share them with anyone except what is needed for production. Files are stored in private storage that only we can access.",
          ],
        },
        {
          heading: "7. Cookies and Local Storage",
          paragraphs: [
            "The website uses your browser's local storage and similar technology to remember your cart, saved addresses and login so that the site works smoothly. You can clear this at any time from your browser settings, but some features may stop working.",
          ],
        },
        {
          heading: "8. How Long We Keep Your Data",
          paragraphs: [
            "We keep order and payment records for as long as needed for accounting, warranty and legal purposes. Design files are kept for a reasonable period to handle reorders and support, after which they may be deleted. You can ask us to delete your files or account at any time.",
          ],
        },
        {
          heading: "9. Security",
          paragraphs: [
            "We use secure (HTTPS) connections, access controls and private storage to protect your information. No online service can be 100% secure, but we take reasonable steps to keep your data safe.",
          ],
        },
        {
          heading: "10. Your Choices and Rights",
          paragraphs: [
            `You can ask us to see, correct or delete the personal information we hold about you, or to stop sending you updates, by writing to ${BUSINESS.email}. We will respond within a reasonable time and as required by applicable Indian law.`,
          ],
        },
        {
          heading: "11. Children",
          paragraphs: [
            "Our website is meant for adults. If you are under 18, please place orders only with the help of a parent or guardian.",
          ],
        },
        {
          heading: "12. Changes and Contact",
          paragraphs: [
            `We may update this policy from time to time; the latest version is always on this page. For any privacy question, contact us at ${BUSINESS.email} or ${BUSINESS.phone}.`,
          ],
        },
      ]}
    />
  );
}
