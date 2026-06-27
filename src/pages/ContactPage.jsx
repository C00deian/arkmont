import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionTitle from "../components/ui/SectionTitle";

const services = ["Testing & Commissioning", "Startup & Installation", "Alignment & Maintenance", "Shutdown Support", "Technology", "Rotating Equipment Services", "Static Equipment Services", "Electrical Services", "Instrumentation Services", "Fire Water Systems", "Fire & Gas Systems", "HVAC Commissioning", "Project Completion Management"];
const offices = [
  ["Gomati Nagar", "Main Office & Lucknow", "Industrial", "Gomati Nagar", "India"],
  ["Dubai, UAE", "Middle East Operations", "Dubai Industrial City", "P.O. Box 123456", "United Arab Emirates"],
  ["Singapore", "Asia Pacific Hub", "Jurong Industrial Estate", "Singapore 628234", "Republic of Singapore"],
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get in touch" sub="Ready to discuss your project? Contact our team to learn how ARKMONT can support your Installation, Testing, commissioning, Startup and maintenance needs." />
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl font-bold mb-8">Contact information</h2>
            <div className="space-y-6">
              <div className="flex gap-4"><Phone className="text-blue-700 shrink-0" /><div><h3 className="font-semibold mb-1">Phone</h3><p className="text-muted">+1 (555) 123-4567<br />+1 (555) 123-4568</p></div></div>
              <div className="flex gap-4"><Mail className="text-blue-700 shrink-0" /><div><h3 className="font-semibold mb-1">Email</h3><p className="text-muted">info@arkmont.com<br />admin@arkmont.in</p></div></div>
              <div className="flex gap-4"><MapPin className="text-blue-700 shrink-0" /><div><h3 className="font-semibold mb-1">Global headquarters</h3><p className="text-muted">1247 Industrial Parkway<br />Houston, TX 77002<br />United States</p></div></div>
              <div className="flex gap-4"><Clock className="text-blue-700 shrink-0" /><div><h3 className="font-semibold mb-1">Office hours</h3><p className="text-muted">Monday - Friday: 8:00 AM - 6:00 PM IST<br />Saturday - Sunday: Closed<br />24/7 emergency support available for active projects</p></div></div>
            </div>
          </Reveal>
          <Reveal>
            <h2 className="text-3xl font-bold mb-8">Send us a message</h2>
            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">{["Name", "Email", "Phone", "Company"].map((label) => <label key={label} className="text-sm font-medium">{label}<input className="mt-2 w-full border border-slate-300 rounded-md px-4 h-11 outline-blue-600" /></label>)}</div>
              <label className="block text-sm font-medium">Service interest<select className="mt-2 w-full border border-slate-300 rounded-md px-4 h-11 bg-white"><option>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
              <label className="block text-sm font-medium">Message<textarea rows="6" className="mt-2 w-full border border-slate-300 rounded-md p-4 outline-blue-600" /></label>
              <button className="btn btn-primary">Send message</button>
            </form>
          </Reveal>
        </div>
      </section>
      <section className="section-padding bg-muted">
        <div className="container-custom"><SectionTitle title="Legal information" />
          <Reveal className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-lg shadow-blue-700/5 grid sm:grid-cols-2 gap-6">
            <div><p className="text-sm text-muted">Full Legal Name</p><p className="font-medium">Arkmont Technology Pvt Ltd.</p></div>
            <div><p className="text-sm text-muted">CIN</p><p className="font-medium">-SRNAC3404031</p></div>
            <div><p className="text-sm text-muted">Registered Office</p><p className="font-medium">Lonapur Gomati Nagar Extension, Lucknow<br />Pin Code - 226010<br />Uttar Pradesh, India</p></div>
            <div><p className="text-sm text-muted">Contact Email</p><p className="font-medium">admin@arkmont.in</p></div>
          </Reveal>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom"><SectionTitle title="Global presence" copy="ARKMONT operates from strategic locations in India and worldwide to serve our clients effectively." /><div className="grid md:grid-cols-3 gap-6 lg:gap-8">{offices.map(([city, role, ...address]) => <Reveal key={city} className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5"><MapPin className="text-blue-700 mb-4" /><h3 className="text-xl font-semibold mb-1">{city}</h3><p className="text-sm font-medium text-primary mb-4">{role}</p><p className="text-muted">{address.map((line) => <span className="block" key={line}>{line}</span>)}</p></Reveal>)}</div></div>
      </section>
    </>
  );
}
