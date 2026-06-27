import Reveal from "./Reveal";

export default function SectionTitle({ title, copy }) {
  return (
    <Reveal className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {copy && <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">{copy}</p>}
    </Reveal>
  );
}
