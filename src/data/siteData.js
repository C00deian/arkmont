import {
  Flame,
  Gauge,
  Settings,
  Shield,
  Wrench,
  Zap,
} from "lucide-react";

export const logo =
  "https://horizons-cdn.hostinger.com/ad2ad4e1-46db-4e13-86ec-1bbc6bf10786/ff5b78efce48a4f05d98f8c4eee13831.png";

export const images = {
  factory: "https://images.unsplash.com/photo-1685302910286-59273f5aef4b",
  oil: "https://images.unsplash.com/photo-1529453248660-d148787b36ca",
  power: "https://images.unsplash.com/photo-1634052262274-e0f4ac08bc06",
  manufacturing: "https://images.unsplash.com/photo-1583737177718-b95af4095782",
};

export const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Projects", "/projects"],
  ["HSE & Quality", "/hse-quality"],
  ["Contact", "/contact"],
];

export const services = [
  [Settings, "Testing & commissioning", "Comprehensive testing and commissioning services ensuring your systems meet performance specifications and safety standards."],
  [Wrench, "Startup & installation", "Expert installation and startup services for rotating and static equipment across industrial facilities."],
  [Gauge, "Alignment & maintenance", "Precision alignment services and preventive maintenance programs to maximize equipment reliability and lifespan."],
  [Shield, "Shutdown support", "Planned shutdown coordination and execution to minimize downtime and ensure safe, efficient turnarounds."],
  [Zap, "Electrical services", "Complete electrical testing, commissioning, and maintenance for power distribution and control systems."],
  [Flame, "Fire & gas systems", "Installation, testing, and commissioning of fire detection, suppression, and gas monitoring systems."],
];

export const industries = [
  ["Oil & gas", images.oil, "Comprehensive commissioning and maintenance solutions for upstream, midstream, and downstream operations.", ["Offshore platform commissioning", "Pipeline testing and integrity", "Refinery turnaround support"]],
  ["Petrochemical", images.factory, "Specialized services for complex petrochemical processing facilities and chemical plants.", ["Process equipment commissioning", "Safety system validation", "Plant optimization services"]],
  ["Power plants", images.power, "Expert commissioning and maintenance for thermal, combined cycle, and renewable power generation facilities.", ["Turbine commissioning", "Generator testing and alignment", "Control system integration"]],
  ["Manufacturing", images.manufacturing, "Industrial equipment services supporting continuous production and operational excellence.", ["Production line commissioning", "Equipment reliability programs", "Process optimization"]],
  ["Industrial facilities", images.factory, "Comprehensive mechanical and electrical services for diverse industrial operations.", ["HVAC system commissioning", "Utility system testing", "Facility maintenance programs"]],
];

export const projectNames = [
  "Offshore platform commissioning",
  "Refinery turnaround execution",
  "Petrochemical plant startup",
  "Combined cycle power plant",
  "Manufacturing facility expansion",
  "Fire & gas system upgrade",
  "Compressor station commissioning",
  "Industrial HVAC commissioning",
  "Electrical substation commissioning",
];

export const standardPages = {
  about: ["About ARKMONT", "Building industrial excellence through precision, safety, and technical expertise.", ["Our Story", "ARKMONT Technology Private Limited is a specialized industrial engineering company delivering world-class commissioning, testing, installation, and maintenance services across critical sectors worldwide."], ["Our mission", "To deliver reliable, safe, and technically excellent industrial solutions that help our clients achieve operational excellence."], ["Our vision", "To be a trusted global partner for industrial commissioning and maintenance services."], ["Core values", "Safety first|Quality excellence|Client partnership|Technical innovation|Expert team"], ["Credentials and certifications", "Our systems and specialists work to internationally recognized quality, safety, and engineering standards."]],
  services: ["Comprehensive service solutions", "Expert technical support across every stage of your industrial project.", ["Core commissioning services", "Testing & commissioning|Startup & installation|Alignment & maintenance|Shutdown support"], ["Equipment-specific services", "Rotating equipment services|Static equipment services|Electrical services|Instrumentation services"], ["Specialized systems", "Fire water systems|Fire & gas systems|HVAC commissioning|Project completion management"], ["Our service approach", "Planning, field execution, verification, documentation, and reliable handover from one experienced team."]],
  hseQuality: ["HSE and quality commitment", "Safety and quality are embedded in every phase of our work.", ["Safety performance", "We maintain a zero-incident mindset through disciplined planning, training, and continuous improvement."], ["Health, safety, and environment principles", "Zero incident culture|Comprehensive training|Risk management|Incident reporting"], ["Quality standards and certifications", "ISO 9001:2015|ISO 14001:2015|ISO 45001:2018|API Certifications|ASME Authorizations|NACE Certifications"], ["Our commitment", "Every ARKMONT professional is accountable for safe execution and consistent technical quality."]],
};
