import { Award, CheckCircle2, Shield, TriangleAlert, Users } from "lucide-react";
import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionTitle from "../components/ui/SectionTitle";

const metrics = [["2.4M+", "Safe work hours"], ["0.12", "TRIR (2025)"], ["500+", "Projects completed"], ["98.7%", "Client satisfaction"]];
const principles = [
  [Shield, "Zero incident culture", "Every team member is empowered to stop work if unsafe conditions are identified. Safety is never compromised for schedule or cost."],
  [Users, "Comprehensive training", "Ongoing safety training and competency verification for all personnel. Regular safety meetings and toolbox talks on every project."],
  [TriangleAlert, "Risk management", "Systematic hazard identification, risk assessment, and mitigation planning before work begins. Continuous monitoring throughout execution."],
  [CheckCircle2, "Incident reporting", "Transparent reporting of all incidents, near misses, and unsafe conditions. Root cause analysis and corrective action implementation."],
];
const certifications = [
  ["ISO 9001:2015", "Quality Management System certification ensuring consistent delivery of services meeting customer and regulatory requirements."],
  ["ISO 14001:2015", "Environmental Management System certification demonstrating commitment to environmental protection and sustainability."],
  ["ISO 45001:2018", "Occupational Health and Safety Management System certification for systematic workplace safety management."],
  ["API Certifications", "American Petroleum Institute certifications for personnel performing specialized inspection and testing services."],
  ["ASME Authorizations", "American Society of Mechanical Engineers authorizations for pressure vessel and piping system inspections."],
  ["NACE Certifications", "National Association of Corrosion Engineers certifications for coating inspection and corrosion control specialists."],
];

function IconCard({ Icon, title, copy, small = false }) {
  return (
    <Reveal className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-700/10 text-blue-700 mb-4"><Icon className="w-6 h-6" /></div>
      <h3 className={`${small ? "text-lg" : "text-xl"} font-semibold mb-3`}>{title}</h3>
      <p className={`${small ? "text-sm" : ""} text-muted leading-relaxed`}>{copy}</p>
    </Reveal>
  );
}

export default function HseQualityPage() {
  return (
    <>
      <PageHero title="HSE and quality commitment" sub="Safety, environmental stewardship, and quality excellence are fundamental to everything we do." />
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="Safety performance" copy="Our commitment to safety is reflected in our industry-leading performance metrics." />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {metrics.map(([value, label]) => <Reveal key={label} className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5 text-center"><div className="text-3xl md:text-4xl font-bold text-primary mb-2">{value}</div><div className="text-sm text-muted">{label}</div></Reveal>)}
          </div>
        </div>
      </section>
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <SectionTitle title="Health, safety, and environment principles" copy="Our HSE management system is built on these core principles." />
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">{principles.map(([Icon, title, copy]) => <IconCard key={title} Icon={Icon} title={title} copy={copy} />)}</div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="Quality standards and certifications" copy="Maintaining the highest standards through internationally recognized certifications." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">{certifications.map(([title, copy]) => <IconCard key={title} Icon={Award} title={title} copy={copy} small />)}</div>
        </div>
      </section>
      <section className="section-padding bg-muted">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our commitment</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>At ARKMONT, we believe that every person has the right to return home safely at the end of each workday. This fundamental principle drives our comprehensive HSE management system and quality assurance processes.</p>
              <p>We are committed to continuous improvement in all aspects of our operations. Through regular audits, management reviews, and employee engagement, we identify opportunities to enhance our safety performance and service quality.</p>
              <p>Our certifications are not just credentials on the wall—they represent our daily commitment to excellence. Every project is executed in accordance with our certified management systems, ensuring consistent, high-quality outcomes for our clients.</p>
            </div>
            <div className="mt-8 p-6 bg-blue-700/10 rounded-xl border-l-4 border-blue-700">
              <p className="font-semibold mb-2">Leadership commitment</p>
              <p className="text-sm text-muted italic">"Safety and quality are not negotiable. They are the foundation of our business and the reason our clients trust us with their most critical projects."</p>
              <p className="text-sm text-muted mt-2">— ARKMONT Leadership Team</p>
            </div>
          </Reveal>
          <Reveal className="relative rounded-2xl overflow-hidden shadow-xl shadow-blue-700/10 aspect-[4/3]">
            <img src="https://images.unsplash.com/photo-1599277186677-fafcf8d96740" alt="ARKMONT safety meeting" className="w-full h-full object-cover" />
          </Reveal>
        </div>
      </section>
      <CTA title="Partner with a safety-first organization" copy="Learn more about our HSE and quality management systems and how they benefit your projects." buttonLabel="Contact us" />
    </>
  );
}
