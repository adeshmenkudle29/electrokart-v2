import InfoPageLayout from "@/components/InfoPageLayout";

export default function AboutUsPage() {
  return (
    <InfoPageLayout
      title="About Us"
      subtitle="Built for engineers, students, startups, and robotics teams across India."
      category="Services"
      sections={[
        {
          heading: "Who We Are",
          paragraphs: [
            "ElectroKart combines a curated electronics catalog with on-demand PCB manufacturing, FDM 3D printing, and custom battery pack quoting.",
          ],
        },
      ]}
    />
  );
}
