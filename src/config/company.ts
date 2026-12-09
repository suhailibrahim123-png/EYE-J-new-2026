import heroTotalStation from '../assets/images/hero_total_station_1796830397791.jpg';
import gnssRtkSurvey from '../assets/images/gnss_rtk_survey_1796830397237.jpg';
import pilingLayoutSite from '../assets/images/piling_layout_site_1796830405548.jpg';
import roadAlignmentTheodolite from '../assets/images/road_alignment_theodolite_1796830396926.jpg';
import cadGisDeliverables from '../assets/images/cad_gis_deliverables_1796830399316.jpg';
import surveyEquipmentKit from '../assets/images/survey_equipment_kit_1796830400500.jpg';

export const WHATSAPP_NUMBER = '919567919466';

export const COMPANY_CONFIG = {
  name: 'EYE J DIGITAL LAND SURVEY',
  shortName: 'EYE J SURVEY',
  category: 'Professional Land Surveying & Civil Engineering Survey Solutions',
  phoneDisplay: '095679 19466',
  phoneTel: '+919567919466',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: '95679 19466',
  address: 'Kakkattil, Keralam 673507',
  emailPlaceholder: '', // Optional: add your official business email here when ready
  googleProfileUrl: 'https://share.google/CZxdigL9lJ2Rc4rPd',
  stats: {
    experienceYears: 15,
    pilingPoints: 3200,
    googleRating: 4.9,
    googleReviews: 47,
  },
  media: {
    heroTotalStation,
    gnssRtkSurvey,
    pilingLayoutSite,
    roadAlignmentTheodolite,
    cadGisDeliverables,
    surveyEquipmentKit,
  },
} as const;
