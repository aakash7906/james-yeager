export type ServiceCategory =
  | 'All'
  | 'Kitchen'
  | 'Bath'
  | 'Flooring & Tile'
  | 'Outdoor'
  | 'Stone & Masonry'

export interface ServiceOption {
  id: string
  label: string
  description: string
}

export interface ServiceItem {
  slug: string
  title: string
  shortTitle: string
  category: Exclude<ServiceCategory, 'All'>
  tag: string
  headline: string
  summary: string
  description: string[]
  highlights: string[]
  options: ServiceOption[]
  heroImage: string
  gallery: string[]
  serviceAreaNote: string
}

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ServiceCategory, 'All'>
  badge: string
  location: string
  summary: string
  image: string
  serviceSlug: string
  rating: string
  reviewLabel: string
}

export interface FaqItem {
  id: string
  group: 'Free Estimates & Getting Started' | 'About Our Work' | 'Planning Your Project'
  question: string
  answer: string
}

export interface EstimateFormData {
  name: string
  phone: string
  email: string
  projectType: string
  selectedOptions: string[]
  city: string
  timeline: string
  vision: string
  photoNames: string[]
}
