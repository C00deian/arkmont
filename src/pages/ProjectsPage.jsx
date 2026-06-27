import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import { images, projectNames } from "../data/siteData";

const projectImages = [images.oil, images.factory, images.power, images.manufacturing];

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Project Portfolio" sub="Delivering excellence worldwide" />
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectNames.map((project, index) => (
            <Reveal className="rounded-2xl overflow-hidden bg-white shadow-soft" key={project} delay={(index % 3) * 0.05}>
              <img src={projectImages[index % projectImages.length]} className="w-full aspect-[4/3] object-cover" alt={project} />
              <div className="p-6"><h2 className="text-xl font-semibold mb-3">{project}</h2><p className="prose-copy">End-to-end technical execution delivered safely, efficiently, and to exacting standards.</p></div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA title="Start your next project with ARKMONT" />
    </>
  );
}
