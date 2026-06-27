import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CTA from "../components/ui/CTA";
import Reveal from "../components/ui/Reveal";
import SectionTitle from "../components/ui/SectionTitle";
import { images, logo, services } from "../data/siteData";
import IndustryList from "../sections/IndustryList";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden py-20 sm:py-24 text-white">
        <img src={images.factory} className="absolute inset-0 h-full w-full object-cover" alt="Industrial machinery and equipment" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        <div className="container-custom relative text-center">
          <motion.div className="max-w-4xl mx-auto flex flex-col items-center gap-6 sm:gap-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <img src={logo} className="h-40 sm:h-48 lg:h-56 w-auto mx-auto invert drop-shadow-xl" alt="ARKMONT" />
            <div className="space-y-5 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.02em]">Industrial commissioning and maintenance excellence</h1>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/90 max-w-3xl mx-auto">Delivering precision testing, commissioning, and maintenance services across critical industrial sectors worldwide.</p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
              <Link className="btn btn-primary text-base" to="/contact">Request consultation</Link>
              <Link className="btn text-base border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20" to="/services">Explore services</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="Core service capabilities" copy="Comprehensive solutions for industrial commissioning, testing, and maintenance across all major equipment types and systems." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map(([Icon, title, copy], index) => (
              <Reveal delay={index * 0.05} key={title} className="group bg-white rounded-2xl p-6 shadow-soft hover:-translate-y-1 transition-transform flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:bg-blue-700 group-hover:text-white transition"><Icon /></div>
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="prose-copy mb-6 grow">{copy}</p>
                <Link to="/services" className="text-sm font-medium text-blue-700 inline-flex items-center gap-2">Learn more <ArrowRight className="w-4" /></Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12"><Link className="btn btn-outline" to="/services">View all services</Link></Reveal>
        </div>
      </section>
      <IndustryList />
      <CTA />
    </>
  );
}
