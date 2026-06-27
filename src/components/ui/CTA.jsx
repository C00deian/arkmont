import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CTA({
  title = "Ready to optimize your operations?",
  copy = "Partner with ARKMONT for world-class commissioning and maintenance services. Our expert team is ready to support your next project.",
}) {
  return (
    <section className="section-padding bg-primary text-white">
      <Reveal className="container-custom max-w-3xl! text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg text-white/90 mb-8">{copy}</p>
        <Link className="btn bg-white text-slate-900 hover:bg-slate-100" to="/contact">Get started</Link>
      </Reveal>
    </section>
  );
}
