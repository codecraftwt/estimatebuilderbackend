/**
 * FEATURE LIBRARY SEED DATA
 * -------------------------
 * baseHours = single-platform, single-developer hours at each complexity tier.
 * These are realistic mid-market agency estimates - adjust to match your own
 * team's velocity once you have real completed-project data (Phase 3: estimateHistory).
 *
 * complexity guide:
 *   low    = standard implementation, well-known pattern, minimal edge cases
 *   medium = some custom logic, a few integration points or edge cases
 *   high   = complex business logic, heavy third-party integration, or novel UX
 */

const featureLibrary = [
  // ===== AUTH =====
  { featureName: "Email/Password Signup & Login", category: "Auth", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["auth", "core"] },
  { featureName: "Social Login (Google/Apple/Facebook)", category: "Auth", baseHours: { low: 6, medium: 12, high: 20 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["auth"] },
  { featureName: "Forgot Password / Reset Flow", category: "Auth", baseHours: { low: 4, medium: 8, high: 12 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["auth"] },
  { featureName: "Two-Factor Authentication (2FA)", category: "Auth", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["auth", "security"] },
  { featureName: "Role-Based Access Control (RBAC)", category: "Auth", baseHours: { low: 12, medium: 24, high: 40 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["auth", "security"] },
  { featureName: "Biometric Login (Face ID/Fingerprint)", category: "Auth", baseHours: { low: 8, medium: 14, high: 20 }, primaryRole: "mid", appliesTo: ["mobile"], tags: ["auth"] },

  // ===== PAYMENTS =====
  { featureName: "Stripe/PayPal Checkout Integration", category: "Payments", baseHours: { low: 12, medium: 20, high: 34 }, primaryRole: "senior", appliesTo: ["mobile", "web", "website"], tags: ["payments"] },
  { featureName: "Subscription Billing (recurring)", category: "Payments", baseHours: { low: 18, medium: 30, high: 48 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["payments"] },
  { featureName: "In-App Purchases (iOS/Android)", category: "Payments", baseHours: { low: 16, medium: 26, high: 40 }, primaryRole: "senior", appliesTo: ["mobile"], tags: ["payments"] },
  { featureName: "Invoicing & Receipts", category: "Payments", baseHours: { low: 8, medium: 16, high: 26 }, primaryRole: "mid", appliesTo: ["web", "website"], tags: ["payments"] },
  { featureName: "Multi-Currency Support", category: "Payments", baseHours: { low: 6, medium: 14, high: 24 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["payments"] },
  { featureName: "Wallet / Store Credit System", category: "Payments", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["payments"] },

  // ===== CHAT / MESSAGING =====
  { featureName: "Real-Time 1-on-1 Chat", category: "Chat", baseHours: { low: 16, medium: 28, high: 44 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["chat", "realtime"] },
  { featureName: "Group Chat / Channels", category: "Chat", baseHours: { low: 22, medium: 36, high: 56 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["chat", "realtime"] },
  { featureName: "In-App Video/Voice Calls", category: "Chat", baseHours: { low: 24, medium: 40, high: 64 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["chat", "realtime"] },
  { featureName: "AI Chatbot / Support Widget", category: "Chat", baseHours: { low: 12, medium: 22, high: 38 }, primaryRole: "senior", appliesTo: ["web", "website"], tags: ["chat", "ai"] },

  // ===== NOTIFICATIONS =====
  { featureName: "Push Notifications", category: "Notifications", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["notifications"] },
  { featureName: "Email Notifications (transactional)", category: "Notifications", baseHours: { low: 6, medium: 12, high: 18 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["notifications"] },
  { featureName: "SMS Notifications", category: "Notifications", baseHours: { low: 6, medium: 10, high: 16 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["notifications"] },
  { featureName: "In-App Notification Center", category: "Notifications", baseHours: { low: 8, medium: 16, high: 24 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["notifications"] },

  // ===== ADMIN PANEL =====
  { featureName: "Admin Dashboard (basic CRUD)", category: "Admin Panel", baseHours: { low: 16, medium: 28, high: 44 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["admin"] },
  { featureName: "User Management (admin)", category: "Admin Panel", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["admin"] },
  { featureName: "Content Moderation Tools", category: "Admin Panel", baseHours: { low: 12, medium: 22, high: 34 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["admin"] },
  { featureName: "Audit Logs", category: "Admin Panel", baseHours: { low: 8, medium: 16, high: 24 }, primaryRole: "mid", appliesTo: ["web"], tags: ["admin"] },

  // ===== CONTENT MANAGEMENT =====
  { featureName: "Blog / Article CMS", category: "Content Management", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "mid", appliesTo: ["web", "website"], tags: ["cms"] },
  { featureName: "Rich Text Editor Integration", category: "Content Management", baseHours: { low: 6, medium: 12, high: 20 }, primaryRole: "mid", appliesTo: ["web", "website"], tags: ["cms"] },
  { featureName: "Multi-Language / i18n Support", category: "Content Management", baseHours: { low: 12, medium: 22, high: 36 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["cms"] },
  { featureName: "Page Builder (drag & drop)", category: "Content Management", baseHours: { low: 30, medium: 50, high: 80 }, primaryRole: "senior", appliesTo: ["web"], tags: ["cms"] },

  // ===== SEARCH =====
  { featureName: "Basic Search (keyword)", category: "Search", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["search"] },
  { featureName: "Advanced Search + Filters", category: "Search", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["search"] },
  { featureName: "Elasticsearch/Algolia Integration", category: "Search", baseHours: { low: 16, medium: 28, high: 42 }, primaryRole: "senior", appliesTo: ["web"], tags: ["search"] },
  { featureName: "AI-Powered Semantic Search", category: "Search", baseHours: { low: 20, medium: 34, high: 54 }, primaryRole: "senior", appliesTo: ["web"], tags: ["search", "ai"] },

  // ===== MEDIA / UPLOAD =====
  { featureName: "Image Upload & Storage", category: "Media/Upload", baseHours: { low: 6, medium: 12, high: 18 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["media"] },
  { featureName: "Video Upload & Streaming", category: "Media/Upload", baseHours: { low: 16, medium: 28, high: 46 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["media"] },
  { featureName: "Image Editing/Cropping Tool", category: "Media/Upload", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["media"] },
  { featureName: "File/Document Upload & Management", category: "Media/Upload", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["media"] },

  // ===== SOCIAL FEATURES =====
  { featureName: "User Profiles", category: "Social Features", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["social"] },
  { featureName: "Follow/Friend System", category: "Social Features", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["social"] },
  { featureName: "Likes / Comments / Reactions", category: "Social Features", baseHours: { low: 8, medium: 16, high: 24 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["social"] },
  { featureName: "Activity Feed", category: "Social Features", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["social"] },
  { featureName: "Social Sharing (share to platforms)", category: "Social Features", baseHours: { low: 4, medium: 8, high: 12 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["social"] },

  // ===== BOOKING / SCHEDULING =====
  { featureName: "Calendar / Availability System", category: "Booking/Scheduling", baseHours: { low: 16, medium: 28, high: 44 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["booking"] },
  { featureName: "Appointment Booking Flow", category: "Booking/Scheduling", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["booking"] },
  { featureName: "Reminders / Calendar Sync (Google/Outlook)", category: "Booking/Scheduling", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["booking"] },

  // ===== ANALYTICS / REPORTING =====
  { featureName: "Analytics Dashboard (charts/graphs)", category: "Analytics/Reporting", baseHours: { low: 14, medium: 26, high: 42 }, primaryRole: "senior", appliesTo: ["web"], tags: ["analytics"] },
  { featureName: "Export Reports (PDF/CSV)", category: "Analytics/Reporting", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["web"], tags: ["analytics"] },
  { featureName: "Google Analytics / Mixpanel Integration", category: "Analytics/Reporting", baseHours: { low: 4, medium: 8, high: 14 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["analytics"] },

  // ===== THIRD-PARTY INTEGRATION =====
  { featureName: "Generic REST API Integration", category: "Third-Party Integration", baseHours: { low: 8, medium: 16, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["integration"] },
  { featureName: "Maps Integration (Google Maps/Mapbox)", category: "Third-Party Integration", baseHours: { low: 8, medium: 16, high: 26 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["integration"] },
  { featureName: "CRM Integration (Salesforce/HubSpot)", category: "Third-Party Integration", baseHours: { low: 12, medium: 22, high: 36 }, primaryRole: "senior", appliesTo: ["web"], tags: ["integration"] },
  { featureName: "AI/LLM API Integration (OpenAI/Claude)", category: "Third-Party Integration", baseHours: { low: 10, medium: 20, high: 34 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["integration", "ai"] },

  // ===== UI/UX DESIGN =====
  { featureName: "UI/UX Design (per screen, avg)", category: "UI/UX Design", baseHours: { low: 3, medium: 6, high: 10 }, primaryRole: "designer", appliesTo: ["mobile", "web", "website"], tags: ["design"] },
  { featureName: "Design System / Component Library", category: "UI/UX Design", baseHours: { low: 20, medium: 36, high: 56 }, primaryRole: "designer", appliesTo: ["mobile", "web"], tags: ["design"] },
  { featureName: "Responsive Design Pass", category: "UI/UX Design", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["web", "website"], tags: ["design"] },
  { featureName: "Dark Mode Support", category: "UI/UX Design", baseHours: { low: 6, medium: 12, high: 18 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["design"] },

  // ===== DEVOPS / INFRASTRUCTURE =====
  { featureName: "CI/CD Pipeline Setup", category: "DevOps/Infrastructure", baseHours: { low: 6, medium: 12, high: 20 }, primaryRole: "senior", appliesTo: ["mobile", "web"], tags: ["devops"] },
  { featureName: "Cloud Infra Setup (AWS/GCP/Azure)", category: "DevOps/Infrastructure", baseHours: { low: 10, medium: 20, high: 36 }, primaryRole: "senior", appliesTo: ["web"], tags: ["devops"] },
  { featureName: "App Store / Play Store Submission", category: "DevOps/Infrastructure", baseHours: { low: 4, medium: 8, high: 14 }, primaryRole: "mid", appliesTo: ["mobile"], tags: ["devops"] },

  // ===== TESTING / QA =====
  { featureName: "Unit Testing (per module, avg)", category: "Testing/QA", baseHours: { low: 4, medium: 8, high: 14 }, primaryRole: "qa", appliesTo: ["mobile", "web", "website"], tags: ["qa"] },
  { featureName: "End-to-End QA Pass (full app)", category: "Testing/QA", baseHours: { low: 12, medium: 24, high: 40 }, primaryRole: "qa", appliesTo: ["mobile", "web", "website"], tags: ["qa"] },
  { featureName: "Cross-Browser/Device Testing", category: "Testing/QA", baseHours: { low: 8, medium: 16, high: 26 }, primaryRole: "qa", appliesTo: ["mobile", "web", "website"], tags: ["qa"] },

  // ===== ECOMMERCE-SPECIFIC (very common request) =====
  { featureName: "Product Catalog / Listings", category: "Other", baseHours: { low: 12, medium: 20, high: 32 }, primaryRole: "mid", appliesTo: ["web", "website"], tags: ["ecommerce"] },
  { featureName: "Shopping Cart & Checkout Flow", category: "Other", baseHours: { low: 16, medium: 28, high: 44 }, primaryRole: "senior", appliesTo: ["mobile", "web", "website"], tags: ["ecommerce"] },
  { featureName: "Order Tracking / Management", category: "Other", baseHours: { low: 10, medium: 18, high: 28 }, primaryRole: "mid", appliesTo: ["mobile", "web"], tags: ["ecommerce"] },
  { featureName: "Inventory Management", category: "Other", baseHours: { low: 14, medium: 24, high: 38 }, primaryRole: "senior", appliesTo: ["web"], tags: ["ecommerce"] },
  { featureName: "Product Reviews & Ratings", category: "Other", baseHours: { low: 8, medium: 14, high: 22 }, primaryRole: "mid", appliesTo: ["mobile", "web", "website"], tags: ["ecommerce"] },
];

export default featureLibrary;
