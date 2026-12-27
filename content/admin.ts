import {
  BarChart3,
  Building2,
  CheckCircle2,
  Clock3,
  FileQuestion,
  FileText,
  Globe2,
  Images,
  LayoutDashboard,
  Mail,
  Newspaper,
  Search,
  Settings,
  ShieldCheck,
  Star,
  TrendingUp,
  Users
} from "lucide-react";

export const adminNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Pages", icon: FileText },
  { href: "/admin/insurance-categories", label: "Insurance Categories", icon: ShieldCheck },
  { href: "/admin/insurance-companies", label: "Insurance Companies", icon: Building2 },
  { href: "/admin/plans", label: "Plans", icon: BarChart3 },
  { href: "/admin/blogs", label: "Blogs", icon: Newspaper },
  { href: "/admin/categories", label: "Blog Categories", icon: Globe2 },
  { href: "/admin/faqs", label: "FAQs", icon: FileQuestion },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/media", label: "Media Library", icon: Images },
  { href: "/admin/seo", label: "SEO Settings", icon: Search },
  { href: "/admin/settings", label: "Website Settings", icon: Settings }
];

export const dashboardMetrics = [
  { label: "Total Leads", value: "128", detail: "24 new this month", icon: Users, tone: "blue" },
  { label: "Today's Leads", value: "7", detail: "3 pending callbacks", icon: Clock3, tone: "green" },
  { label: "Published Pages", value: "13", detail: "All public routes covered", icon: CheckCircle2, tone: "blue" },
  { label: "SEO Health", value: "91%", detail: "Meta fields mostly complete", icon: TrendingUp, tone: "green" }
];

export const recentLeads = [
  { name: "Amit Sharma", mobile: "+91 98765 43210", type: "Health Insurance", status: "New", date: "10 Jun 2026" },
  { name: "Priya Nair", mobile: "+91 91234 56780", type: "Term Insurance", status: "Contacted", date: "10 Jun 2026" },
  { name: "Rohit Verma", mobile: "+91 99887 76655", type: "Motor Insurance", status: "New", date: "09 Jun 2026" },
  { name: "Neha Kapoor", mobile: "+91 90000 11122", type: "Travel Insurance", status: "Closed", date: "08 Jun 2026" }
];

export const cmsQueue = [
  { item: "Health Insurance Guide", type: "Page", status: "Published", owner: "Admin" },
  { item: "Cashless Claims Explained", type: "Blog", status: "Draft", owner: "Editor" },
  { item: "Claim Assistance FAQ", type: "FAQ", status: "Published", owner: "Admin" },
  { item: "Footer Contact Details", type: "Setting", status: "Needs Review", owner: "Admin" }
];

export const adminModules = {
  pages: {
    eyebrow: "CMS",
    title: "Pages",
    description: "Manage public page titles, sections, cards, buttons, images, FAQs, and SEO fields.",
    action: "New Page",
    columns: ["Page", "Slug", "Status", "Sections", "Updated"],
    rows: [
      ["Home", "/", "Published", "5", "Today"],
      ["About Us", "/about", "Published", "3", "Today"],
      ["Compare Plans", "/compare-plans", "Draft", "4", "Yesterday"],
      ["Claim Assistance", "/claim-assistance", "Published", "3", "Yesterday"]
    ]
  },
  insuranceCategories: {
    eyebrow: "Insurance",
    title: "Insurance Categories",
    description: "Control category landing content, summaries, icons, FAQ links, and publishing status.",
    action: "New Category",
    columns: ["Category", "Slug", "Plans", "Status", "Updated"],
    rows: [
      ["Health Insurance", "health-insurance", "12", "Published", "Today"],
      ["Term Life Insurance", "term-life-insurance", "8", "Published", "Today"],
      ["Motor Insurance", "motor-insurance", "10", "Published", "Yesterday"],
      ["Travel Insurance", "travel-insurance", "6", "Draft", "Yesterday"]
    ]
  },
  companies: {
    eyebrow: "Insurance",
    title: "Insurance Companies",
    description: "Manage insurer profiles, logos, website links, categories, and plan relationships.",
    action: "New Company",
    columns: ["Company", "Category", "Plans", "Status", "Logo"],
    rows: [
      ["Care Health", "Health Insurance", "4", "Published", "Uploaded"],
      ["HDFC Life", "Term Life Insurance", "3", "Published", "Uploaded"],
      ["ICICI Lombard", "Motor Insurance", "5", "Published", "Missing"],
      ["Tata AIG", "Travel Insurance", "2", "Draft", "Uploaded"]
    ]
  },
  plans: {
    eyebrow: "Plans",
    title: "Insurance Plans",
    description: "Create comparison-ready plan records with benefits, features, exclusions, and premium notes.",
    action: "New Plan",
    columns: ["Plan", "Category", "Company", "Status", "Updated"],
    rows: [
      ["Family Health Protect", "Health Insurance", "Care Health", "Published", "Today"],
      ["Pure Term Shield", "Term Life Insurance", "HDFC Life", "Published", "Today"],
      ["Comprehensive Motor Plus", "Motor Insurance", "ICICI Lombard", "Draft", "Yesterday"],
      ["Global Travel Assist", "Travel Insurance", "Tata AIG", "Published", "Yesterday"]
    ]
  },
  blogs: {
    eyebrow: "Content",
    title: "Blogs",
    description: "Write SEO articles, manage categories, cover images, metadata, and publishing status.",
    action: "New Blog",
    columns: ["Title", "Category", "Status", "SEO", "Updated"],
    rows: [
      ["What Is Health Insurance?", "Health Insurance", "Published", "Complete", "Today"],
      ["Cashless Claims Explained", "Claims", "Draft", "Needs Meta", "Today"],
      ["Term Insurance Vs Investment Plans", "Life Insurance", "Published", "Complete", "Yesterday"],
      ["Common Insurance Myths", "Education", "Draft", "Missing OG", "Yesterday"]
    ]
  },
  blogCategories: {
    eyebrow: "Content",
    title: "Blog Categories",
    description: "Organize articles into insurance education clusters for navigation and SEO.",
    action: "New Category",
    columns: ["Category", "Slug", "Posts", "Status", "Updated"],
    rows: [
      ["Health Insurance", "health-insurance", "9", "Published", "Today"],
      ["Life Insurance", "life-insurance", "6", "Published", "Today"],
      ["Claims", "claims", "5", "Published", "Yesterday"],
      ["Insurance Education", "insurance-education", "10", "Published", "Yesterday"]
    ]
  },
  faqs: {
    eyebrow: "Content",
    title: "FAQs",
    description: "Create reusable and page-specific FAQs with controlled ordering.",
    action: "New FAQ",
    columns: ["Question", "Page", "Status", "Order", "Updated"],
    rows: [
      ["What is health insurance?", "Health Insurance", "Published", "1", "Today"],
      ["Why is term insurance important?", "Term Life Insurance", "Published", "1", "Today"],
      ["How do claims work?", "Claim Assistance", "Draft", "2", "Yesterday"],
      ["What documents are needed?", "Motor Insurance", "Published", "3", "Yesterday"]
    ]
  },
  testimonials: {
    eyebrow: "Content",
    title: "Testimonials",
    description: "Manage customer messages, ratings, profile images, and publishing status.",
    action: "New Testimonial",
    columns: ["Customer", "Rating", "Status", "Image", "Updated"],
    rows: [
      ["Sanjay Mehta", "5", "Published", "Uploaded", "Today"],
      ["Anita Rao", "5", "Published", "Uploaded", "Today"],
      ["Vikram Singh", "4", "Draft", "Missing", "Yesterday"],
      ["Kavita Iyer", "5", "Published", "Uploaded", "Yesterday"]
    ]
  },
  leads: {
    eyebrow: "CRM",
    title: "Leads",
    description: "Track inquiries from contact forms, plan pages, and call-to-action buttons.",
    action: "Export Leads",
    columns: ["Name", "Mobile", "Insurance Type", "Status", "Date"],
    rows: recentLeads.map((lead) => [lead.name, lead.mobile, lead.type, lead.status, lead.date])
  },
  media: {
    eyebrow: "Assets",
    title: "Media Library",
    description: "Upload, replace, delete, optimize, and reuse Cloudinary-hosted images.",
    action: "Upload Media",
    columns: ["File", "Type", "Size", "Used In", "Updated"],
    rows: [
      ["home-hero.jpg", "Image", "420 KB", "Home", "Today"],
      ["care-health-logo.png", "Image", "48 KB", "Companies", "Today"],
      ["blog-cover-claims.jpg", "Image", "315 KB", "Blogs", "Yesterday"],
      ["testimonial-avatar.png", "Image", "92 KB", "Testimonials", "Yesterday"]
    ]
  },
  seo: {
    eyebrow: "Search",
    title: "SEO Settings",
    description: "Review metadata, Open Graph, Twitter cards, schema, sitemap, and robots controls.",
    action: "Run SEO Check",
    columns: ["Entity", "Meta", "OG", "Schema", "Status"],
    rows: [
      ["Home", "Complete", "Complete", "Complete", "Published"],
      ["Health Insurance", "Complete", "Missing Image", "Complete", "Published"],
      ["Cashless Claims Explained", "Needs Meta", "Missing", "Missing", "Draft"],
      ["Compare Plans", "Complete", "Complete", "Missing", "Published"]
    ]
  },
  settings: {
    eyebrow: "Configuration",
    title: "Website Settings",
    description: "Manage footer content, contact details, scripts, disclaimer, and global brand settings.",
    action: "Save Settings",
    columns: ["Setting", "Key", "Value", "Status", "Updated"],
    rows: [
      ["Contact Phone", "contact.phone", "+91 00000 00000", "Active", "Today"],
      ["Contact Email", "contact.email", "hello@insurancekendra.in", "Active", "Today"],
      ["Disclaimer", "legal.disclaimer", "Configured", "Active", "Yesterday"],
      ["Footer Text", "footer.description", "Configured", "Active", "Yesterday"]
    ]
  }
};

export const adminQuickActions = [
  { label: "Create Blog", href: "/admin/blogs", icon: Newspaper },
  { label: "Add Plan", href: "/admin/plans", icon: BarChart3 },
  { label: "Review Leads", href: "/admin/leads", icon: Mail },
  { label: "Upload Media", href: "/admin/media", icon: Images }
];
