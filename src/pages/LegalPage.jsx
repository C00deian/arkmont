export default function LegalPage({ type }) {
  return (
    <section className="section-padding min-h-[60vh]">
      <div className="container-custom max-w-3xl!">
        <h1 className="text-4xl font-bold mb-8">{type}</h1>
        <p className="prose-copy">This page provides information regarding {type.toLowerCase()} for Arkmont Technology Private Limited. Contact admin@arkmont.in for additional details.</p>
      </div>
    </section>
  );
}
