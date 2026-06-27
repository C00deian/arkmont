import { useState } from "react";
import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { projects } from "../data/siteData";

export default function ProjectsPage() {
  const filters = ["All projects", "Commissioning", "Maintenance", "Safety systems"];
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const filteredProjects = projects.filter(([, , , , , category]) => activeFilter === "All projects" || category === activeFilter);

  return (
    <>
      <PageHero title="Project Portfolio" sub="Proven track record of successful project delivery across diverse industries and geographies." />
      <section className="py-12">
        <div className="container-custom">
          <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-blue-700/10 aspect-[21/9]">
            <img src="https://images.unsplash.com/photo-1599277186677-fafcf8d96740" className="w-full h-full object-cover" alt="ARKMONT project team at industrial facility" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
              <div className="container-custom"><div className="max-w-2xl text-white"><h2 className="text-3xl md:text-4xl font-bold mb-4">Delivering excellence worldwide</h2><p className="text-lg text-white/90 leading-relaxed">Over 500 successfully completed projects across 25 countries, demonstrating our commitment to technical excellence and client satisfaction.</p></div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-8 border-b">
        <div className="container-custom flex flex-wrap gap-3 justify-center">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveFilter(item)}
              aria-pressed={activeFilter === item}
              className={`h-9 px-4 rounded-md text-sm font-medium border transition ${activeFilter === item ? "bg-primary text-white border-blue-700" : "bg-white border-slate-200 hover:bg-slate-100"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map(([title, sector, description, achievements, tags]) => (
            <Reveal className="bg-white rounded-2xl p-6 shadow-lg shadow-blue-700/5 hover:-translate-y-1 transition flex flex-col" key={title}>
              <div className="mb-4"><h3 className="text-xl font-semibold mb-2">{title}</h3><p className="text-sm font-medium text-primary">{sector}</p></div>
              <p className="text-muted leading-relaxed mb-4 grow">{description}</p>
              <div className="mb-4"><p className="text-sm font-semibold mb-2">Technical achievements:</p><ul className="space-y-1">{achievements.map((item) => <li key={item} className="flex items-start text-sm"><span className="w-1 h-1 rounded-full bg-blue-700 mt-1.5 mr-2 shrink-0" /><span className="text-muted">{item}</span></li>)}</ul></div>
              <div className="flex flex-wrap gap-2 mt-auto">{tags.map((tag) => <span key={tag} className="rounded-md bg-secondary text-white px-2.5 py-0.5 font-semibold text-xs">{tag}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA title="Start your next project with ARKMONT" copy="Let's discuss how our proven expertise can deliver results for your commissioning and maintenance needs." buttonLabel="Contact us" />
    </>
  );
}
