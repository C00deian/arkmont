import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import IndustryList from "../sections/IndustryList";

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries we serve" sub="Trusted partner for critical industrial operations across diverse sectors worldwide." />
      <IndustryList />
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold mb-4">Cross-industry expertise</h2><p className="text-lg text-muted max-w-2xl mx-auto">While we specialize in specific sectors, our core competencies translate across industries. Our systematic approach to commissioning, testing, and maintenance ensures consistent quality regardless of the application.</p></Reveal>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[["Technical excellence", "Certified personnel with deep equipment and system knowledge"], ["Safety leadership", "Zero incident culture with rigorous HSE protocols"], ["Proven methodologies", "Systematic processes ensuring consistent outcomes"]].map(([title, copy]) => <Reveal key={title} className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5 text-center"><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-muted">{copy}</p></Reveal>)}
          </div>
        </div>
      </section>
      <CTA title="Ready to discuss your industry needs?" copy="Contact our team to learn how ARKMONT's sector expertise can support your next project." buttonLabel="Get in touch" />
    </>
  );
}
