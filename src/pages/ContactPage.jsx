import { Mail, MapPin } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get in touch" sub="Discuss your project requirements with our technical team." />
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12">
          <Reveal>
            <h2 className="text-3xl font-bold mb-6">Contact information</h2>
            <div className="space-y-5 prose-copy">
              <p className="flex gap-3"><MapPin className="text-blue-700" />Lonapur Gomati Nagar Extension, Lucknow, Uttar Pradesh 226010, India</p>
              <p className="flex gap-3"><Mail className="text-blue-700" />admin@arkmont.in</p>
            </div>
            <h2 className="text-2xl font-bold mt-12 mb-5">Global presence</h2>
            <div className="grid grid-cols-3 gap-3 text-sm"><b>Gomati Nagar</b><b>Dubai, UAE</b><b>Singapore</b></div>
          </Reveal>
          <Reveal>
            <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
            <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
              {["Full name", "Email address", "Phone number", "Company"].map((label) => <input key={label} placeholder={label} className="w-full border border-slate-300 rounded-md px-4 h-11 outline-blue-600" />)}
              <textarea placeholder="How can we help?" rows="6" className="w-full border border-slate-300 rounded-md p-4 outline-blue-600" />
              <button className="btn btn-primary">Send message</button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
