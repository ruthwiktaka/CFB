# Dashboard Implementation Plan

## Overview
Frontend-only dashboards for Donor, Receiver, and Admin. Single login with role detection routes users to the correct dashboard. Map areas use a placeholder. Receiver scope excludes hospital integration, thank-you messages, and request templates. No offline mode. Site must be responsive.

## Implementation order
- Phase 1 (Week 1): Core dashboard shell, routing, shared components
- Phase 2 (Week 2): Donor dashboard (core + extras)
- Phase 3 (Week 3): Receiver dashboard (core + approved extras)
- Phase 4 (Weeks 4-5): Admin dashboard (analytics + management tools)
- Phase 5 (Week 6): Responsiveness, demo data polish, QA

## File and route structure to add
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
    charts/...
    tables/...
    modals/...
```

## Donor dashboard

### Core
- Overview: stats cards (total donations, requests received, next eligible date, impact score), quick actions, recent activity timeline
- Number of donations: animated counter, monthly chart, milestones (5/10/25/50+)
- Requests from patients: popup modal with details, tabbed list (Pending, Accepted, Completed, Declined), accept or decline with note

### Additional
- Donation history: timeline, filters (date range, blood type), export button (mock only)
- Next eligible date: 56-day countdown from last donation (mock), health tips panel, schedule calendar (UI only)
- Donation impact: lives-saved counter (mock), progress ring, share buttons (mock)
- Health reminders: tips carousel, appointment calendar UI, notification center UI
- Certificates and badges: badge grid, progress to next badge, mock certificate download
- Emergency alerts: high-priority list, nearby emergencies on placeholder map, quick "I can help" action (UI only)
- Profile management: edit profile form, availability toggle and calendar, privacy switches (UI only)
- Request management: inbox-style list, quick reply chips, response rate (mock)

## Receiver dashboard

### Core
- Overview: active requests, quick emergency request CTA, nearby donors count
- Blood request form: multi-step (blood type, urgency, location, medical details), upload medical records (preview only), request status tracking
- Map within 15 km: placeholder map with circle, donor markers (mock), filters (blood type, availability, rating)
- Donor discovery: donor cards with rating, last donation, contact/request buttons; bulk request to multiple donors (UI only)
- Reviews: post-donation review modal (stars and comments), review history

### Additional (approved)
- Request status tracking: pipeline (Requested, Accepted, Scheduled, Completed) and per-request timeline
- Multiple request management: table with filters and sorting, emergency vs planned badges
- Emergency vs planned: toggle during creation, visual priority indicators
- Family profiles: profile switcher (UI only), shared history
- Donation history: received donations log with filters
- Medical records management: library of uploaded files (mock list), upload UI (no backend)

## Admin dashboard

### Core
- Statistics overview: KPI cards (users, donations, success rate, active requests), charts (donations over time, blood group mix, outcomes), mock live ticker
- Donor management: filters (active, blood group, recent donation days, rating), sortable table, row-click drawer for full profile
- Receiver management: filters (asked-for-donation, success status, activity), table, request history drawer
- Modal template control: template gallery, add template (upload UI and meta), toggle visibility, schedule display times (UI only)
- Toast management: create multiple toasts, set duration, active and expired tabs, delete when completed
- WhatsApp integration (placeholder): status card, message templates list (read only), mock send preview

### Additional
- Real-time metrics (auto-refresh mock), geographic heatmap (placeholder map), blood type availability chart
- Bulk messaging UI (no backend), verification queue UI (review medical documents), content tools for gallery/FAQ/stories (UI only)

## Responsive requirements
- Mobile-first; collapsible sidebar and sticky topbar
- Touch-friendly controls; card stacking on small screens
- Breakpoints: 320-768 (mobile), 768-1024 (tablet), 1024+ (desktop)

## Design system
- Colors: red primary and neutral backgrounds with strong contrast
- Typography: clear hierarchy and large touch targets
- Components: unified buttons, forms, tables, charts, modals
- States: loading skeletons, empty states, error toasts

## Mock data needed
- Users (donors, receivers, admin with roles)
- Donations (dates, locations, types, outcomes)
- Requests (status, timestamps, urgency, relations)
- Locations (mock coordinates)
- Analytics aggregates for charts
- Content: templates, notifications, gallery items

## Detailed timeline
- Week 1: routing, layout, base components, role redirects ✅
- Week 2: donor overview, history, requests, profile ✅
- Week 3: receiver overview, request flow, map placeholder, reviews, medical records UI ✅
- Weeks 4-5: admin analytics, donor and receiver management, templates, toasts, WhatsApp placeholder ✅
- Week 6: responsiveness, UX polish, mock data finalization, demo walkthrough ✅

## Notes and future enhancements
- Frontend-only mock flows; no API or persistence
- Accessibility: keyboard and ARIA; readable contrast
- Future: real API, auth, live notifications, file storage, WhatsApp send
