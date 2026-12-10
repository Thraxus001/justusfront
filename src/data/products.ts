import axialFanImg from "../assets/axial-fan.jpg";
import controlPanel150Img from "../assets/control-panel-150kld.jpg";
import dosingPumpsImg from "../assets/dosing-pumps.jpg";
import filterVesselsImg from "../assets/filter-vessels.jpg";
import logoImg from "../assets/logo.jpg";
import panelSchneiderImg from "../assets/panel-schneider.jpg";
import panelSiemensImg from "../assets/panel-siemens.jpg";
import roCratedImg from "../assets/ro-crated.jpg";
import roDiagramImg from "../assets/ro-diagram.jpg";
import roPlantRoomImg from "../assets/ro-plant-room.jpg";
import roSkidImg from "../assets/ro-skid.jpg";
import stpUnitImg from "../assets/stp-unit.jpg";
import type { IconName } from "../components/icons";

export { logoImg, roDiagramImg, roPlantRoomImg };

export type ProductCategoryId = "water" | "automation" | "dosing";

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductMetric {
  label: string;
  value: string;
}

export interface ProductSpec {
  parameter: string;
  detail: string;
}

export interface ProductStage {
  step: string;
  title: string;
  description: string;
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  category: ProductCategoryId;
  categoryLabel: string;
  serviceOption: string;
  summary: string;
  description: string;
  leadMetric: string;
  images: ProductGalleryImage[];
  highlights: ProductMetric[];
  specs: ProductSpec[];
  features: string[];
  applications: string[];
  stagesTitle: string;
  stages: ProductStage[];
  relatedSlugs: string[];
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  icon: IconName;
  summary: string;
  items: string[];
  linkedProductSlug?: string;
  linkedLabel?: string;
  serviceOption: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: "water", label: "Water & Effluent" },
  { id: "automation", label: "Automation & HVAC" },
  { id: "dosing", label: "Dosing & Chemicals" },
];

export const SERVICE_OPTIONS: string[] = [
  "Water systems (RO, STP, ETP, pumping)",
  "Automation and controls",
  "Power and electrical",
  "Solar energy",
  "HVAC systems",
  "Water treatment chemicals",
  "Something else",
];

export const PRODUCTS: Product[] = [
  {
    slug: "industrial-ro-plant",
    code: "MET-RO-IND",
    name: "Industrial Reverse Osmosis (RO) Plants",
    shortName: "Industrial RO Plants",
    category: "water",
    categoryLabel: "Water & Effluent",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
    summary:
      "Skid-mounted and plant-room brackish water RO systems engineered with multimedia pre-treatment, high-pressure multistage pumps, and full instrumentation.",
    description:
      "Designed for reliable continuous desalination and TDS reduction across industrial facilities, bottling lines, hospitals, and estates. Each plant integrates raw water buffering, antiscalant dosing, dual FRP pre-filtration vessels, 5-micron cartridge protection, vertical multistage high-pressure pumping, and a clean stainless control face with rotameters and TDS monitoring.",
    leadMetric: "500 L/hr to 25+ m³/hr",
    images: [
      {
        src: roCratedImg,
        alt: "Industrial reverse osmosis skid with twin FRP vessels, flow rotameters, pressure gauges, and stainless multistage pump",
        caption: "Factory-assembled industrial RO skid with panel gauges, dual rotameters, and twin FRP vessels.",
      },
      {
        src: roPlantRoomImg,
        alt: "Installed RO plant room featuring twin ion-exchange and media filter vessels, chemical dosing drums, and wall control cabinet",
        caption: "Commissioned plant room installation with pre-treatment vessels, dosing drums, and membrane rack.",
      },
      {
        src: roDiagramImg,
        alt: "3D schematic and P&ID drawing of a 10 m³/hr reverse osmosis plant from raw water tank to product tank",
        caption: "Reference 10 m³/hr P&ID and 3D arrangement: raw feed, multimedia/cartridge filtration, HP pump, and RO array.",
      },
    ],
    highlights: [
      { label: "Reference Design", value: "10 m³/hr" },
      { label: "Feed TDS Limit", value: "< 2,000 ppm" },
      { label: "Permeate TDS", value: "< 50 ppm" },
      { label: "Recovery Rate", value: "70 - 75%" },
    ],
    specs: [
      { parameter: "Reference Capacity", detail: "10 m³/hr standard blueprint (custom skid builds from 500 L/hr upwards)" },
      { parameter: "Feed Water TDS", detail: "< 2,000 ppm standard brackish profile (high-TDS variants available)" },
      { parameter: "Permeate Quality", detail: "< 50 ppm TDS depending on raw water feed analysis" },
      { parameter: "System Recovery", detail: "70 - 75% optimized permeate recovery" },
      { parameter: "Operating Pressure", detail: "12 - 16 kg/cm² via vertical multistage centrifugal pump" },
      { parameter: "Operating Temperature", detail: "15 - 35 °C ambient and feed range" },
      { parameter: "Piping Metallurgy", detail: "SS 304 high-pressure lines and SCH 40 uPVC low-pressure headers" },
      { parameter: "Pre-Treatment Stage", detail: "Multimedia sand/carbon FRP vessels, 5-micron cartridge filter, antiscalant dosing" },
      { parameter: "Instrumentation", detail: "Liquid-filled pressure gauges, permeate/reject rotameters, level switches, digital TDS meter" },
    ],
    features: [
      "Pre-plumbed and pressure-tested on rigid coated steel skids for rapid site commissioning.",
      "Integrated low-pressure and high-pressure switches protecting the multistage pump against dry run.",
      "Dedicated permeate and concentrate rotameter flow tubes for instant operator verification.",
      "Automated tank level interlocks (LSL/LSH) on both raw water and product storage tanks.",
      "Optional CIP (Clean-In-Place) flushing port and PLC/HMI remote telemetry upgrades.",
    ],
    applications: [
      "Beverage production, water bottling, and food processing facilities",
      "Borehole desalination for commercial estates, apartments, and resorts",
      "Boiler feed, process water, and pharmaceutical or laboratory pre-treatment",
      "Hospitals, universities, and institutional campuses across Kenya",
    ],
    stagesTitle: "Process Architecture (P&ID Sequence)",
    stages: [
      {
        step: "01",
        title: "Raw Water Feed & Antiscalant Dosing",
        description:
          "Raw water stored in the level-monitored feed tank is pumped forward while an antiscalant metering pump prevents mineral scaling on downstream membranes.",
      },
      {
        step: "02",
        title: "Multimedia & Cartridge Pre-Filtration",
        description:
          "Twin FRP pressure vessels and a 5-micron cartridge filter strip suspended solids, iron, chlorine, and turbidity before high-pressure pumping.",
      },
      {
        step: "03",
        title: "High-Pressure Pumping & RO Array",
        description:
          "A vertical multistage stainless pump drives water at 12 - 16 kg/cm² into spiral-wound RO pressure vessels, separating pure permeate from concentrate reject.",
      },
      {
        step: "04",
        title: "Permeate Metering & Product Storage",
        description:
          "Conductivity sensors and flow indicators verify permeate TDS below 50 ppm before filling the treated water tank for distribution.",
      },
    ],
    relatedSlugs: ["compact-ro-skid", "multimedia-filter-vessels", "chemical-dosing-systems"],
  },
  {
    slug: "compact-ro-skid",
    code: "MET-RO-SKD",
    name: "Compact Mobile Reverse Osmosis (RO) Skids",
    shortName: "Compact RO Skids",
    category: "water",
    categoryLabel: "Water & Effluent",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
    summary:
      "Wheeled, small-footprint purification skids combining automated FRP media filtration, cartridge polishing, stainless membrane housing, and clean booster pumping.",
    description:
      "Built for facilities where plant-room floor space is tight or rapid deployment is essential. Mounted on a powder-coated steel frame with lockable industrial casters, this unit integrates a blue FRP pre-treatment column with an automatic multiport control valve, cartridge polishing stage, booster pump, and stainless steel membrane vessel.",
    leadMetric: "Compact mobile frame",
    images: [
      {
        src: roSkidImg,
        alt: "Compact RO unit on a white powder-coated wheeled frame with blue FRP vessel, multiport head, booster pump, and stainless steel tank",
        caption: "Mobile powder-coated RO frame with automated FRP valve head, cartridge filter, and stainless holding tank.",
      },
      {
        src: roPlantRoomImg,
        alt: "Installed water treatment plant room configuration with pre-treatment tanks and dosing systems",
        caption: "Comparable plant-room setup with dual pre-treatment vessels and chemical dosing integration.",
      },
    ],
    highlights: [
      { label: "Frame Style", value: "Wheeled Skid" },
      { label: "Valve Control", value: "Auto Multiport" },
      { label: "Membrane Vessel", value: "SS Housing" },
      { label: "Footprint", value: "Plant-Room Compact" },
    ],
    specs: [
      { parameter: "Chassis Construction", detail: "Welded powder-coated steel frame fitted with four swivel lockable casters" },
      { parameter: "Media Pre-Filter", detail: "FRP composite vessel with programmable automatic backwash control head" },
      { parameter: "Polishing Stage", detail: "10-inch / 20-inch jumbo blue cartridge housing prior to membrane feed" },
      { parameter: "Membrane Pressure Vessel", detail: "Polished stainless steel housing for high hygiene and durability" },
      { parameter: "Pump Assembly", detail: "Quiet close-coupled electric feed/booster pump with brass isolation valving" },
      { parameter: "Plumbing & Connections", detail: "SCH 40 uPVC piping with union joints for straightforward servicing" },
      { parameter: "Storage Pairing", detail: "Compatible with stainless steel or food-grade HDPE treated water tanks" },
    ],
    features: [
      "Moves cleanly through standard doorways and installs with minimal civil works.",
      "Automatic multiport backwash cycle reduces daily operator intervention.",
      "Accessible cartridge housing and union fittings keep filter swaps under 15 minutes.",
      "Can be paired with stainless storage tanks and UV sterilizers for drinking water lines.",
    ],
    applications: [
      "Boutique hotels, lodges, restaurants, and commercial kitchens",
      "Clinics, dental facilities, pharmacies, and laboratories",
      "Schools, office blocks, and residential apartment water rooms",
      "Commercial water dispensing kiosks and small bottling operations",
    ],
    stagesTitle: "Deployment & Service Sequence",
    stages: [
      {
        step: "01",
        title: "Automated Backwash Pre-Treatment",
        description:
          "Raw water enters the blue FRP media vessel controlled by a timed automatic valve that flushes trapped sediment without manual valving.",
      },
      {
        step: "02",
        title: "Cartridge Polishing & Boost",
        description:
          "The inline cartridge filter captures fine particles while the base-mounted pump builds stable operating pressure into the membrane housing.",
      },
      {
        step: "03",
        title: "Stainless Storage & Distribution",
        description:
          "Treated water discharges into a hygienic stainless steel or HDPE tank ready for building distribution or point-of-use dispensing.",
      },
    ],
    relatedSlugs: ["industrial-ro-plant", "multimedia-filter-vessels", "water-treatment-chemicals"],
  },
  {
    slug: "packaged-stp-plant",
    code: "MET-STP-PKG",
    name: "Packaged Sewage & Effluent Treatment Plants (STP / ETP)",
    shortName: "Packaged STP / ETP",
    category: "water",
    categoryLabel: "Water & Effluent",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
    summary:
      "Modular skid-mounted biological treatment plants with twin air blowers, pump manifold, structural steel tankage, and dedicated motor control panel.",
    description:
      "Engineered for commercial developments, estates, hospitality venues, and industrial sites requiring NEMA-compliant wastewater treatment and water reuse. Our packaged STP integrates the biological reactor enclosure, duty/standby rotary air blowers, recirculation and transfer pumps, uPVC valving, and an integrated IP-rated control panel on one transportable footprint.",
    leadMetric: "Modular skid + dual blowers",
    images: [
      {
        src: stpUnitImg,
        alt: "Packaged STP skid with dark navy coated steel tank, twin silver rotary air blowers, transfer pumps, piping, and control panel",
        caption: "Complete packaged STP module ready for site hookup with twin blowers, pumps, and control cabinet.",
      },
      {
        src: controlPanel150Img,
        alt: "150 KLD treatment plant control panel with Delta HMI, flow meter, and dedicated blower and pump switches",
        caption: "Available upgrade: 150 KLD HMI/PLC automation panel for blower rotation and flow logging.",
      },
    ],
    highlights: [
      { label: "Aeration", value: "Duty / Standby" },
      { label: "Structure", value: "Coated Steel Skid" },
      { label: "Controls", value: "Integrated MCC" },
      { label: "Effluent Output", value: "Reuse Ready" },
    ],
    specs: [
      { parameter: "Treatment Processes", detail: "MBBR / FAB / ASP biological oxidation with settling and tertiary filtration options" },
      { parameter: "Tank Enclosure", detail: "Epoxy-coated structural steel tank with reinforced stiffener ribs and roof cover" },
      { parameter: "Aeration System", detail: "Twin direct-drive industrial air blowers mounted on steel base rails" },
      { parameter: "Pumping Package", detail: "Transfer, sludge recirculation, and tertiary filter feed pumps with NRVs" },
      { parameter: "Manifold Piping", detail: "Color-coded uPVC headers with manual isolation ball valves and pressure gauges" },
      { parameter: "Control Panel", detail: "Weatherproof cabinet with R/Y/B indicators, digital meter, start/stop & trip lamps" },
      { parameter: "Tertiary Polishing", detail: "Optional multimedia filter, activated carbon, chlorine dosing, and UV disinfection" },
    ],
    features: [
      "Compact above-ground or semi-sunken modular footprint eliminates heavy concrete excavation.",
      "Dual blower arrangement supports duty/standby rotation to ensure continuous aeration.",
      "Pre-wired control cabinet reduces on-site electrical installation time.",
      "Produces clarified treated water suitable for landscaping irrigation and toilet flushing.",
    ],
    applications: [
      "Residential apartment complexes, gated estates, and mixed-use buildings",
      "Hotels, safari camps, hospitals, and educational institutions",
      "Industrial parks, food processing plants, and commercial warehouses",
      "Sites aiming for closed-loop water recycling and regulatory discharge compliance",
    ],
    stagesTitle: "Treatment Stages Inside the Skid",
    stages: [
      {
        step: "01",
        title: "Equalization & Biological Aeration",
        description:
          "Twin air blowers supply fine-bubble oxygen into the biological chamber, accelerating breakdown of organic BOD/COD loads.",
      },
      {
        step: "02",
        title: "Clarification & Sludge Recirculation",
        description:
          "Suspended bio-solids settle out cleanly while dedicated pumps return active biomass or transfer sludge for handling.",
      },
      {
        step: "03",
        title: "Tertiary Filtration & Disinfection",
        description:
          "Clarified water passes through multimedia filtration and hypochlorite/UV dosing for safe reuse or discharge.",
      },
    ],
    relatedSlugs: ["plc-control-panels", "multimedia-filter-vessels", "chemical-dosing-systems"],
  },
  {
    slug: "multimedia-filter-vessels",
    code: "MET-FLT-MMF",
    name: "Multimedia Filter Vessels & Modular Storage Tanks",
    shortName: "Multimedia Filter Vessels",
    category: "water",
    categoryLabel: "Water & Effluent",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
    summary:
      "High-capacity FRP pressure vessels with multiport valve manifolds and bolted steel holding tanks for turbidity, iron, and organic removal.",
    description:
      "Essential first-line protection for borehole water, municipal supplies, RO plants, and STP tertiary polishing. We supply and pipe heavy-duty filament-wound FRP filter vessels loaded with graded silica sand, anthracite, or activated carbon alongside modular bolted steel tanks and transfer pumps.",
    leadMetric: "Twin FRP + modular tankage",
    images: [
      {
        src: filterVesselsImg,
        alt: "Twin green FRP multimedia filter vessels with multiport valves and uPVC piping beside a blue bolted steel treatment tank",
        caption: "Twin FRP multimedia and carbon vessels piped alongside a bolted blue steel clarification tank.",
      },
      {
        src: roPlantRoomImg,
        alt: "Installed indoor FRP media vessels piped in series before an RO system",
        caption: "Indoor series installation feeding pre-filtered water to downstream chemical dosing and RO membranes.",
      },
    ],
    highlights: [
      { label: "Shell Material", value: "Wound FRP" },
      { label: "Media Options", value: "Sand / Carbon" },
      { label: "Valving", value: "Multiport Header" },
      { label: "Tank Pairing", value: "Bolted Steel" },
    ],
    specs: [
      { parameter: "Vessel Material", detail: "Corrosion-resistant filament-wound fiberglass reinforced plastic (FRP)" },
      { parameter: "Media Loadout", detail: "Graded quartz sand, anthracite, activated carbon, manganese greensand, or resin" },
      { parameter: "Valve Control", detail: "Manual or automatic diaphragm multiport valves for service, backwash, and rinse" },
      { parameter: "Piping Header", detail: "uPVC pressure manifold with air-release risers, unions, and booster pump integration" },
      { parameter: "Tank Pairing", detail: "Modular bolted coated steel storage and clarification tanks" },
      { parameter: "Operating Role", detail: "Suspended solids reduction down to 10-20 microns, odor/chlorine removal, softening" },
    ],
    features: [
      "Zero internal tank corrosion even with brackish borehole water or chlorinated feeds.",
      "Clear multiport handle operation for rapid periodic backwashing and media bed regeneration.",
      "Modular uPVC pipework allows future expansion of parallel filter trains.",
      "Seamlessly integrates with Mettito RO skids, STP tertiary stages, and elevated tanks.",
    ],
    applications: [
      "Borehole turbidity, silt, and iron/manganese pre-treatment",
      "RO membrane protection to extend cartridge and membrane life",
      "STP/ETP tertiary polishing prior to disinfection and reuse",
      "Industrial cooling tower side-stream filtration and factory process water",
    ],
    stagesTitle: "Filtration & Backwash Cycle",
    stages: [
      {
        step: "01",
        title: "Deep-Bed Multimedia Capture",
        description:
          "Layered coarse-to-fine filter media traps suspended solids throughout the bed depth without rapid surface blinding.",
      },
      {
        step: "02",
        title: "Activated Carbon Adsorption",
        description:
          "Secondary carbon vessel strips free chlorine, organic compounds, taste, and odor to safeguard downstream membranes or potable lines.",
      },
      {
        step: "03",
        title: "Reverse-Flow Backwash & Rinse",
        description:
          "Switching the multiport valve reverses water upward through the bed, flushing accumulated sediment to drain and restoring flow.",
      },
    ],
    relatedSlugs: ["industrial-ro-plant", "compact-ro-skid", "packaged-stp-plant"],
  },
  {
    slug: "chemical-dosing-systems",
    code: "MET-DOS-SKD",
    name: "Automated Chemical Dosing Pump Skids",
    shortName: "Chemical Dosing Skids",
    category: "dosing",
    categoryLabel: "Dosing & Chemicals",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
    summary:
      "Multi-pump diaphragm metering stations mounted on galvanized steel frames with uPVC isolation manifolds and level-interlocked electrical control.",
    description:
      "Accurate chemical dosing determines treatment performance and chemical cost efficiency. Mettito fabricates multi-pump dosing skids on corrosion-resistant galvanized steel frames featuring adjustable metering pumps, rigid uPVC suction/discharge manifolds with isolation ball valves, IP65 junction wiring, and fault alarm beacons.",
    leadMetric: "Multi-channel metering skids",
    images: [
      {
        src: dosingPumpsImg,
        alt: "Five chemical dosing pumps mounted on galvanized steel frames with gray uPVC pipework, blue isolation valves, and alarm beacon",
        caption: "Five-channel chemical dosing skid on galvanized floor stands with isolated uPVC headers and junction box.",
      },
      {
        src: roPlantRoomImg,
        alt: "Chemical dosing pumps mounted directly on HDPE day tanks inside an RO plant room",
        caption: "Direct tank-mounted chemical dosing pumps supplying antiscalant and disinfectant lines.",
      },
    ],
    highlights: [
      { label: "Pump Type", value: "Diaphragm" },
      { label: "Stand Material", value: "Galvanized Steel" },
      { label: "Manifold", value: "uPVC + Ball Valves" },
      { label: "Safety", value: "Beacon + Interlock" },
    ],
    specs: [
      { parameter: "Metering Technology", detail: "Electromagnetic solenoid or motor-driven diaphragm dosing pumps" },
      { parameter: "Frame Construction", detail: "Elevated hot-dip galvanized structural steel floor stands" },
      { parameter: "Hydraulic Manifold", detail: "Rigid uPVC suction and injection headers with individual isolation valves" },
      { parameter: "Dosing Adjustment", detail: "Manual stroke/frequency dial or 4-20 mA / pulse signal proportional pacing" },
      { parameter: "Electrical Package", detail: "Conduit cable management, IP65 distribution junction box, and alarm strobe" },
      { parameter: "Compatible Chemicals", detail: "Antiscalant, sodium hypochlorite, coagulants, alum, acid/caustic pH adjusters" },
    ],
    features: [
      "Elevated steel frames keep pumps dry, ergonomic to adjust, and easy to inspect.",
      "Dedicated isolation ball valves allow servicing any pump without halting adjacent dosing lines.",
      "Interlocks with raw water flow switches or low-level day-tank floats prevent dry dosing.",
      "Available as multi-pump wall skids or compact day-tank mounted units.",
    ],
    applications: [
      "RO antiscalant and sodium metabisulfite injection prior to membranes",
      "Coagulant and flocculant dosing in clarifiers and effluent treatment plants",
      "Potable water chlorination and pH neutralization in municipal and estate tanks",
      "Cooling tower and boiler chemical conditioning lines",
    ],
    stagesTitle: "Dosing Skid Architecture",
    stages: [
      {
        step: "01",
        title: "Day-Tank Suction & Level Interlock",
        description:
          "Suction lines draw from chemical holding drums via foot valves equipped with low-level float switches to halt dosing before tanks run dry.",
      },
      {
        step: "02",
        title: "Calibrated Diaphragm Injection",
        description:
          "Each metering head delivers repeatable stroke volumes matched to flow meter pulses or PLC setpoints.",
      },
      {
        step: "03",
        title: "Manifold Isolation & Injection",
        description:
          "Individual uPVC valves isolate specific lines during calibration or maintenance while spring-loaded injection quills prevent backflow.",
      },
    ],
    relatedSlugs: ["water-treatment-chemicals", "industrial-ro-plant", "plc-control-panels"],
  },
  {
    slug: "plc-control-panels",
    code: "MET-AUT-MCC",
    name: "PLC, HMI & Motor Control Panels (MCC)",
    shortName: "PLC & Motor Control Panels",
    category: "automation",
    categoryLabel: "Automation & HVAC",
    serviceOption: "Automation and controls",
    summary:
      "Custom-engineered automation cabinets integrating Siemens SIMATIC, Schneider Electric M172, Delta HMI, variable speed drives, and plant telemetry.",
    description:
      "We design, wire, program, and commission industrial motor control centers and SCADA-ready PLC panels built specifically for Kenyan power and plant-room conditions. Whether controlling a 150 KLD sewage treatment plant or dual-VFD pump stations, every panel is built with genuine switchgear, numbered ferrules, thermal protection, and clear operator interfaces.",
    leadMetric: "150 KLD+ | Siemens & Schneider",
    images: [
      {
        src: controlPanel150Img,
        alt: "150 KLD treatment plant control panel with Delta HMI touchscreen, Schneider power meter, Aster flow meter, and HOA controls",
        caption: "150 KLD treatment plant panel: Delta HMI, Schneider meter, Aster treated-water flow meter, and full HOA switching.",
      },
      {
        src: panelSchneiderImg,
        alt: "Interior of Schneider Electric PLC and dual VFD panel showing M172 controller, Altivar drives, MCBs, relays, and numbered wiring",
        caption: "Schneider Electric build: Modicon M172 PLC, dual variable frequency drives, MCBs, and ferrules.",
      },
      {
        src: panelSiemensImg,
        alt: "Siemens SIMATIC HMI and dual SINAMICS V20 VFD panel controlling M1 and M2 three-phase motors",
        caption: "Siemens automation assembly: SIMATIC HMI touch screen and dual SINAMICS V20 drives running M1/M2 motors.",
      },
    ],
    highlights: [
      { label: "PLC Platforms", value: "Siemens / Schneider" },
      { label: "Drives", value: "VFD Speed Control" },
      { label: "HMI Interface", value: "Delta / SIMATIC" },
      { label: "Protection", value: "Phase & Overload" },
    ],
    specs: [
      { parameter: "PLC / Controller Options", detail: "Siemens SIMATIC, Schneider Electric M172, and programmable smart relays" },
      { parameter: "HMI Touchscreens", detail: "Delta DOP series and Siemens SIMATIC HMI with mimic screens and alarm logs" },
      { parameter: "Motor Drives (VFDs)", detail: "Siemens SINAMICS V20 and Schneider Electric Altivar drives for pump/fan pacing" },
      { parameter: "Field Metering", detail: "Panel-mounted digital power analyzers and treated-water flow totalizers" },
      { parameter: "Operator Controls", detail: "R/Y/B phase indicators, Auto/Off/Manual (HOA) selectors, Start/Stop/Trip lamps, E-stop" },
      { parameter: "Panel Construction", detail: "Powder-coated IP54/IP65 steel enclosure, slotted trunking, DIN terminals, numbered ferrules" },
      { parameter: "Control Logic", detail: "Duty/standby pump alternation, float/ultrasonic level interlocks, fault trip annunciation" },
    ],
    features: [
      "Clean, serviceable internal wiring using slotted PVC trunking and full wire ferrule numbering.",
      "Integrated phase-failure, under/over-voltage, and motor thermal overload protection.",
      "Manual bypass switches allow plant operators to run critical pumps even during PLC servicing.",
      "Factory bench-tested under simulated load before delivery and site commissioning.",
    ],
    applications: [
      "150 KLD+ Sewage and Effluent Treatment Plants (pumps, blowers, centrifuges, dosing)",
      "Reverse Osmosis skids, borehole booster stations, and municipal waterworks",
      "HVAC chiller, cold room, and axial ventilation fan variable speed control",
      "Factory conveyor, compressor, and hybrid solar/generator power changeover systems",
    ],
    stagesTitle: "Three Proven Panel Architectures",
    stages: [
      {
        step: "01",
        title: "150 KLD Treatment Plant MCC",
        description:
          "Features a central Delta HMI, Schneider power meter, Aster treated-water flow meter, and dedicated HOA switches for blowers, sewage pumps, sludge pumps, filter feed, and dosing.",
      },
      {
        step: "02",
        title: "Schneider M172 & Dual VFD Enclosure",
        description:
          "Orange-backplate industrial cabinet pairing a Modicon M172 logic controller with twin VFDs, modular relays, MCB protection, and full terminal distribution.",
      },
      {
        step: "03",
        title: "Siemens SIMATIC & SINAMICS V20 System",
        description:
          "Precision motor control assembly combining a SIMATIC HMI with SINAMICS V20 frequency inverters for synchronized dual-motor speed regulation.",
      },
    ],
    relatedSlugs: ["packaged-stp-plant", "industrial-ro-plant", "axial-ventilation-fans"],
  },
  {
    slug: "axial-ventilation-fans",
    code: "MET-HVC-AXL",
    name: "Industrial Axial Ventilation & HVAC Fans",
    shortName: "Axial Ventilation Fans",
    category: "automation",
    categoryLabel: "Automation & HVAC",
    serviceOption: "HVAC systems",
    summary:
      "Heavy-duty cased axial flow fans with cast aluminum multi-blade impellers for commercial ventilation, plant-room exhaust, and industrial HVAC.",
    description:
      "Engineered for high-volume air movement against duct static pressure in demanding commercial and industrial environments. Built inside a flanged, powder-coated steel drum housing with an adjustable or balanced cast aluminum impeller and continuous-duty direct-drive electric motor.",
    leadMetric: "High-airflow cased axial",
    images: [
      {
        src: axialFanImg,
        alt: "Blue cylindrical cased axial ventilation fan with multi-blade cast aluminum impeller and mounting base",
        caption: "Heavy-duty blue cased axial fan ready for plant-room or duct installation.",
      },
      {
        src: panelSiemensImg,
        alt: "Siemens VFD motor control panel capable of modulating fan speed",
        caption: "Compatible with Siemens SINAMICS VFD panels for energy-saving variable airflow control.",
      },
    ],
    highlights: [
      { label: "Casing", value: "Flanged Steel" },
      { label: "Impeller", value: "Cast Aluminum" },
      { label: "Drive", value: "Direct Motor" },
      { label: "Control", value: "DOL / VFD Ready" },
    ],
    specs: [
      { parameter: "Fan Type", detail: "Cased tubular axial flow fan with integral mounting feet" },
      { parameter: "Drum Casing", detail: "Rolled mild steel housing with protective blue industrial coating and duct flanges" },
      { parameter: "Rotor / Blades", detail: "Precision-balanced multi-blade cast aluminum hub and airfoil blades" },
      { parameter: "Motor Drive", detail: "Direct-coupled TEFC induction motor for continuous commercial/industrial duty" },
      { parameter: "Speed Control", detail: "Compatible with direct-on-line starters or VFD speed modulation" },
      { parameter: "HVAC Services", detail: "Full sizing, ducting installation, repair, cold rooms, and automation controls" },
    ],
    features: [
      "Low-turbulence blade geometry delivers high airflow efficiency with minimal structural vibration.",
      "Pre-drilled flange and base feet simplify floor, wall, or inline ductwork mounting.",
      "Pairs cleanly with Mettito HVAC automation panels for temperature- or timer-driven exhaust.",
      "Backed by our full HVAC repair, air conditioning, and cold-room maintenance team.",
    ],
    applications: [
      "STP blower rooms, pump houses, and chemical storage room exhaust ventilation",
      "Basement car parks, commercial kitchens, and warehouse air extraction",
      "Factory production floors, heat dissipation, and dust/fume extraction",
      "Cold room condenser ventilation and integrated commercial HVAC systems",
    ],
    stagesTitle: "HVAC Integration Scope",
    stages: [
      {
        step: "01",
        title: "Airflow & Static Pressure Sizing",
        description:
          "We calculate air changes per hour (ACH) and duct losses to match fan diameter, blade pitch, and motor kW to your site.",
      },
      {
        step: "02",
        title: "Mechanical & Ductwork Installation",
        description:
          "Vibration-isolated mounting, galvanized duct transitions, weather louvers, and protective wire guards installed cleanly on site.",
      },
      {
        step: "03",
        title: "Electrical & VFD Automation",
        description:
          "Wired to local isolators, thermostat/humidity sensors, or VFD control panels for automated airflow scheduling.",
      },
    ],
    relatedSlugs: ["plc-control-panels", "packaged-stp-plant", "industrial-ro-plant"],
  },
  {
    slug: "water-treatment-chemicals",
    code: "MET-CHM-SUP",
    name: "Water Treatment Chemicals & Reagents",
    shortName: "Water Treatment Chemicals",
    category: "dosing",
    categoryLabel: "Dosing & Chemicals",
    serviceOption: "Water treatment chemicals",
    summary:
      "Full line of treatment chemicals supplied alongside new plants or delivered independently across Kenya: hypochlorite, antiscalant, alum, pH adjusters, and coagulants.",
    description:
      "Keep RO membranes scale-free, drinking water disinfected, and effluent clarifiers settling cleanly. Mettito Automaton Ltd stocks and supplies consistent-grade water treatment chemicals for residential, commercial, and industrial plants across all counties in Kenya, backed by dosage calculations and dosing pump calibration.",
    leadMetric: "6 core treatment grades",
    images: [
      {
        src: dosingPumpsImg,
        alt: "Row of chemical dosing pumps on steel frames calibrated for automated treatment chemical injection",
        caption: "Automated dosing stations calibrated to inject Mettito treatment chemicals accurately.",
      },
      {
        src: roPlantRoomImg,
        alt: "RO plant room showing chemical day tanks and blue chemical jerrycan beneath dosing pumps",
        caption: "On-site chemical replenishment tanks integrated directly with an operational RO treatment plant.",
      },
    ],
    highlights: [
      { label: "Supply Scope", value: "Standalone / Bundled" },
      { label: "RO Protection", value: "Antiscalant" },
      { label: "Sanitation", value: "Hypochlorite" },
      { label: "Delivery", value: "All 47 Counties" },
    ],
    specs: [
      { parameter: "Sodium Hypochlorite", detail: "Stabilized liquid chlorine for potable disinfection, tank shock dosing, and STP effluent chlorination" },
      { parameter: "RO Antiscalant", detail: "High-efficiency dispersant preventing carbonate, sulfate, and silica scale on RO membranes" },
      { parameter: "Aluminium Sulphate (Alum)", detail: "Coagulant for suspended solids destabilization and raw surface water clarification" },
      { parameter: "Low pH Adjusters", detail: "Acidic pH-lowering formulations for alkaline borehole feeds and RO scaling index control" },
      { parameter: "High pH Adjusters", detail: "Alkaline pH boosters for corrosion prevention, neutralization, and biological STP stability" },
      { parameter: "Coagulants & Disinfectants", detail: "Polyelectrolyte flocculants, blended coagulants, and broad-spectrum sanitizing agents" },
    ],
    features: [
      "Available both as part of plant commissioning packages and as recurring standalone orders.",
      "Supplied with guidance on optimal ppm dosing rates based on your raw water lab report.",
      "Directly compatible with our solenoid and diaphragm chemical dosing pump skids.",
      "Reliable nationwide dispatch supporting facilities in every county across Kenya.",
    ],
    applications: [
      "Reverse Osmosis (RO) plant feed conditioning and membrane CIP maintenance",
      "Sewage (STP) and industrial Effluent Treatment Plant (ETP) coagulation & disinfection",
      "Municipal, borehole, and institutional potable water treatment works",
      "Swimming pools, cooling towers, and commercial water storage sanitization",
    ],
    stagesTitle: "Core Chemical Product Lines",
    stages: [
      {
        step: "01",
        title: "Disinfection & Sanitation",
        description:
          "Sodium hypochlorite and specialized disinfectants eliminate pathogens and control biofilm across storage tanks and treated effluent outlets.",
      },
      {
        step: "02",
        title: "Membrane Protection & pH Balance",
        description:
          "RO antiscalant plus low-pH and high-pH chemicals optimize the Langelier Saturation Index (LSI) to protect high-cost RO elements.",
      },
      {
        step: "03",
        title: "Coagulation & Clarification",
        description:
          "Aluminium sulphate and polymer coagulants bind fine colloidal particles into settleable flocs for raw water and industrial ETP clarification.",
      },
    ],
    relatedSlugs: ["chemical-dosing-systems", "industrial-ro-plant", "multimedia-filter-vessels"],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "water-systems",
    index: "01",
    title: "Water Systems",
    icon: "water",
    summary: "End-to-end treatment, pumping, storage, and distribution plants.",
    items: [
      "Water treatment & Reverse Osmosis (RO) plants",
      "Sewage Treatment Plants (STP) & Effluent Treatment Plants (ETP)",
      "Water pumping, booster stations, and modular storage",
      "Industrial piping, plumbing, and irrigation systems",
    ],
    linkedProductSlug: "industrial-ro-plant",
    linkedLabel: "Explore RO & Water Plants",
    serviceOption: "Water systems (RO, STP, ETP, pumping)",
  },
  {
    id: "automation-controls",
    index: "02",
    title: "Automation & Controls",
    icon: "automation",
    summary: "Industrial control panels engineered for reliability and visibility.",
    items: [
      "PLC & SCADA monitoring systems",
      "Custom motor control panels (MCC) with VFDs",
      "Level, pressure, flow, and TDS sensors & instrumentation",
      "Smart water and energy automation sequences",
    ],
    linkedProductSlug: "plc-control-panels",
    linkedLabel: "Explore PLC & MCC Panels",
    serviceOption: "Automation and controls",
  },
  {
    id: "power-electrical",
    index: "03",
    title: "Power & Electrical",
    icon: "power",
    summary: "Safe industrial distribution, backup changeover, and protection.",
    items: [
      "Industrial and commercial electrical installation & wiring",
      "Solar power hybrid and grid-tied systems",
      "Backup power integration (inverters and generators)",
      "Power distribution boards, surge protection, and earthing",
    ],
    serviceOption: "Power and electrical",
  },
  {
    id: "solar-energy",
    index: "04",
    title: "Solar Energy",
    icon: "solar",
    summary: "Clean solar pumping and off-grid power for remote and urban sites.",
    items: [
      "Solar borehole and surface water pumping systems",
      "Solar lighting and off-grid energy installations",
      "Commercial and residential solar water heating",
      "Hybrid inverter-backed treatment plant power",
    ],
    serviceOption: "Solar energy",
  },
  {
    id: "hvac-systems",
    index: "05",
    title: "HVAC Systems",
    icon: "hvac",
    summary: "Climate control, industrial ventilation, and cold-room engineering.",
    items: [
      "HVAC installation, repair, and preventive maintenance",
      "Commercial air conditioning and ducted systems",
      "Industrial axial ventilation and cold rooms",
      "Automated HVAC controls and VFD fan modulation",
    ],
    linkedProductSlug: "axial-ventilation-fans",
    linkedLabel: "Explore Axial Fans",
    serviceOption: "HVAC systems",
  },
  {
    id: "treatment-chemicals",
    index: "06",
    title: "Water Treatment Chemicals",
    icon: "chemicals",
    summary: "Consistent treatment reagents delivered anywhere in Kenya.",
    items: [
      "Sodium hypochlorite & broad-spectrum disinfectants",
      "RO membrane antiscalant formulations",
      "Aluminium sulphate & specialty coagulants",
      "Low pH and high pH conditioning chemicals",
    ],
    linkedProductSlug: "water-treatment-chemicals",
    linkedLabel: "Explore Treatment Chemicals",
    serviceOption: "Water treatment chemicals",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is Product => Boolean(item));
}
