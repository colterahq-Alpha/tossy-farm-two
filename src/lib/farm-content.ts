import {
  Award,
  Briefcase,
  Building,
  Factory,
  GraduationCap,
  HandCoins,
  Handshake,
  Landmark,
  Layers,
  Recycle,
  ShieldCheck,
  Sprout,
  Store,
  Tractor,
  TrendingUp,
  Truck,
  UserRound,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import {
  CassavaIcon,
  CatfishIcon,
  GoatIcon,
  GrasscutterIcon,
  HenIcon,
  LeafyGreensIcon,
  ManureIcon,
  PigIcon,
  SnailIcon,
  type FarmIcon,
} from "@/components/farm-icons";

// All copy on the site comes from the Tossy Farms company write-up. Edit wording here, not in the views.

export const SITE = {
  name: "Tossy Farms",
  tagline: "Rooted in Nature. Growing for Tomorrow.",
  strapline: "Where Sustainable Farming Meets Community",
  promise: "Growing Food. Creating Value. Empowering Communities.",
  motto: "Healthy Food. Healthy Land. Healthy Community.",
} as const;

// TODO: the write-up leaves these blank ("-"). Fill in once the farm confirms them; views show "—" while null.
export const CONTACT: {
  phone: string | null;
  email: string | null;
  location: string | null;
  social: string | null;
} = {
  phone: null,
  email: null,
  location: null,
  social: null,
};

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Training", href: "/training" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

export type FarmImage = { src: string; alt: string };

export type Operation = {
  slug: string;
  letter: string;
  title: string;
  summary: string;
  items: string[];
  icon: FarmIcon;
  /** Real farm photos. Empty until the farm sends photos for this operation. */
  images: FarmImage[];
};

export const OPERATIONS: Operation[] = [
  {
    slug: "piggery",
    letter: "A",
    title: "Piggery",
    summary: "We produce and supply pigs at different stages of growth.",
    items: ["Piglets", "Weaners", "Growers", "Mature pigs"],
    icon: PigIcon,
    images: [
      { src: "/farm/sow-nursing-piglets.jpeg", alt: "A sow nursing her piglets in a pen at Tossy Farms" },
      { src: "/farm/weaners-group-2.jpeg", alt: "A group of weaners in their pen" },
      { src: "/farm/pig-portrait.jpeg", alt: "A grower pig in its pen" },
      { src: "/farm/sow-in-pig-house.jpeg", alt: "A sow inside the covered pig house" },
    ],
  },
  {
    slug: "poultry",
    letter: "B",
    title: "Poultry",
    summary: "Our poultry operations cover broilers, turkeys, layers and table eggs.",
    items: ["Broilers", "Turkeys", "Layers and table eggs"],
    icon: HenIcon,
    images: [],
  },
  {
    slug: "fish-farming",
    letter: "C",
    title: "Fish Farming",
    summary: "Catfish production and supply.",
    items: ["Catfish production and supply"],
    icon: CatfishIcon,
    images: [],
  },
  {
    slug: "grasscutter-farming",
    letter: "D",
    title: "Grasscutter Farming",
    summary: "Grasscutters for breeding and consumption.",
    items: ["Grasscutters for breeding", "Grasscutters for consumption"],
    icon: GrasscutterIcon,
    images: [],
  },
  {
    slug: "goat-farming",
    letter: "E",
    title: "Goat Farming",
    summary: "Native, Hausa and hybrid goats.",
    items: ["Native goats", "Hausa goats", "Hybrid goats"],
    icon: GoatIcon,
    images: [],
  },
  {
    slug: "snail-farming",
    letter: "F",
    title: "Snail Farming",
    summary: "African Giant Snails for consumption and breeding.",
    items: ["African Giant Snails for consumption", "African Giant Snails for breeding"],
    icon: SnailIcon,
    images: [],
  },
  {
    slug: "crop-production",
    letter: "G",
    title: "Crop Production",
    summary: "We cultivate selected food crops.",
    items: ["Improved cassava varieties", "Plantain", "Banana", "Potatoes"],
    icon: CassavaIcon,
    images: [],
  },
  {
    slug: "vegetable-production",
    letter: "H",
    title: "Vegetable Production",
    summary: "Our vegetable farming operations focus on fresh produce.",
    items: ["Waterleaf", "Ugu (fluted pumpkin leaves)", "Other seasonal vegetables"],
    icon: LeafyGreensIcon,
    images: [],
  },
  {
    slug: "organic-manure",
    letter: "I",
    title: "Organic Manure Production",
    summary:
      "We produce organic manure from farm-based resources to support soil fertility, improve agricultural productivity and encourage sustainable crop cultivation.",
    items: ["Supports soil fertility", "Improves agricultural productivity", "Encourages sustainable crop cultivation"],
    icon: ManureIcon,
    images: [],
  },
];

export type Pillar = { title: string; description: string; icon: LucideIcon };

export const MODEL_STEPS: Pillar[] = [
  {
    title: "Sustainable Production",
    description: "Livestock, poultry, fish, crops and vegetables.",
    icon: Sprout,
  },
  {
    title: "Resource Utilisation",
    description:
      "Productive use of farm resources and agricultural by-products, including organic manure production.",
    icon: Recycle,
  },
  {
    title: "Processing and Value Addition",
    description:
      "Opportunities to process, preserve, package and improve the commercial value of agricultural products.",
    icon: Factory,
  },
  {
    title: "Marketing and Distribution",
    description:
      "Connecting farm products with households, retailers, wholesalers, food vendors and institutional customers.",
    icon: Truck,
  },
  {
    title: "Training and Empowerment",
    description:
      "Building agricultural capacity and encouraging individuals and organisations to participate in agribusiness.",
    icon: GraduationCap,
  },
];

export const WHY_CHOOSE: Pillar[] = [
  {
    title: "Diversified Operations",
    description: "Multiple agricultural activities serving different segments of the food and farming markets.",
    icon: Layers,
  },
  {
    title: "Commitment to Quality",
    description: "Focused on producing quality livestock, fish and agricultural products.",
    icon: Award,
  },
  {
    title: "Sustainable Farming",
    description: "Promoting responsible agricultural practices and the productive use of natural resources.",
    icon: Sprout,
  },
  {
    title: "Experienced Management",
    description: "Managed by agricultural professionals and experienced farm personnel.",
    icon: ShieldCheck,
  },
  {
    title: "Integrated Operations",
    description: "Creating efficiencies across production, resource utilisation, processing and distribution.",
    icon: Tractor,
  },
  {
    title: "Community Empowerment",
    description: "Providing training, employment and opportunities for agricultural participation.",
    icon: Users,
  },
  {
    title: "Commercial Sustainability",
    description: "Building a viable agribusiness that creates value and delivers sustainable returns to shareholders.",
    icon: TrendingUp,
  },
];

export const TRAINING_AUDIENCES: Pillar[] = [
  {
    title: "Aspiring agripreneurs",
    description: "Individuals interested in starting agricultural businesses.",
    icon: UserRound,
  },
  {
    title: "Existing farmers",
    description: "Existing farmers seeking to improve their farming methods.",
    icon: Tractor,
  },
  {
    title: "Young people",
    description: "Young people interested in agribusiness and self-employment.",
    icon: GraduationCap,
  },
  {
    title: "Corporates and institutions",
    description: "Corporate organisations and institutions.",
    icon: Building,
  },
  {
    title: "Groups and cooperatives",
    description: "Groups and cooperatives interested in agricultural enterprise development.",
    icon: UsersRound,
  },
];

export const PARTNER_TYPES: Pillar[] = [
  {
    title: "Private investors",
    description: "Private investors interested in agriculture and food production.",
    icon: HandCoins,
  },
  {
    title: "Development institutions",
    description: "Agricultural development institutions and funding organisations.",
    icon: Landmark,
  },
  {
    title: "Corporate organisations",
    description: "Corporate organisations seeking agricultural partnerships and training.",
    icon: Briefcase,
  },
  {
    title: "Processors and buyers",
    description: "Food processors, distributors and wholesale buyers.",
    icon: Store,
  },
  {
    title: "Farmers and cooperatives",
    description: "Farmers, cooperatives and agricultural entrepreneurs.",
    icon: Handshake,
  },
  {
    title: "Individuals",
    description: "Individuals interested in livestock production and agribusiness development.",
    icon: Users,
  },
];

export const GROWTH_STRATEGY: string[] = [
  "Expanding production capacity",
  "Strengthening processing and distribution networks",
  "Introducing improved farming technologies",
  "Developing commercially sustainable agricultural value chains",
];

export const CUSTOMER_SEGMENTS: string[] = [
  "Households",
  "Retailers",
  "Food businesses",
  "Farmers",
  "Institutional customers",
];

/** Gallery strip. Most photos carry a date stamp bottom-left; FarmPhoto crops it out. */
export const GALLERY: FarmImage[] = [
  { src: "/farm/pig-portrait.jpeg", alt: "A grower pig at Tossy Farms" },
  { src: "/farm/sow-nursing-piglets.jpeg", alt: "A sow nursing her piglets" },
  { src: "/farm/pigs-outdoor-pen-1.jpeg", alt: "Pigs in the outdoor pen" },
  { src: "/farm/weaners-group-1.jpeg", alt: "Weaners gathered in their pen" },
  { src: "/farm/sow-in-pig-house.jpeg", alt: "A sow in the covered pig house" },
  { src: "/farm/pig-house-exterior-1.jpeg", alt: "The covered pig house at Tossy Farms" },
  { src: "/farm/sow-with-piglets-2.jpeg", alt: "A sow with her piglets" },
  { src: "/farm/pigs-pair-sunlit.jpeg", alt: "Two pigs in a sunlit pen" },
];
