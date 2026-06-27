import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import IndustryList from "../sections/IndustryList";

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries we serve" sub="Specialized expertise across the world's most demanding industrial sectors." />
      <IndustryList />
      <CTA title="Ready to discuss your industry needs?" />
    </>
  );
}
