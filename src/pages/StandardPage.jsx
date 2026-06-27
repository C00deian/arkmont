import { CheckCircle2 } from "lucide-react";
import CTA from "../components/ui/CTA";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";

export default function StandardPage({ data }) {
  const [title, sub, ...sections] = data;

  return (
    <>
      <PageHero title={title} sub={sub} />
      <section className="section-padding">
        <div className="container-custom max-w-5xl! space-y-8">
          {sections.map(([heading, copy]) => (
            <Reveal key={heading} className="border border-slate-200 rounded-2xl p-7 shadow-soft">
              <h2 className="text-2xl font-bold mb-4">{heading}</h2>
              {copy.includes("|") ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  {copy.split("|").map((item) => <div key={item} className="flex gap-3 items-center text-slate-600"><CheckCircle2 className="w-5 text-blue-700" />{item}</div>)}
                </div>
              ) : <p className="prose-copy text-lg">{copy}</p>}
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
