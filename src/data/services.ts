import { COMPANY_CONFIG } from '../config/company';
import type { BlueprintVariant } from '../utils/surveyUtils';

export interface SurveyService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedOverview: string;
  deliverables: string[];
  instruments: string;
  idealFor: string;
  mediaType: 'photo' | 'blueprint';
  imageSrc?: string;
  objectPosition?: string;
  blueprintVariant?: BlueprintVariant;
  replacementSlot: string;
}

const { media } = COMPANY_CONFIG;

export const SURVEY_SERVICES: SurveyService[] = [
  {
    id: 'total-station-survey',
    number: '01',
    title: 'Total Station Survey',
    shortDescription:
      'Accurate land measurements, topographic data collection, and construction site surveying.',
    detailedOverview:
      'High-precision electronic distance and angular measurements using calibrated Total Stations for topographic mapping, contour generation, boundary verification, and construction staking across undulating and urban terrains.',
    deliverables: [
      'Georeferenced AutoCAD DWG & DXF site plans',
      'Spot elevation & contour interval drawings',
      'CSV / XYZ coordinate sheets for civil engineers',
    ],
    instruments: 'Electronic Total Station · Reflective Prism Assemblies',
    idealFor: 'Residential estates, commercial plots, industrial sites & institutional campuses',
    mediaType: 'photo',
    imageSrc: media.heroTotalStation,
    objectPosition: 'center 30%',
    replacementSlot: 'assets/images/services/total-station-survey.jpg',
  },
  {
    id: 'theodolite-survey',
    number: '02',
    title: 'Theodolite Survey',
    shortDescription:
      'Precision horizontal and vertical angle measurements for engineering and construction applications.',
    detailedOverview:
      'Accurate optical and digital theodolite traversing for verticality checks, structural alignment, baseline establishment, and long-sightline civil engineering verification.',
    deliverables: [
      'Horizontal & vertical angular traverse logs',
      'Axis & structural alignment verification reports',
      'Control benchmark reference sketches',
    ],
    instruments: 'Digital Theodolite · Optical Plummet & Precision Tripods',
    idealFor: 'Structural column checks, bridge piers, retaining walls & traverse networks',
    mediaType: 'photo',
    imageSrc: media.roadAlignmentTheodolite,
    objectPosition: 'left center',
    replacementSlot: 'assets/images/services/theodolite-survey.jpg',
  },
  {
    id: 'gps-gnss-survey',
    number: '03',
    title: 'GPS & GNSS Survey',
    shortDescription:
      'Advanced satellite-based positioning and geographical data collection.',
    detailedOverview:
      'Multi-constellation RTK and static GNSS surveying for large acreage estates, long linear corridors, geodetic control point establishment, and WGS84 / UTM coordinate mapping.',
    deliverables: [
      'Georeferenced WGS84 / UTM coordinate datasets',
      'KML / KMZ overlays & GIS-ready shapefiles',
      'Primary control network documentation',
    ],
    instruments: 'Dual-Frequency GNSS Base & RTK Rover Receivers',
    idealFor: 'Large plantations, hilly Ooty & Kerala estates, townships & utility corridors',
    mediaType: 'photo',
    imageSrc: media.gnssRtkSurvey,
    objectPosition: 'center 25%',
    replacementSlot: 'assets/images/services/gps-gnss-survey.jpg',
  },
  {
    id: 'layout-marking',
    number: '04',
    title: 'Layout Marking',
    shortDescription:
      'Accurate building layout marking and construction site positioning.',
    detailedOverview:
      'Translating architectural and structural drawings onto the ground with millimeter-disciplined gridlines, column centerlines, footing offsets, and plot subdivision layouts.',
    deliverables: [
      'On-site staked gridlines & centerline pegs',
      'As-staked coordinate verification chart',
      'Offset reference marks outside excavation zones',
    ],
    instruments: 'Electronic Total Station · Stakeout Prism Pole',
    idealFor: 'Multi-storey buildings, gated villa layouts, factories & hospitals',
    mediaType: 'blueprint',
    blueprintVariant: 'layout-staking',
    replacementSlot: 'assets/images/services/layout-marking.jpg',
  },
  {
    id: 'road-alignment-survey',
    number: '05',
    title: 'Road Alignment Survey',
    shortDescription:
      'Professional road alignment and engineering survey support.',
    detailedOverview:
      'Complete longitudinal L-section and cross-section (CS) corridor surveying, centerline staking, curve setting, and cut-and-fill volume calculations for highway and internal road projects.',
    deliverables: [
      'L-section & cross-section engineering profiles (DWG)',
      'Horizontal curve & chainage staking schedules',
      'Earthwork cut/fill quantity datasets',
    ],
    instruments: 'Total Station · Digital Theodolite · GNSS Control',
    idealFor: 'State highways, layout internal roads, industrial approach roads & bridges',
    mediaType: 'photo',
    imageSrc: media.roadAlignmentTheodolite,
    objectPosition: 'center center',
    replacementSlot: 'assets/images/services/road-alignment-survey.jpg',
  },
  {
    id: 'plot-demarcation',
    number: '06',
    title: 'Plot Demarcation',
    shortDescription:
      'Land boundary identification, plot measurements, and demarcation.',
    detailedOverview:
      'Accurate physical boundary identification, area verification against survey sketches, corner stone setting, and clear subdivision plans for landowners and developers.',
    deliverables: [
      'Measured boundary plan with exact area statement',
      'Marked corner boundary points on site',
      'Subdivision layout & setback verification DWG',
    ],
    instruments: 'Total Station · RTK GNSS Rover',
    idealFor: 'Property buyers, residential subdivisions, real estate developers & estates',
    mediaType: 'blueprint',
    blueprintVariant: 'plot-demarcation',
    replacementSlot: 'assets/images/services/plot-demarcation.jpg',
  },
  {
    id: 'piling-point-setting',
    number: '07',
    title: 'Piling Point Setting',
    shortDescription:
      'Precision piling point marking and large-scale piling layout solutions.',
    detailedOverview:
      'Proven large-scale foundation piling stakeout and as-built pile eccentricity checks—backed by our completed 3,200-point piling layout at an engineering college in Chennai.',
    deliverables: [
      'Numbered field stakes & reference control markers',
      'Pre-boring & post-piling deviation verification logs',
      'As-built piling coordinate DWG overlay',
    ],
    instruments: 'High-Accuracy Total Station · Mini-Prism Stakeout Kit',
    idealFor: 'Institutional campuses, high-rise towers, bridges & heavy foundations',
    mediaType: 'photo',
    imageSrc: media.pilingLayoutSite,
    objectPosition: 'center center',
    replacementSlot: 'assets/images/services/piling-point-setting.jpg',
  },
  {
    id: 'autocad-survey-drawings',
    number: '08',
    title: 'AutoCAD Survey Drawings',
    shortDescription:
      'Professional digital survey drawings and DWG deliverables.',
    detailedOverview:
      'Cleanly layered, architect-ready AutoCAD DWG and PDF drawings prepared directly from raw field observations—complete with contour lines, benchmarks, structures, trees, and utilities.',
    deliverables: [
      'Layered AutoCAD DWG & DXF files',
      'Print-ready scaled PDF drawing sheets (A1 / A3)',
      'Structured legend, north arrow & coordinate grid',
    ],
    instruments: 'AutoCAD Drafting Suite · Field-to-Finish Processing',
    idealFor: 'Architects, structural consultants, town planners & builders',
    mediaType: 'photo',
    imageSrc: media.cadGisDeliverables,
    objectPosition: 'center center',
    replacementSlot: 'assets/images/services/autocad-survey-drawings.jpg',
  },
  {
    id: 'arcgis-mapping',
    number: '09',
    title: 'ArcGIS Mapping',
    shortDescription:
      'GIS-based geographical mapping and spatial data outputs.',
    detailedOverview:
      'Geospatial database creation, parcel mapping, elevation analysis, and thematic map production in ArcGIS for infrastructure planning, estate management, and regional approvals.',
    deliverables: [
      'Georeferenced ArcGIS Shapefiles (.shp) & Geodatabases',
      'Attribute-linked parcel & land-use layers',
      'High-resolution thematic cartographic exports',
    ],
    instruments: 'ArcGIS Spatial Platform · GNSS Field Integration',
    idealFor: 'Infrastructure planners, agricultural estates & municipal projects',
    mediaType: 'blueprint',
    blueprintVariant: 'arcgis-parcel',
    replacementSlot: 'assets/images/services/arcgis-mapping.jpg',
  },
  {
    id: 'civil-3d-survey-data',
    number: '10',
    title: 'Civil 3D Survey Data',
    shortDescription:
      'Professional engineering survey data and Civil 3D-compatible outputs.',
    detailedOverview:
      'Engineering-grade TIN terrain surfaces, alignment geometry, grading surfaces, and earthwork volume models built natively for Autodesk Civil 3D workflows.',
    deliverables: [
      'Autodesk Civil 3D Surface DWG & LandXML files',
      'TIN elevation models & slope analysis sheets',
      'Cut/fill volume & corridor grading datasets',
    ],
    instruments: 'Autodesk Civil 3D · High-Density Topographic Capture',
    idealFor: 'Highway consultants, master planners, grading & earthwork contractors',
    mediaType: 'blueprint',
    blueprintVariant: 'civil3d-tin',
    replacementSlot: 'assets/images/services/civil-3d-survey-data.jpg',
  },
];
