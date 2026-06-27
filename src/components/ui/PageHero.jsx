import { motion } from "framer-motion";

export default function PageHero({ title, sub }) {
  return (
    <section className="section-padding bg-muted">
      <motion.div className="container-custom max-w-3xl! text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-[-0.02em]">{title}</h1>
        <p className="text-xl text-muted leading-relaxed">{sub}</p>
      </motion.div>
    </section>
  );
}
