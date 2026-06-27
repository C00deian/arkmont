import {
  Flame,
  Gauge,
  Settings,
  Shield,
  Wrench,
  Zap,
} from "lucide-react";

export const logo =
  encodeURI("/ChatGPT Image Jun 27, 2026, 05_48_12 PM.png");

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
  ["Oil & gas", images.oil, "Comprehensive commissioning and maintenance solutions for upstream, midstream, and downstream operations. Our expertise spans offshore platforms, onshore facilities, pipelines, refineries, and petrochemical complexes.", ["Offshore platform commissioning and startup", "Pipeline testing, cleaning, and integrity verification", "Refinery turnaround planning and execution", "Process equipment alignment and optimization", "Safety system commissioning and validation"]],
  ["Petrochemical", images.factory, "Specialized services for complex petrochemical processing facilities and chemical plants. We understand the critical nature of these operations and deliver solutions that ensure safe, reliable startup and ongoing performance.", ["Process unit commissioning and performance testing", "Rotating equipment installation and alignment", "Control system integration and loop checking", "Emergency shutdown system validation", "Plant optimization and efficiency improvements"]],
  ["Power plants", images.power, "Expert commissioning and maintenance for thermal, combined cycle, and renewable power generation facilities. Our team ensures reliable power generation through systematic testing and optimization of all critical systems.", ["Gas and steam turbine commissioning", "Generator testing, alignment, and synchronization", "Boiler and HRSG commissioning", "Control and protection system validation", "Performance testing and optimization"]],
  ["Manufacturing", images.manufacturing, "Industrial equipment services supporting continuous production and operational excellence across diverse manufacturing sectors. We help maintain uptime and optimize production efficiency.", ["Production line commissioning and startup", "Equipment reliability and maintenance programs", "Process optimization and efficiency improvements", "Utility system testing and commissioning", "Shutdown coordination and execution"]],
  ["Industrial facilities", images.factory, "Comprehensive mechanical and electrical services for diverse industrial operations including mining, metals processing, cement production, and general industrial facilities.", ["HVAC system commissioning and balancing", "Utility system testing and optimization", "Facility maintenance programs", "Fire protection system commissioning", "Electrical distribution testing"]],
];

export const projects = [
  ["Offshore platform commissioning", "Oil & Gas", "Complete mechanical and electrical commissioning of a new offshore production platform in the Gulf of Mexico, including all rotating equipment, process systems, and safety systems.", ["Commissioned 12 major rotating equipment packages", "Completed ahead of schedule with zero safety incidents", "Achieved first oil production on target date"], ["Offshore", "Rotating Equipment", "Safety Systems"], "Commissioning"],
  ["Refinery turnaround execution", "Oil & Gas", "Coordinated and executed a major refinery turnaround involving 2,400 work packages across multiple process units with critical path management.", ["Completed 47-day turnaround on schedule", "Managed 800+ personnel at peak activity", "Zero lost time incidents across 156,000 work hours"], ["Turnaround", "Project Management", "HSE"], "Maintenance"],
  ["Petrochemical plant startup", "Petrochemical", "Pre-commissioning, commissioning, and startup support for a new ethylene production facility with capacity of 1.2 million tons per year.", ["Successfully commissioned 18 major process units", "Achieved design capacity within 3 months of startup", "Delivered comprehensive operator training program"], ["Process Systems", "Startup", "Training"], "Commissioning"],
  ["Combined cycle power plant", "Power Generation", "Complete commissioning of a 800 MW combined cycle gas turbine power plant including gas turbines, steam turbine, HRSGs, and balance of plant systems.", ["Commissioned 2 gas turbines and 1 steam turbine", "Achieved guaranteed performance parameters", "Synchronized to grid on schedule"], ["Power Generation", "Turbines", "Performance Testing"], "Commissioning"],
  ["Manufacturing facility expansion", "Manufacturing", "Commissioning of new production lines and utility systems for a major automotive manufacturing facility expansion project.", ["Commissioned 4 production lines simultaneously", "Integrated with existing facility operations", "Minimal disruption to ongoing production"], ["Production Lines", "Utilities", "Integration"], "Commissioning"],
  ["Fire & gas system upgrade", "Oil & Gas", "Complete replacement and commissioning of fire and gas detection systems across an operating refinery with functional safety validation.", ["Upgraded 400+ detection points", "Achieved SIL 2 certification", "Zero production interruptions during installation"], ["Fire & Gas", "Safety Systems", "SIL"], "Safety systems"],
  ["Compressor station commissioning", "Oil & Gas", "Mechanical commissioning and startup of a natural gas pipeline compressor station with 4 centrifugal compressor trains.", ["Precision alignment of all compressor trains", "Performance testing exceeding design parameters", "Completed 2 weeks ahead of schedule"], ["Compressors", "Alignment", "Pipeline"], "Commissioning"],
  ["Industrial HVAC commissioning", "Industrial Facilities", "Testing, balancing, and commissioning of HVAC systems for a large industrial complex including cleanrooms and process areas.", ["Balanced 120+ air handling units", "Achieved cleanroom classification requirements", "Energy efficiency 12% better than design"], ["HVAC", "Cleanroom", "Energy Efficiency"], "Maintenance"],
  ["Electrical substation commissioning", "Power Generation", "Complete electrical testing and commissioning of a 230kV substation including transformers, switchgear, and protection systems.", ["Tested all protection relays and schemes", "Commissioned 3 power transformers", "Energized on schedule with zero defects"], ["Electrical", "Substation", "Protection Systems"], "Commissioning"],
];
