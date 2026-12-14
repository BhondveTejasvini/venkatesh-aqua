
import mahindraImage from '../assets/images/mahindra.jpg';
import tataImage from '../assets/images/TATA.jpg';
import eicherImage from '../assets/images/Eicher.jpg';
import ashokLeylandImage from '../assets/images/AL.jpg';
import bharatBenzImage from '../assets/images/BENZ.jpg';
import jeeto7LImage from '../assets/images/jeeto7lr.jpg';
import jeeto10LImage from '../assets/images/jeeto10lr.webp';
import heroImage from '../assets/images/hero.png';
import blackberryImage from '../assets/images/blackberry.jpg';
import panaraImage from '../assets/images/panara.jpg';
import aquafreshImage from '../assets/images/aquafresh.jpg';
// ==========================================
// TYPES
// ==========================================

export type ProductCategory =
  | 'all'
  | 'adblue'
  | 'water-jars'
  | 'jeeto-jars';

export interface PackOption {
  id: string;
  label: string;
  unitSummary: string;
  idealFor: string;
}

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  name: string;
  kicker: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  packOptions: PackOption[];
  specifications: {
    label: string;
    value: string;
  }[];
  applications: string[];
}

// ==========================================
// HERO IMAGE
// ==========================================

export const HERO_IMAGE = {
  src: heroImage,
  alt: 'Venkatesh Enterprises AdBlue and water jar wholesale supply',
};

// ==========================================
// CATEGORY FILTERS
// ==========================================

export const CATEGORY_TABS: {
  id: ProductCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Products' },
  { id: 'adblue', label: 'AdBlue' },
  { id: 'water-jars', label: '18L Water Jars' },
  { id: 'jeeto-jars', label: 'Jeeto Jars' },
];

// ==========================================
// PACK OPTIONS
// ==========================================

const adbluePacks: PackOption[] = [
  {
    id: '10l-can',
    label: '10L Bucket',
    unitSummary: '10 litres per bucket',
    idealFor: 'Regular commercial use and wholesale supply',
  },
  {
    id: '20l-can',
    label: '20L Bucket',
    unitSummary: '20 litres per bucket',
    idealFor: 'Transport fleets and bulk buyers',
  },
];

const jar18Pack: PackOption[] = [
  {
    id: '18l-jar',
    label: '18L Jar',
    unitSummary: '18 litres per jar',
    idealFor: 'Retailers, distributors and bulk customers',
  },
];

const jeeto7LPack: PackOption[] = [
  {
    id: 'jeeto-7l',
    label: '7L Jar',
    unitSummary: '7 litres per jar',
    idealFor: 'Retail and wholesale distribution',
  },
];

const jeeto10LPack: PackOption[] = [
  {
    id: 'jeeto-10l',
    label: '10L Jar',
    unitSummary: '10 litres per jar',
    idealFor: 'Retail and wholesale distribution',
  },
];

// ==========================================
// PRODUCT SPECIFICATIONS
// ==========================================

const adblueSpecifications = [
  { label: 'Product', value: 'Automotive AdBlue / DEF' },
  { label: 'Standard', value: 'ISO 22241 compliant product' },
  { label: 'Packaging', value: 'Sealed plastic bucket' },
  { label: 'Available Sizes', value: '10L and 20L' },
];

const jarSpecifications = [
  { label: 'Product', value: 'Packaged drinking water jar' },
  { label: 'Packaging', value: 'Water jar' },
  { label: 'Supply', value: 'Wholesale and bulk enquiries' },
  { label: 'Capacity', value: '18 litres' },
];

const jeeto7Specifications = [
  { label: 'Product', value: 'Jeeto Water Jar' },
  { label: 'Capacity', value: '7 litres' },
  { label: 'Supply', value: 'Wholesale and bulk enquiries' },
];

const jeeto10Specifications = [
  { label: 'Product', value: 'Jeeto Water Jar' },
  { label: 'Capacity', value: '10 litres' },
  { label: 'Supply', value: 'Wholesale and bulk enquiries' },
];

// ==========================================
// APPLICATIONS
// ==========================================

const adblueApplications = [
  'Compatible SCR-equipped commercial vehicles',
  'Transport and logistics fleets',
  'Vehicle service centres',
  'Dealers and distributors',
];

const jarApplications = [
  'Water distributors',
  'Retail shops',
  'Offices and businesses',
  'Bulk water suppliers',
];

// ==========================================
// PRODUCT DATA
// ==========================================

export const PRODUCTS: ProductItem[] = [

  // ----------------------------------------
  // ADBLUE PRODUCTS
  // ----------------------------------------

  {
    id: 'mahindra-adblue',
    category: 'adblue',
    name: 'Mahindra AdBlue',
    kicker: 'ADBLUE WHOLESALE SUPPLY',
    shortDescription:
      'AdBlue supply for Mahindra commercial vehicle operators. Available in 10L and 20L buckets.',
    fullDescription:
      'Wholesale AdBlue / Diesel Exhaust Fluid supply for customers operating compatible Mahindra SCR-equipped vehicles. Contact us for bulk quantities and wholesale availability.',
    image: mahindraImage,
    imageAlt: 'Mahindra AdBlue product',
    packOptions: adbluePacks,
    specifications: adblueSpecifications,
    applications: adblueApplications,
  },

  {
    id: 'tata-adblue',
    category: 'adblue',
    name: 'Tata AdBlue',
    kicker: 'ADBLUE WHOLESALE SUPPLY',
    shortDescription:
      'AdBlue supply for Tata commercial vehicles. Available in 10L and 20L buckets.',
    fullDescription:
      'Wholesale AdBlue supply for compatible Tata commercial vehicles and transport operators. Enquire for bulk orders and availability.',
    image: tataImage,
    imageAlt: 'Tata AdBlue product',
    packOptions: adbluePacks,
    specifications: adblueSpecifications,
    applications: adblueApplications,
  },

  {
    id: 'eicher-adblue',
    category: 'adblue',
    name: 'Eicher AdBlue',
    kicker: 'ADBLUE WHOLESALE SUPPLY',
    shortDescription:
      'AdBlue supply for Eicher commercial vehicle operators in 10L and 20L buckets.',
    fullDescription:
      'Wholesale AdBlue supply for customers operating compatible Eicher SCR-equipped commercial vehicles.',
    image: eicherImage,
    imageAlt: 'Eicher AdBlue product',
    packOptions: adbluePacks,
    specifications: adblueSpecifications,
    applications: adblueApplications,
  },

  {
    id: 'ashok-leyland-adblue',
    category: 'adblue',
    name: 'Ashok Leyland AdBlue',
    kicker: 'ADBLUE WHOLESALE SUPPLY',
    shortDescription:
      'AdBlue supply for Ashok Leyland commercial vehicles. Available in 10L and 20L buckets.',
    fullDescription:
      'Wholesale AdBlue supply for compatible Ashok Leyland SCR-equipped vehicles. Contact us for bulk supply requirements.',
    image: ashokLeylandImage,
    imageAlt: 'Ashok Leyland AdBlue product',
    packOptions: adbluePacks,
    specifications: adblueSpecifications,
    applications: adblueApplications,
  },

  {
    id: 'bharatbenz-adblue',
    category: 'adblue',
    name: 'BharatBenz AdBlue',
    kicker: 'ADBLUE WHOLESALE SUPPLY',
    shortDescription:
      'AdBlue supply for BharatBenz commercial vehicles in 10L and 20L buckets.',
    fullDescription:
      'Wholesale AdBlue supply for compatible BharatBenz SCR-equipped commercial vehicles and fleet operators.',
    image: bharatBenzImage,
    imageAlt: 'BharatBenz AdBlue product',
    packOptions: adbluePacks,
    specifications: adblueSpecifications,
    applications: adblueApplications,
  },

  // ----------------------------------------
  // 18L WATER JARS
  // ----------------------------------------

  {
    id: 'panara-18l',
    category: 'water-jars',
    name: 'Panara 18L Water Jar',
    kicker: '18L WATER JAR WHOLESALE',
    shortDescription:
      'Panara branded 18-litre water jars for retailers, distributors and bulk buyers.',
    fullDescription:
      'Wholesale supply enquiries for Panara 18-litre water jars. Contact Venkatesh Enterprises for stock availability, bulk quantities and delivery details.',
    image: heroImage,
    imageAlt: 'Panara 18L water jar',
    packOptions: jar18Pack,
    specifications: jarSpecifications,
    applications: jarApplications,
  },

  {
    id: 'blackberry-18l',
    category: 'water-jars',
    name: 'Blackberry 18L Water Jar',
    kicker: '18L WATER JAR WHOLESALE',
    shortDescription:
      'Blackberry branded 18-litre water jars for retailers and water distributors.',
    fullDescription:
      'Wholesale enquiries for Blackberry 18-litre water jars. Contact us for pricing, availability and bulk supply.',
    image: heroImage,
    imageAlt: 'Blackberry 18L water jar',
    packOptions: jar18Pack,
    specifications: jarSpecifications,
    applications: jarApplications,
  },

  {
    id: 'aquafresh-18l',
    category: 'water-jars',
    name: 'Aquafresh 18L Water Jar',
    kicker: '18L WATER JAR WHOLESALE',
    shortDescription:
      'Aquafresh branded 18-litre water jars for wholesale and distribution.',
    fullDescription:
      'Wholesale supply enquiries for Aquafresh 18-litre water jars. Contact Venkatesh Enterprises for bulk orders.',
    image: heroImage,
    imageAlt: 'Aquafresh 18L water jar',
    packOptions: jar18Pack,
    specifications: jarSpecifications,
    applications: jarApplications,
  },

  {
    id: 'flowreeda-18l',
    category: 'water-jars',
    name: 'Flowreeda 18L Water Jar',
    kicker: '18L WATER JAR WHOLESALE',
    shortDescription:
      'Flowreeda branded 18-litre water jars for retailers and distributors.',
    fullDescription:
      'Wholesale supply enquiries for Flowreeda 18-litre water jars. Contact us for bulk rates and availability.',
    image: heroImage,
    imageAlt: 'Flowreeda 18L water jar',
    packOptions: jar18Pack,
    specifications: jarSpecifications,
    applications: jarApplications,
  },

  // ----------------------------------------
  // JEETO WATER JARS
  // ----------------------------------------

  {
    id: 'jeeto-7l',
    category: 'jeeto-jars',
    name: 'Jeeto 7L Water Jar',
    kicker: 'JEETO WATER JAR WHOLESALE',
    shortDescription:
      'Jeeto 7-litre water jars for retail stores, distributors and wholesale buyers.',
    fullDescription:
      'Wholesale enquiries for Jeeto 7-litre water jars. Contact Venkatesh Enterprises for stock availability and bulk supply.',
    image: jeeto7LImage,
    imageAlt: 'Jeeto 7 litre water jar',
    packOptions: jeeto7LPack,
    specifications: jeeto7Specifications,
    applications: jarApplications,
  },

  {
    id: 'jeeto-10l',
    category: 'jeeto-jars',
    name: 'Jeeto 10L Water Jar',
    kicker: 'JEETO WATER JAR WHOLESALE',
    shortDescription:
      'Jeeto 10-litre water jars for retailers, distributors and bulk buyers.',
    fullDescription:
      'Wholesale enquiries for Jeeto 10-litre water jars. Contact Venkatesh Enterprises for pricing and bulk supply.',
    image: jeeto10LImage,
    imageAlt: 'Jeeto 10 litre water jar',
    packOptions: jeeto10LPack,
    specifications: jeeto10Specifications,
    applications: jarApplications,
  },
];

// ==========================================
// TRUST STRIP
// ==========================================

export const TRUST_STRIP_ITEMS = [
  {
    title: 'AdBlue Wholesale',
    detail: '10L and 20L buckets for commercial vehicle customers.',
  },
  {
    title: 'Multiple Vehicle Brands',
    detail: 'Mahindra, Tata, Eicher, Ashok Leyland and BharatBenz.',
  },
  {
    title: 'Water Jar Distribution',
    detail: '18L branded jars and Jeeto 7L and 10L jars.',
  },
  {
    title: 'Bulk Enquiries',
    detail: 'Contact us for wholesale rates and availability.',
  },
];

// ==========================================
// QUALITY PILLARS
// ==========================================

export const QUALITY_PILLARS = [
  {
    number: '01',
    title: 'AdBlue for Commercial Vehicles',
    description:
      'Wholesale AdBlue supply for compatible SCR-equipped vehicles, including fleets operating Mahindra, Tata, Eicher, Ashok Leyland and BharatBenz vehicles.',
  },
  {
    number: '02',
    title: 'Multiple Packaging Options',
    description:
      'Choose from convenient 10L and 20L AdBlue buckets according to your business requirements and order quantities.',
  },
  {
    number: '03',
    title: 'Branded Water Jar Supply',
    description:
      'Explore Panara, Blackberry, Aquafresh and Flowreeda 18L jars, along with Jeeto 7L and 10L options.',
  },
  {
    number: '04',
    title: 'Wholesale-Focused Service',
    description:
      'We welcome enquiries from retailers, distributors, transport operators, service centres and bulk buyers.',
  },
];
