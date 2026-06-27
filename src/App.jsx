import { useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, CheckCircle2, FileText, Flame, Gauge, Mail, MapPin,
  Menu, Settings, Shield, Wrench, X, Zap
} from "lucide-react";

const logo = "https://horizons-cdn.hostinger.com/ad2ad4e1-46db-4e13-86ec-1bbc6bf10786/ff5b78efce48a4f05d98f8c4eee13831.png";
const images = {
  factory: "https://images.unsplash.com/photo-1685302910286-59273f5aef4b",
  oil: "https://images.unsplash.com/photo-1529453248660-d148787b36ca",
  power: "https://images.unsplash.com/photo-1634052262274-e0f4ac08bc06",
  manufacturing: "https://images.unsplash.com/photo-1583737177718-b95af4095782",
};
const nav = [["Home","/"],["About","/about"],["Services","/services"],["Industries","/industries"],["Projects","/projects"],["HSE & Quality","/hse-quality"],["Contact","/contact"]];

function Reveal({ children, className="", delay=0 }) {
  return <motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.5,delay}}>{children}</motion.div>;
}

function Header() {
  const [open,setOpen]=useState(false);
  return <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
    <nav className="container-custom">
      <div className="flex h-16 items-center justify-between">
        <Link to="/"><img src={logo} alt="ARKMONT - Industrial Engineering and Technical Services" className="h-10 sm:h-12 w-auto mix-blend-multiply contrast-125"/></Link>
        <div className="hidden lg:flex items-center gap-1">{nav.map(([label,to])=><NavLink key={to} to={to} className={({isActive})=>`px-3 py-2 text-sm font-medium rounded-md transition ${isActive?"text-blue-700 bg-blue-50":"text-slate-700 hover:bg-slate-100"}`}>{label}</NavLink>)}</div>
        <div className="hidden lg:block"><Link className="btn btn-primary h-9! px-4!" to="/contact">Get started</Link></div>
        <button className="lg:hidden p-2" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      </div>
      {open&&<div className="lg:hidden border-t py-3">{nav.map(([label,to])=><NavLink onClick={()=>setOpen(false)} key={to} to={to} className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">{label}</NavLink>)}</div>}
    </nav>
  </header>;
}

function Footer() {
  return <footer className="bg-secondary text-white">
    <div className="container-custom py-12 lg:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <img src={logo} className="h-11 w-auto mb-4" alt="ARKMONT"/>
          <p className="text-slate-300 leading-relaxed max-w-md mb-8">Leading provider of industrial commissioning, testing, and maintenance services. We deliver excellence across oil & gas, petrochemical, power generation, and manufacturing sectors.</p>
          <div className="bg-white/5 p-6 rounded-xl border border-white/10">
            <span className="text-lg font-semibold mb-4 flex items-center gap-2"><FileText className="w-5 text-blue-500"/>Corporate details</span>
            <div className="space-y-3 text-sm"><div><span className="text-slate-400 block">Full Legal Name</span><b>Arkmont Technology Private Limited</b></div><div><span className="text-slate-400 block">CIN: SRNAC3404031</span><b>-</b></div>
              <div className="flex gap-3"><MapPin className="w-4 shrink-0 text-blue-500"/><span className="text-slate-300">Lonapur Gomati Nagar Extension, Lucknow<br/>Pin Code - 226010<br/>Uttar Pradesh, India</span></div>
              <div className="flex gap-3"><Mail className="w-4 text-blue-500"/><a href="mailto:admin@arkmont.in" className="text-slate-300">admin@arkmont.in</a></div>
            </div>
          </div>
        </div>
        <div className="lg:pl-8"><h3 className="text-lg font-semibold mb-4">Quick links</h3>{nav.slice(2).map(([n,p])=><Link className="block text-slate-300 mb-2 hover:text-white" key={p} to={p}>{n}</Link>)}</div>
        <div><h3 className="text-lg font-semibold mb-4">Office locations</h3><div className="space-y-6 text-slate-300"><div><b className="text-white">Gomati Nagar Lucknow</b><p className="text-sm">Main Office</p></div><div><b className="text-white">xxxxx</b><p className="text-sm">xxxx</p></div><div><b className="text-white">xxx</b><p className="text-sm">xxxx</p></div></div></div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-sm text-slate-400"><p>© 2026 Arkmont Technology Private Limited. All Rights Reserved.</p><div className="flex gap-6"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div></div>
    </div>
  </footer>;
}

const services = [
  [Settings,"Testing & commissioning","Comprehensive testing and commissioning services ensuring your systems meet performance specifications and safety standards."],
  [Wrench,"Startup & installation","Expert installation and startup services for rotating and static equipment across industrial facilities."],
  [Gauge,"Alignment & maintenance","Precision alignment services and preventive maintenance programs to maximize equipment reliability and lifespan."],
  [Shield,"Shutdown support","Planned shutdown coordination and execution to minimize downtime and ensure safe, efficient turnarounds."],
  [Zap,"Electrical services","Complete electrical testing, commissioning, and maintenance for power distribution and control systems."],
  [Flame,"Fire & gas systems","Installation, testing, and commissioning of fire detection, suppression, and gas monitoring systems."],
];
const industries = [
  ["Oil & gas",images.oil,"Comprehensive commissioning and maintenance solutions for upstream, midstream, and downstream operations.",["Offshore platform commissioning","Pipeline testing and integrity","Refinery turnaround support"]],
  ["Petrochemical",images.factory,"Specialized services for complex petrochemical processing facilities and chemical plants.",["Process equipment commissioning","Safety system validation","Plant optimization services"]],
  ["Power plants",images.power,"Expert commissioning and maintenance for thermal, combined cycle, and renewable power generation facilities.",["Turbine commissioning","Generator testing and alignment","Control system integration"]],
  ["Manufacturing",images.manufacturing,"Industrial equipment services supporting continuous production and operational excellence.",["Production line commissioning","Equipment reliability programs","Process optimization"]],
  ["Industrial facilities",images.factory,"Comprehensive mechanical and electrical services for diverse industrial operations.",["HVAC system commissioning","Utility system testing","Facility maintenance programs"]],
];

function Home() {
  return <>
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden text-white">
      <img src={images.factory} className="absolute inset-0 h-full w-full object-cover" alt="Industrial machinery and equipment"/>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"/>
      <div className="container-custom relative text-center"><motion.div className="max-w-4xl mx-auto" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
        <img src={logo} className="h-40 sm:h-48 lg:h-56 w-auto mx-auto mb-12 sm:mb-16 lg:mb-20 invert drop-shadow-xl" alt="ARKMONT"/>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">Industrial commissioning and maintenance excellence</h1>
        <p className="text-xl md:text-2xl mb-8 leading-relaxed text-white/90">Delivering precision testing, commissioning, and maintenance services across critical industrial sectors worldwide.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center"><Link className="btn btn-primary" to="/contact">Request consultation</Link><Link className="btn border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20" to="/services">Explore services</Link></div>
      </motion.div></div>
    </section>
    <section className="section-padding"><div className="container-custom"><SectionTitle title="Core service capabilities" copy="Comprehensive solutions for industrial commissioning, testing, and maintenance across all major equipment types and systems."/>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">{services.map(([Icon,title,copy],i)=><Reveal delay={i*.05} key={title} className="group bg-white rounded-2xl p-6 shadow-soft hover:-translate-y-1 transition-transform flex flex-col"><div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:bg-blue-700 group-hover:text-white transition"><Icon/></div><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="prose-copy mb-6 grow">{copy}</p><Link to="/services" className="text-sm font-medium text-blue-700 inline-flex items-center gap-2">Learn more <ArrowRight className="w-4"/></Link></Reveal>)}</div>
      <Reveal className="text-center mt-12"><Link className="btn btn-outline" to="/services">View all services</Link></Reveal>
    </div></section>
    <IndustryList/>
    <CTA/>
  </>;
}

function SectionTitle({title,copy}) { return <Reveal className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>{copy&&<p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">{copy}</p>}</Reveal>; }
function IndustryList({compact=false}) { return <section className="section-padding bg-muted"><div className="container-custom"><SectionTitle title="Industries we serve" copy="Trusted partner for critical industrial operations across diverse sectors worldwide."/><div className="space-y-20">{industries.map(([title,img,copy,items],i)=><Reveal key={title} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center"><div className={i%2?"md:order-2":""}><div className="rounded-2xl overflow-hidden shadow-soft aspect-[4/3]"><img src={img} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt={title}/></div></div><div className={i%2?"md:order-1":""}><h3 className="text-3xl font-bold mb-4">{title}</h3><p className="prose-copy mb-6">{copy}</p><b className="text-sm block mb-3">Key solutions:</b><ul className="space-y-2 mb-6">{items.map(x=><li className="flex gap-3 text-muted" key={x}><span className="w-1.5 h-1.5 bg-blue-700 rounded-full mt-2"/>{x}</li>)}</ul><Link className="btn btn-outline h-9! px-4!" to="/contact">Request consultation</Link></div></Reveal>)}</div></div></section>; }
function CTA({title="Ready to optimize your operations?",copy="Partner with ARKMONT for world-class commissioning and maintenance services. Our expert team is ready to support your next project."}) { return <section className="section-padding bg-primary text-white"><Reveal className="container-custom max-w-3xl! text-center"><h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2><p className="text-lg text-white/90 mb-8">{copy}</p><Link className="btn bg-white text-slate-900 hover:bg-slate-100" to="/contact">Get started</Link></Reveal></section>; }

const pageData = {
  "/about": ["About ARKMONT","Building industrial excellence through precision, safety, and technical expertise.",["Our Story","ARKMONT Technology Private Limited is a specialized industrial engineering company delivering world-class commissioning, testing, installation, and maintenance services across critical sectors worldwide."],["Our mission","To deliver reliable, safe, and technically excellent industrial solutions that help our clients achieve operational excellence."],["Our vision","To be a trusted global partner for industrial commissioning and maintenance services."],["Core values","Safety first|Quality excellence|Client partnership|Technical innovation|Expert team"],["Credentials and certifications","Our systems and specialists work to internationally recognized quality, safety, and engineering standards."]],
  "/services": ["Comprehensive service solutions","Expert technical support across every stage of your industrial project.",["Core commissioning services","Testing & commissioning|Startup & installation|Alignment & maintenance|Shutdown support"],["Equipment-specific services","Rotating equipment services|Static equipment services|Electrical services|Instrumentation services"],["Specialized systems","Fire water systems|Fire & gas systems|HVAC commissioning|Project completion management"],["Our service approach","Planning, field execution, verification, documentation, and reliable handover from one experienced team."]],
  "/hse-quality": ["HSE and quality commitment","Safety and quality are embedded in every phase of our work.",["Safety performance","We maintain a zero-incident mindset through disciplined planning, training, and continuous improvement."],["Health, safety, and environment principles","Zero incident culture|Comprehensive training|Risk management|Incident reporting"],["Quality standards and certifications","ISO 9001:2015|ISO 14001:2015|ISO 45001:2018|API Certifications|ASME Authorizations|NACE Certifications"],["Our commitment","Every ARKMONT professional is accountable for safe execution and consistent technical quality."]],
};

function StandardPage({data}) {
  const [title,sub,...sections]=data;
  return <><PageHero title={title} sub={sub}/><section className="section-padding"><div className="container-custom max-w-5xl! space-y-8">{sections.map(([h,c],i)=><Reveal key={h} className="border border-slate-200 rounded-2xl p-7 shadow-soft"><h2 className="text-2xl font-bold mb-4">{h}</h2>{c.includes("|")?<div className="grid sm:grid-cols-2 gap-3">{c.split("|").map(x=><div key={x} className="flex gap-3 items-center text-slate-600"><CheckCircle2 className="w-5 text-blue-700"/>{x}</div>)}</div>:<p className="prose-copy text-lg">{c}</p>}</Reveal>)}</div></section><CTA/></>;
}
function PageHero({title,sub}) { return <section className="relative bg-slate-950 text-white py-24 md:py-32 overflow-hidden"><img src={images.factory} className="absolute inset-0 w-full h-full object-cover opacity-25" alt=""/><motion.div className="container-custom relative text-center" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><h1 className="text-4xl md:text-5xl font-bold mb-5">{title}</h1><p className="text-xl text-white/80 max-w-2xl mx-auto">{sub}</p></motion.div></section>; }

function IndustriesPage(){return <><PageHero title="Industries we serve" sub="Specialized expertise across the world's most demanding industrial sectors."/><IndustryList/><CTA title="Ready to discuss your industry needs?"/></>}
const projects=["Offshore platform commissioning","Refinery turnaround execution","Petrochemical plant startup","Combined cycle power plant","Manufacturing facility expansion","Fire & gas system upgrade","Compressor station commissioning","Industrial HVAC commissioning","Electrical substation commissioning"];
function Projects(){return <><PageHero title="Project Portfolio" sub="Delivering excellence worldwide"/><section className="section-padding"><div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-6">{projects.map((p,i)=><Reveal className="rounded-2xl overflow-hidden bg-white shadow-soft" key={p} delay={(i%3)*.05}><img src={[images.oil,images.factory,images.power,images.manufacturing][i%4]} className="w-full aspect-[4/3] object-cover" alt={p}/><div className="p-6"><h2 className="text-xl font-semibold mb-3">{p}</h2><p className="prose-copy">End-to-end technical execution delivered safely, efficiently, and to exacting standards.</p></div></Reveal>)}</div></section><CTA title="Start your next project with ARKMONT"/></>}
function Contact(){return <><PageHero title="Get in touch" sub="Discuss your project requirements with our technical team."/><section className="section-padding"><div className="container-custom grid lg:grid-cols-2 gap-12"><Reveal><h2 className="text-3xl font-bold mb-6">Contact information</h2><div className="space-y-5 prose-copy"><p className="flex gap-3"><MapPin className="text-blue-700"/>Lonapur Gomati Nagar Extension, Lucknow, Uttar Pradesh 226010, India</p><p className="flex gap-3"><Mail className="text-blue-700"/>admin@arkmont.in</p></div><h2 className="text-2xl font-bold mt-12 mb-5">Global presence</h2><div className="grid grid-cols-3 gap-3 text-sm"><b>Gomati Nagar</b><b>Dubai, UAE</b><b>Singapore</b></div></Reveal><Reveal><h2 className="text-3xl font-bold mb-6">Send us a message</h2><form className="space-y-4" onSubmit={e=>e.preventDefault()}>{["Full name","Email address","Phone number","Company"].map(x=><input key={x} placeholder={x} className="w-full border border-slate-300 rounded-md px-4 h-11 outline-blue-600"/>)}<textarea placeholder="How can we help?" rows="6" className="w-full border border-slate-300 rounded-md p-4 outline-blue-600"/><button className="btn btn-primary">Send message</button></form></Reveal></div></section></>}
function Legal({type}){return <section className="section-padding min-h-[60vh]"><div className="container-custom max-w-3xl!"><h1 className="text-4xl font-bold mb-8">{type}</h1><p className="prose-copy">This page provides information regarding {type.toLowerCase()} for Arkmont Technology Private Limited. Contact admin@arkmont.in for additional details.</p></div></section>}

export default function App(){
  const {pathname}=useLocation();
  return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<StandardPage data={pageData["/about"]}/>}/><Route path="/services" element={<StandardPage data={pageData["/services"]}/>}/><Route path="/industries" element={<IndustriesPage/>}/><Route path="/projects" element={<Projects/>}/><Route path="/hse-quality" element={<StandardPage data={pageData["/hse-quality"]}/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Legal type="Privacy Policy"/>}/><Route path="/terms" element={<Legal type="Terms of Service"/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>;
}
