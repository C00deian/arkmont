import { motion } from "framer-motion";
import { images } from "../../data/siteData";

export default function PageHero({ title, sub }) {
  return (
    <section className="relative bg-slate-950 text-white py-24 md:py-32 overflow-hidden">
      <img src={images.factory} className="absolute inset-0 w-full h-full object-cover opacity-25" alt="" />
      <motion.div className="container-custom relative text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl md:text-5xl font-bold mb-5">{title}</h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">{sub}</p>
      </motion.div>
    </section>
  );
}
