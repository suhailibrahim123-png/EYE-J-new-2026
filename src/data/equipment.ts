import { COMPANY_CONFIG } from '../config/company';

const { media } = COMPANY_CONFIG;

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  spec: string;
  description: string;
  imageSrc: string;
  objectPosition: string;
  replacementSlot: string;
}

export interface SoftwarePlatform {
  id: string;
  name: string;
  formats: string;
  role: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ServiceLocation {
  id: string;
  name: string;
  region: string;
  tag: string;
  summary: string;
  coords: { x: number; y: number }; // Coordinates on our South India architectural SVG map
  isPrimaryHub?: boolean;
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'eq-total-station',
    name: 'Electronic Total Station',
    category: 'Optical & EDM',
    spec: 'Sub-millimeter EDM · Dual-Axis Compensation',
    description:
      'High-precision angular and distance measurement for topographic surveys, building layout marking, and piling stakeout.',
    imageSrc: media.heroTotalStation,
    objectPosition: '60% 35%',
    replacementSlot: 'assets/images/equipment/total-station.jpg',
  },
  {
    id: 'eq-theodolite',
    name: 'Digital Theodolite',
    category: 'Angular Precision',
    spec: 'Horizontal & Vertical Angle Traversing',
    description:
      'Reliable optical-digital angle measurement for baseline alignment, road curves, and structural verticality verification.',
    imageSrc: media.roadAlignmentTheodolite,
    objectPosition: '32% 40%',
    replacementSlot: 'assets/images/equipment/digital-theodolite.jpg',
  },
  {
    id: 'eq-gnss',
    name: 'Dual-Frequency GNSS Receivers',
    category: 'Satellite Geodesy',
    spec: 'Multi-Constellation RTK · WGS84 / UTM',
    description:
      'Centimeter-level satellite positioning across large acreage parcels, hilly plantations, and linear infrastructure corridors.',
    imageSrc: media.gnssRtkSurvey,
    objectPosition: '58% 25%',
    replacementSlot: 'assets/images/equipment/gnss-receivers.jpg',
  },
  {
    id: 'eq-gps',
    name: 'GPS Survey Equipment & Controllers',
    category: 'Field Data Capture',
    spec: 'Rugged Data Collectors · Direct CAD Export',
    description:
      'Real-time coordinate logging and on-site stakeout controllers that eliminate manual transcription errors.',
    imageSrc: media.gnssRtkSurvey,
    objectPosition: '62% 52%',
    replacementSlot: 'assets/images/equipment/gps-survey-equipment.jpg',
  },
  {
    id: 'eq-tripods',
    name: 'Survey Tripods & Prism Accessories',
    category: 'Stability & Optics',
    spec: 'Heavy-Duty Tripods · Zero-Offset Prisms',
    description:
      'Rigid dual-clamp aluminum tripods, optical tribrachs, carbon-fiber rover poles, and precision reflective targets.',
    imageSrc: media.surveyEquipmentKit,
    objectPosition: '78% 65%',
    replacementSlot: 'assets/images/equipment/tripods-accessories.jpg',
  },
  {
    id: 'eq-field-kit',
    name: 'Complete Field Surveying Suite',
    category: 'Site Deployment',
    spec: 'Calibrated Multi-Instrument Field Readiness',
    description:
      'Self-contained field kits configured for rapid mobilization across Kerala, Tamil Nadu, and Karnataka project sites.',
    imageSrc: media.surveyEquipmentKit,
    objectPosition: 'center 60%',
    replacementSlot: 'assets/images/equipment/field-surveying-kit.jpg',
  },
];

export const SOFTWARE_PLATFORMS: SoftwarePlatform[] = [
  {
    id: 'sw-autocad',
    name: 'AutoCAD',
    formats: 'DWG · DXF · Scaled PDF',
    role: '2D Survey Drafting & Boundary Plans',
    description:
      'Cleanly layered site drawings, building layout plans, plot demarcation sketches, and print-ready engineering sheets.',
  },
  {
    id: 'sw-arcgis',
    name: 'ArcGIS',
    formats: 'SHP · GeoJSON · KML / KMZ',
    role: 'Geospatial Mapping & Parcel Analysis',
    description:
      'Georeferenced spatial datasets, land-use overlays, and attribute-rich geographical maps for planning and documentation.',
  },
  {
    id: 'sw-civil3d',
    name: 'Autodesk Civil 3D',
    formats: 'TIN Surface · LandXML · Corridor DWG',
    role: '3D Terrain & Engineering Survey Data',
    description:
      'Dynamic contour surfaces, road L-sections and cross-sections, grading models, and cut-and-fill volume calculations.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-1',
    number: '01',
    title: '15+ Years of Field Experience',
    description:
      'Proven site engineering insight across diverse South Indian terrains—from dense urban plots to high-range estates.',
  },
  {
    id: 'why-2',
    number: '02',
    title: 'Advanced Surveying Equipment',
    description:
      'Regularly calibrated Total Stations, digital theodolites, and dual-frequency GPS/GNSS receivers for consistent accuracy.',
  },
  {
    id: 'why-3',
    number: '03',
    title: 'Highly Accurate Measurements',
    description:
      'Closed traverse checks, verified backsights, and disciplined field verification to protect your construction tolerances.',
  },
  {
    id: 'why-4',
    number: '04',
    title: 'Professional Technical Team',
    description:
      'Experienced land surveyors and CAD/GIS technicians who speak the language of architects and civil contractors.',
  },
  {
    id: 'why-5',
    number: '05',
    title: 'Timely Project Execution',
    description:
      'Fast mobilization and structured field workflows—proven on high-volume schedules like our 3,200-point Chennai piling layout.',
  },
  {
    id: 'why-6',
    number: '06',
    title: 'Reliable Digital Deliverables',
    description:
      'Clean, ready-to-use files delivered in AutoCAD DWG, ArcGIS, Civil 3D, and coordinate CSV formats with zero messy layers.',
  },
  {
    id: 'why-7',
    number: '07',
    title: 'Responsive Client Support',
    description:
      'Direct phone and WhatsApp coordination with our lead technical team from initial quotation through final drawing handover.',
  },
  {
    id: 'why-8',
    number: '08',
    title: 'South India Service Coverage',
    description:
      'Dedicated field mobilization across Kerala, Kozhikode, Coimbatore, Ooty, Bangalore, Chennai, and surrounding regions.',
  },
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    id: 'loc-kakkattil',
    name: 'Kakkattil & Kozhikode',
    region: 'Kerala (Headquarters)',
    tag: 'Primary Operations Base · PIN 673507',
    summary:
      'Our verified base at Kakkattil, Keralam 673507 serving Kozhikode, Vadakara, Malappuram, Kannur, Wayanad, and all districts across Kerala.',
    coords: { x: 146, y: 266 },
    isPrimaryHub: true,
  },
  {
    id: 'loc-kerala',
    name: 'Kerala Statewide',
    region: 'North, Central & South Kerala',
    tag: 'Plot Demarcation · Topographic & Layout Surveys',
    summary:
      'Rapid field deployment for residential subdivisions, commercial developments, estate contour mapping, and road surveys statewide.',
    coords: { x: 175, y: 345 },
  },
  {
    id: 'loc-ooty',
    name: 'Ooty & Nilgiris',
    region: 'Tamil Nadu Highlands',
    tag: 'GNSS Contour & Hill Terrain Surveys',
    summary:
      'Specialized slope, estate boundary, and resort development surveying engineered for steep high-elevation terrain.',
    coords: { x: 194, y: 274 },
  },
  {
    id: 'loc-coimbatore',
    name: 'Coimbatore',
    region: 'Western Tamil Nadu',
    tag: 'Industrial Layouts · Civil 3D & Road Surveys',
    summary:
      'Supporting factories, educational campuses, plotted layouts, and industrial corridors across Coimbatore and Pollachi.',
    coords: { x: 214, y: 304 },
  },
  {
    id: 'loc-bangalore',
    name: 'Bangalore',
    region: 'Karnataka',
    tag: 'High-Rise Staking · Commercial & Institutional',
    summary:
      'Precision Total Station layout marking, piling grids, and digital AutoCAD deliverables for Bangalore engineering projects.',
    coords: { x: 222, y: 176 },
  },
  {
    id: 'loc-chennai',
    name: 'Chennai & Across South India',
    region: 'Major Institutional & Infrastructure Sites',
    tag: 'Featured 3,200-Point Piling Project Site',
    summary:
      'Proven execution on large-scale institutional and civil infrastructure projects anywhere across South India.',
    coords: { x: 332, y: 176 },
  },
];
