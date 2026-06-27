import { Link } from "react-router-dom";
import { industries } from "../data/siteData";
import Reveal from "../components/ui/Reveal";
import SectionTitle from "../components/ui/SectionTitle";

export default function IndustryList() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        <SectionTitle title="Industries we serve" copy="Trusted partner for critical industrial operations across diverse sectors worldwide." />
        <div className="space-y-20">
          {industries.map(([title, image, copy, items], index) => (
            <Reveal key={title} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className={index % 2 ? "md:order-2" : ""}>
                <div className="rounded-2xl overflow-hidden shadow-soft aspect-[4/3]">
                  <img src={image} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt={title} />
                </div>
              </div>
              <div className={index % 2 ? "md:order-1" : ""}>
                <h3 className="text-3xl font-bold mb-4">{title}</h3>
                <p className="prose-copy mb-6">{copy}</p>
                <b className="text-sm block mb-3">Key solutions:</b>
                <ul className="space-y-2 mb-6">
                  {items.map((item) => <li className="flex gap-3 text-muted" key={item}><span className="w-1.5 h-1.5 bg-blue-700 rounded-full mt-2" />{item}</li>)}
                </ul>
                <Link className="btn btn-outline h-9! px-4!" to="/contact">Request consultation</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
