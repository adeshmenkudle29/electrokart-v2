import InfoPageLayout from "@/components/InfoPageLayout";

export default function CsrPage() {
  return (
    <InfoPageLayout
      title="CSR Initiative"
      subtitle="Supporting STEM education, engineering student labs, and sustainable hardware practices."
      category="Policies"
      sections={[
        {
          heading: "Community & STEM Access",
          paragraphs: [
            "We aim to expand access to affordable prototyping kits, mentorship, and safe e-waste awareness for students and local makers.",
          ],
        },
      ]}
    />
  );
}
