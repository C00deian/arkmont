import { Settings } from "lucide-react";
import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";

const groups = [
  ["Core commissioning services", [
    ["Testing & commissioning", "Comprehensive pre-commissioning, commissioning, and performance testing services ensuring systems meet design specifications and operational requirements."],
    ["Startup & installation", "Expert mechanical installation and startup services for rotating and static equipment, including alignment, coupling, and initial operation verification."],
    ["Alignment & maintenance", "Precision laser alignment services for rotating equipment, coupled with preventive and predictive maintenance programs to maximize reliability."],
    ["Shutdown support", "Comprehensive turnaround planning and execution services, including scope development, resource coordination, and critical path management."],
    ["Technology", "Advanced technological solutions, system integrations, and digital transformation services designed to optimize industrial operations, control systems, and enterprise connectivity."],
  ]],
  ["Equipment-specific services", [
    ["Rotating equipment services", "Specialized services for pumps, compressors, turbines, and motors including installation, alignment, vibration analysis, and performance optimization."],
    ["Static equipment services", "Testing and commissioning of pressure vessels, heat exchangers, storage tanks, and piping systems with comprehensive integrity verification."],
    ["Electrical services", "Complete electrical testing and commissioning including power distribution, motor control centers, transformers, and protection systems."],
    ["Instrumentation services", "Calibration, loop checking, and commissioning of process instrumentation, control valves, and distributed control systems."],
  ]],
  ["Specialized systems", [
    ["Fire water systems", "Installation, testing, and commissioning of fire water networks, pumps, hydrants, and deluge systems per NFPA standards."],
    ["Fire & gas systems", "Complete commissioning of fire detection, gas monitoring, and emergency shutdown systems with functional safety verification."],
    ["HVAC commissioning", "Testing and balancing of heating, ventilation, and air conditioning systems ensuring optimal performance and energy efficiency."],
    ["Project completion management", "Comprehensive CCMS (Computerized Construction Management System) implementation for punch list management and project closeout."],
  ]],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Comprehensive service solutions" sub="End-to- end Installation, commissioning, testing, Startup support and maintenance services for critical industrial systems and equipment." />
      <section className="section-padding">
        <div className="container-custom space-y-20">
          {groups.map(([heading, items]) => <div key={heading}><h2 className="text-3xl font-bold mb-8">{heading}</h2><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">{items.map(([title, copy]) => <Reveal key={title} className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5 flex flex-col"><div className="w-12 h-12 rounded-xl bg-blue-700/10 text-blue-700 flex items-center justify-center mb-4"><Settings /></div><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-muted mb-6 grow">{copy}</p><span className="text-sm font-medium text-primary">Learn more</span></Reveal>)}</div></div>)}
        </div>
      </section>
      <section className="section-padding bg-muted"><div className="container-custom grid lg:grid-cols-2 gap-12 items-center"><Reveal><h2 className="text-3xl md:text-4xl font-bold mb-6">Our service approach</h2><div className="space-y-4 text-muted"><p>ARKMONT delivers integrated commissioning and maintenance solutions tailored to each client's specific requirements. Our systematic approach ensures safe, efficient project execution from planning through final handover.</p><p>We combine technical expertise with proven methodologies to minimize risk, optimize schedules, and ensure systems perform as designed. Our certified personnel follow industry best practices and client-specific procedures throughout every engagement.</p></div><div className="mt-8 space-y-4">{[["Detailed planning and preparation", "Comprehensive scope development and resource mobilization"], ["Systematic execution", "Structured testing protocols and quality verification"], ["Complete documentation", "Detailed records and as-built documentation packages"], ["Knowledge transfer", "Operator training and ongoing technical support"]].map(([title, copy]) => <div className="flex items-start" key={title}><span className="w-2 h-2 rounded-full bg-blue-700 mt-2 mr-3 shrink-0" /><div><p className="font-semibold mb-1">{title}</p><p className="text-sm text-muted">{copy}</p></div></div>)}</div></Reveal><Reveal className="rounded-2xl overflow-hidden shadow-xl shadow-blue-700/10 aspect-[4/3]"><img src="https://images.unsplash.com/photo-1685302910286-59273f5aef4b" alt="ARKMONT service team performing commissioning work" className="w-full h-full object-cover" /></Reveal></div></section>
      <CTA title="Need expert commissioning services?" copy="Contact our team to discuss your project requirements and discover how ARKMONT can deliver results." buttonLabel="Request consultation" />
    </>
  );
}
