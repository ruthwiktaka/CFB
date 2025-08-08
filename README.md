# Call for Blood - Blood Donation Initiative Website

A modern, responsive website for blood donation initiative built with Next.js 15, TypeScript, and TailwindCSS.

## 🩸 About

Call for Blood is a comprehensive platform that connects blood donors with those in need. The website features a clean, modern design with smooth animations and is fully responsive across all devices.

## ✨ Features

### Pages
- **Home Page**: Hero section with CTA, About preview, Gallery preview, FAQ preview, and floating donate button
- **About Us**: Mission, Vision, Journey timeline, Core values, and Impact statistics
- **Gallery**: Event albums with modal/lightbox functionality for viewing images
- **FAQs**: Categorized questions with expandable answers
- **Donate/Find Donor**: Dual functionality with forms for donor registration and donor search
- **Admin Login**: Placeholder login page for administrative access

### Key Components
- **Responsive Navigation**: Mobile-friendly navbar with hamburger menu
- **Hero Section**: Gradient background with animations and statistics
- **Image Gallery**: Modal viewer with navigation and thumbnails
- **Interactive Forms**: Donor registration and recipient search with validation
- **Floating CTA**: Sticky button for quick access to donation page
- **Footer**: Contact information and social links

### Technical Features
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Modern UI**: Clean design with TailwindCSS utility classes
- **Animations**: Smooth transitions and subtle animations
- **Form Validation**: Client-side validation with error handling
- **Mock Data**: Realistic placeholder data for development
- **TypeScript**: Type-safe development with proper interfaces
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd call-for-blood
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
call-for-blood/
├── app/                          # Next.js App Router pages
│   ├── about/page.tsx           # About Us page
│   ├── admin-login/page.tsx     # Admin login page
│   ├── donate/page.tsx          # Donate/Find Donor page
│   ├── faqs/page.tsx            # FAQs page
│   ├── gallery/page.tsx         # Gallery page
│   ├── globals.css              # Global styles and animations
│   ├── layout.tsx               # Root layout with navigation
│   └── page.tsx                 # Home page
├── components/                   # Reusable React components
│   ├── AboutPreview.tsx         # Home page About section
│   ├── AlbumModal.tsx           # Gallery image modal
│   ├── DonorForm.tsx            # Donor registration form
│   ├── FAQPreview.tsx           # Home page FAQ section
│   ├── FloatingCTA.tsx          # Floating donate button
│   ├── Footer.tsx               # Site footer
│   ├── GalleryPreview.tsx       # Home page Gallery section
│   ├── HeroSection.tsx          # Home page hero
│   ├── Navbar.tsx               # Site navigation
│   └── ReceiverForm.tsx         # Donor search form
├── lib/                         # Utilities and data
│   └── mockData.ts              # Mock data for development
└── public/                      # Static assets
```

## 🎨 Design Features

### Color Scheme
- **Primary Red**: `#dc2626` (red-600) - Main brand color
- **Secondary Blue**: `#2563eb` (blue-600) - For receiver/search features
- **Accent Yellow**: `#fbbf24` (yellow-400) - For highlights and CTAs
- **Neutral Grays**: Various shades for text and backgrounds

### Typography
- **Font**: Geist Sans (modern, clean typeface)
- **Hierarchy**: Clear heading structure with consistent spacing
- **Responsive**: Scales appropriately on all screen sizes

### Animations
- **Fade In Up**: Entry animations for sections
- **Hover Effects**: Subtle scaling and shadow changes
- **Loading States**: Spinners and disabled states for forms
- **Smooth Transitions**: 300ms duration for all interactions

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

All components are designed mobile-first and scale up appropriately.

## 🔧 Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **Framer Motion**: Animation library (dependency installed)

## 🎯 Mock Data

The application includes realistic mock data for:
- **Donors**: 5 sample donor profiles with different blood types
- **Events**: 3 blood donation events with images
- **FAQs**: 8 categorized questions and answers
- **Blood Groups**: All standard blood types (A+, A-, B+, B-, AB+, AB-, O+, O-)

## 🌟 Key Features Demonstrated

### Form Handling
- Real-time validation
- Error states and messaging
- Loading states during submission
- Success states with confirmation

### User Experience
- Intuitive navigation
- Clear call-to-action buttons
- Helpful tooltips and descriptions
- Emergency contact information

### Visual Design
- Consistent spacing and typography
- Appropriate use of color and contrast
- Clean, modern aesthetic
- Professional medical theme

## 🚧 Future Enhancements

This is a frontend-only implementation. In a production environment, you would add:

- **Backend API**: User authentication, donor management, request handling
- **Database**: Store donor information, requests, and event data
- **Real-time Notifications**: SMS/email alerts for urgent requests
- **Geolocation**: Location-based donor matching
- **Admin Dashboard**: Full admin panel for managing the platform
- **Payment Integration**: For donations and platform support
- **Advanced Search**: Filters for donor search (location, availability, etc.)

## 📄 License

This project is for demonstration purposes. In a real implementation, ensure compliance with healthcare data regulations (HIPAA, GDPR, etc.).

## 🤝 Contributing

This is a demo project showcasing modern web development practices for a blood donation platform.

---

**Built with ❤️ for humanity** - Every donation counts, every life matters.

## 📊 Dashboards Implementation Plan

This section describes the agreed frontend-only plan for the three dashboards (Donor, Receiver, Admin). It mirrors `dashboard.md` so everything is discoverable from the README.

### Scope & Assumptions
- Single login with role detection → user routes to the correct dashboard
- Map sections use a placeholder (no live maps yet)
- Receiver scope excludes: hospital integration, thank-you messages, request templates
- No offline mode; fully responsive across devices

### Implementation Order
1. Phase 1 (Week 1): Core dashboard shell, routing, shared components
2. Phase 2 (Week 2): Donor dashboard (core + extras)
3. Phase 3 (Week 3): Receiver dashboard (core + approved extras)
4. Phase 4 (Weeks 4–5): Admin dashboard (analytics + management tools)
5. Phase 5 (Week 6): Responsiveness, demo data polish, QA

### Files & Routes To Add
```
app/
  dashboard/
    layout.tsx                # shared dashboard layout
    donor/
      page.tsx               # overview
      donations/page.tsx     # donation history
      requests/page.tsx      # manage requests
      profile/page.tsx       # profile & availability
    receiver/
      page.tsx               # overview
      requests/page.tsx      # my requests
      donors/page.tsx        # find donors
      history/page.tsx       # received donations
    admin/
      page.tsx               # overview
      donors/page.tsx        # donor management
      receivers/page.tsx     # receiver management
      content/page.tsx       # modal templates
      notifications/page.tsx # toast management
      analytics/page.tsx     # statistics and charts

components/
  dashboard/
    DashboardLayout.tsx
    Sidebar.tsx
    Topbar.tsx
    StatsCard.tsx
    EmptyState.tsx
    LoadingSkeleton.tsx
    charts/...   tables/...   modals/...
```

### Donor Dashboard
- Overview: stats (total donations, requests received, next eligible date, impact score), quick actions, recent activity
- Donations: animated counter, monthly chart, milestones (5/10/25/50+)
- Requests: popup with details, tabbed list (Pending/Accepted/Completed/Declined), accept/decline + note
- History: timeline, filters (date range, blood type), export (mock)
- Next eligible date: 56-day countdown (mock), health tips, schedule (UI only)
- Impact: lives-saved counter (mock), progress ring, share (mock)
- Health reminders: tips carousel, appointment calendar (UI), notification center (UI)
- Badges: badge grid, progress to next badge, certificate download (mock)
- Emergency alerts: high-priority list, nearby on placeholder map, "I can help" (UI)
- Profile: edit info, availability toggle + calendar, privacy (UI)
- Request management: inbox list, quick reply chips, response rate (mock)

### Receiver Dashboard
- Overview: active requests, emergency request CTA, nearby donors count
- Request form: multi-step (blood type, urgency, location, medical details), medical records upload preview, status tracking
- Map (15 km): placeholder circle, donor markers (mock), filters (blood type, availability, rating)
- Donor discovery: donor cards (rating, last donation), request per donor, bulk request (UI)
- Reviews: post-donation review modal (stars + comments), history
- Tracking: pipeline (Requested → Accepted → Scheduled → Completed) + timeline per request
- Multiple requests: table with filters/sorting, emergency vs planned badges
- Emergency vs planned: toggle and visual priority indicators
- Family profiles: profile switcher (UI), shared history
- Donation history: received donations log
- Medical records: library of uploaded files (mock), upload UI (no backend)

### Admin Dashboard
- Stats overview: KPI cards (users, donations, success rate, active requests), charts (donations over time, blood group mix, outcomes), mock live ticker
- Donor management: filters (active, blood group, recent donation days, rating), sortable table, profile drawer
- Receiver management: filters (asked-for-donation, success status, activity), table, request history drawer
- Modal templates: gallery, add template (upload UI + meta), toggle visibility, scheduling (UI)
- Toasts: create multiple, set duration, active/expired tabs, delete on completion
- WhatsApp (placeholder): status card, message templates list (read-only), mock send preview
- Extras: realtime mock metrics, heatmap (placeholder), blood type availability chart, bulk messaging UI, verification queue UI, content tools (gallery/FAQ/stories) UI

### Responsive Requirements
- Mobile-first; collapsible sidebar + sticky topbar
- Touch-friendly controls; cards stack on small screens
- Breakpoints: 320–768 (mobile), 768–1024 (tablet), 1024+ (desktop)

### Design System
- Colors: red primary + neutral backgrounds (good contrast)
- Typography: clear hierarchy and large targets
- Components: unified buttons, forms, tables, charts, modals
- States: loading skeletons, empty states, error toasts

### Mock Data Needed
- Users (donors/receivers/admin with roles)
- Donations (dates, locations, types, outcomes)
- Requests (status, timestamps, urgency, relations)
- Locations (mock coordinates)
- Analytics aggregates for charts
- Content (templates, notifications, gallery items)

### Timeline (Checklist)
- Week 1: routing, layout, base components, role redirects
- Week 2: donor overview, history, requests, profile
- Week 3: receiver overview, request flow, map placeholder, reviews, medical records UI
- Weeks 4–5: admin analytics, donor/receiver management, templates, toasts, WhatsApp placeholder
- Week 6: responsiveness, UX polish, mock data finalization, demo walkthrough

> For a standalone version of this plan, see `dashboard.md` in the project root.