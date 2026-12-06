// =============================================================================
// API Response & Entity Types
// =============================================================================
// Auto-mapped from: https://spider.promiseassets.com/api/documentation
// =============================================================================

// ---------------------------------------------------------------------------
// Generic API Response Wrapper
// ---------------------------------------------------------------------------
export interface ApiResponse<T> {
  status: string;
  message?: string;
  data: T;
}

export interface ApiErrorResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------
export interface LoginRequest {
  phone: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: UserProfile;
}

export interface UserProfile {
  id: number;
  name: string;
  phone: string;
  email?: string;
  image?: string;
}

export interface CheckPhoneRequest {
  phone: string;
}

export interface CheckPhoneResponse {
  status?: string;
  message?: string;
}

export interface GoogleLoginRequest {
  email: string;
  google_id: string;
}

export interface CheckGoogleUserRequest {
  email: string;
}

export interface GoogleNewUserRequest {
  name: string;
  email: string;
  phone?: string;
  google_id: string;
}

export interface RefreshTokenResponse {
  token: string;
}

// ---------------------------------------------------------------------------
// Header Banners
// ---------------------------------------------------------------------------
export interface HeaderBanner {
  id: number;
  title: string;
  slug: string;
  short_description?: string;
  link?: string;
  image: string;
  status?: string;
}

// ---------------------------------------------------------------------------
// Management
// ---------------------------------------------------------------------------
export interface ManagementMember {
  id: number;
  image: string;
  title: string;
  designation: string;
  quote: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  whatsapp?: string;
  status: string;
}

// ---------------------------------------------------------------------------
// About Us
// ---------------------------------------------------------------------------
export interface AboutUs {
  id: number;
  title: string;
  short_title: string;
  description: string;
  mission: string;
  vision: string;
  image: string;
  status: number;
  created_at: string;
  updated_at: string;
}

// ---------------------------------------------------------------------------
// Our Services
// ---------------------------------------------------------------------------
export interface OurService {
  id: number;
  title: string;
  icon: string;
  description: string;
  status: string;
}

// ---------------------------------------------------------------------------
// How It Works
// ---------------------------------------------------------------------------
export interface HowItWorks {
  id: number;
  title: string;
  icon: string;
  description: string;
}

// ---------------------------------------------------------------------------
// FAQs
// ---------------------------------------------------------------------------
export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  status: number | string;
}

// ---------------------------------------------------------------------------
// Choose Services
// ---------------------------------------------------------------------------
export interface ChooseService {
  id: number;
  title: string;
  icon: string;
  description: string;
}

// ---------------------------------------------------------------------------
// Our Values
// ---------------------------------------------------------------------------
export interface OurValue {
  id: number;
  image: string;
  title: string;
  short_description: string;
  status: string;
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
  image: string;
  rating: number;
}

// ---------------------------------------------------------------------------
// Why Choose Us
// ---------------------------------------------------------------------------
export interface WhyChooseUs {
  id: number;
  icon: string;
  counter_value: string;
  title: string;
  short_description: string;
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export interface Project {
  id: number;
  name: string;
  slug: string;
  location: string;
  image: string;
  product_status: string;
  thumbnail?: string;
}

export interface ProjectFeature {
  name: string;
  value?: string;
}

export interface ProjectUnit {
  id: number;
  image: string;
  thumbnail?: string;
  name: string;
  gross_area_sft: number;
  usable_area_sqft: number;
  udl_area: number;
  unit_quantity: number;
  per_unit_amount: number;
  discount: number;
  features: ProjectFeature[];
  image_gallery: string[];
}

export interface ParkingSlot {
  id: number;
  parking_number: number;
  parking_type: string;
  area: number;
  amount: number;
  image: string;
  features: ProjectFeature[];
}

export interface Building {
  id: number;
  building_name: string;
  details: string | null;
  plot_no: string;
  building_area_dec: number;
  building_area_sqft: number;
  building_type: string;
  features: ProjectFeature[];
  future_image: string;
  banner_image: string;
  building_gallery: { id: number; image: string; title?: string }[];
  parking_slots: ParkingSlot[];
  units: ProjectUnit[];
}

export interface ProjectDetail {
  id: number;
  project_name: string;
  project_location: string;
  google_map_link: string;
  project_image: string;
  buildings: Building[];
}

// ---------------------------------------------------------------------------
// Blogs
// ---------------------------------------------------------------------------
export interface BlogSeoContent {
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description?: string;
  card_image?: string;
  banner: string;
  banner_type: "image" | string;
  view_count: number;
  tags: string;
  seo_content?: BlogSeoContent;
  created_at: string;
  updated_at?: string;
}

export interface PaginatedBlogs {
  blogs: Blog[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface BlogSearchParams {
  search?: string;
  per_page?: number;
  page?: number;
}

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
export interface GeneralSettings {
  site_name: string;
  site_email: string;
  site_phone: string;
  site_address: string;
}

export interface LogoSettings {
  site_logo: string;
  site_favicon: string;
}

export interface SeoSettings {
  meta_title: string | null;
  meta_keywords: string | null;
  meta_description: string | null;
}

export interface SocialSettings {
  facebook: string | null;
  twitter: string | null;
  linkedin: string | null;
  instagram: string | null;
  youtube: string | null;
  tiktok: string | null;
}

export interface WebsiteSettings {
  general_settings: GeneralSettings;
  logo_settings: LogoSettings;
  seo_settings: SeoSettings;
  social_settings: SocialSettings;
}

// ---------------------------------------------------------------------------
// Forms
// ---------------------------------------------------------------------------
export interface ConnectExploreRequest {
  name: string;
  number: string;
  email: string;
  message: string;
}

export interface ConnectExploreResponse extends ConnectExploreRequest {
  id: number;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface NewsletterResponse {
  success: boolean;
  message: string;
}

// ---------------------------------------------------------------------------
// Project Plots
// ---------------------------------------------------------------------------
export interface ApiPlot {
  id: number;
  plot_no: string;
  land_area: number;
  price: number;
  image: string;
  banner_image?: string;
  slug: string;
  // Optionals / Fallbacks for mapping to PlotDetail
  name?: string;
  location?: string;
  type?: string;
  size?: string;
  road_size?: string;
  roadSize?: string;
  facing?: string;
  status?: string;
  price_per_sqft?: number;
  pricePerSqft?: number;
  total_price?: number;
  totalPrice?: number;
  description?: string;
  gallery?: string[];
  features?: string[];
  google_map_link?: string;
  googleMapLink?: string;
}

export interface ProjectPlotsData {
  id: number;
  project_name: string;
  project_location: string;
  product_status: string;
  google_map_link: string;
  project_image: string;
  project_slug: string;
  plots: ApiPlot[];
}

// ---------------------------------------------------------------------------
// Plot Details
// ---------------------------------------------------------------------------
export interface PlotProject {
  id: number;
  project_name: string;
  project_location: string;
  product_status: string;
  google_map_link: string;
  project_image: string;
  project_slug: string;
}

export interface PlotDetailsData {
  id: number;
  plot_no: string;
  land_area: number;
  price: number;
  image: string;
  banner_image?: string;
  slug: string;
  project: PlotProject;
  buildings: Building[];
  // Optionals / Fallbacks for mapping to PlotDetail
  name?: string;
  location?: string;
  type?: string;
  size?: string;
  road_size?: string;
  roadSize?: string;
  facing?: string;
  status?: string;
  price_per_sqft?: number;
  pricePerSqft?: number;
  total_price?: number;
  totalPrice?: number;
  description?: string;
  gallery?: string[];
  features?: string[];
  google_map_link?: string;
  googleMapLink?: string;
}

// ---------------------------------------------------------------------------
// Site Visits
// ---------------------------------------------------------------------------
export interface AvailableSlot {
  id: number;
  name: string;
  time: string;
  date: string;
  day_name?: string;
  formatted_date?: string;
  is_custom?: boolean;
}

export interface AvailableSlotsResponse {
  status: string;
  message?: string;
  available_slots?: AvailableSlot[];
  data?: AvailableSlot[];
}

export interface SiteVisitVisitor {
  name: string;
  mobile_number: string;
  is_primary: 0 | 1;
}

export interface BookSiteVisitRequest {
  project_id: number;
  visit_date: string; // YYYY-MM-DD
  slot_name: string;
  time_slot_id?: number | null;
  custom_time?: string | null;
  is_custom_slot: boolean;
  pickup_type: 1 | 2; // 1 = Custom, 2 = Office
  custom_pickup_address?: string | null;
  visitors: SiteVisitVisitor[];
}

export interface BookSiteVisitResponse {
  status: string;
  message: string;
  data?: unknown;
}

// ---------------------------------------------------------------------------
// Careers
// ---------------------------------------------------------------------------
export interface CareerJob {
  id: number;
  title: string;
  slug: string;
  department: string;
  job_type: string;
  location: string;
  experience: string;
  salary_range?: string | null;
  vacancies?: number;
  deadline?: string | null;
  description: string;
  responsibilities: string[];
  requirements: string[];
  sort_order?: number;
  created_at?: string;
}

export interface CareerJobsResponse {
  jobs: CareerJob[];
  departments: string[];
  job_types: string[];
}

export interface CareerSearchParams {
  department?: string;
  type?: string;
  search?: string;
}

export interface CareerApplicationResponse {
  id: number;
  applied_role_title: string;
  status: string;
  created_at: string;
}
