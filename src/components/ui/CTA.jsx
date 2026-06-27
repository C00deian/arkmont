import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CTA({
  title = "Ready to optimize your operations?",
  copy = "Partner with ARKMONT for world-class commissioning and maintenance services. Our expert team is ready to support your next project.",
  buttonLabel = "Get started",
}) {
  return (
    <section className="section-padding bg-primary text-white">
      <Reveal className="container-custom max-w-3xl! text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg text-white/90 mb-8">{copy}</p>
        <Link className="btn bg-secondary text-white hover:opacity-90" to="/contact">{buttonLabel}</Link>
      </Reveal>
    </section>
  );
}
