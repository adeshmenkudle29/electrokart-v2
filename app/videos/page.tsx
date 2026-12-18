import InfoPageLayout from "@/components/InfoPageLayout";

export default function VideosPage() {
  return (
    <InfoPageLayout
      title="Videos & Tutorials"
      subtitle="Hardware walkthroughs, Gerber export guides, and 3D printing tips."
      category="Information"
      sections={[
        {
          heading: "Official Channel",
          paragraphs: [
            "Visit our YouTube channel from the top bar or footer social links for build logs and component comparisons.",
          ],
        },
      ]}
    />
  );
}
