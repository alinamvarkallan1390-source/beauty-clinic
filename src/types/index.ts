export type UserRole = "admin" | "doctor" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  image: string;
  experience: number;
  credentials: string[];
  honors: string[];
  certificates: string[];
  clinicIntro: string;
  socialLinks?: SocialLink[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  beforeAfter: { before: string; after: string; caption?: string }[];
  benefits: string[];
  drawbacks: string[];
  duration: string;
  priceRange: string;
  category: string;
  faqs: { question: string; answer: string }[];
  featured?: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: "service" | "article" | "gallery";
  description?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: "image" | "video" | "before-after";
  category: string;
  src: string;
  beforeSrc?: string;
  afterSrc?: string;
  thumbnail?: string;
  description?: string;
  createdAt: string;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export interface Appointment {
  id: string;
  doctorId: string;
  serviceId: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  date: string;
  time: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon?: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  logo: string;
  phone: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  email: string;
  address: string;
  workingHours: string;
  mapEmbed: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
