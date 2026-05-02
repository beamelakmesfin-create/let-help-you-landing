# Digital Construct - Agency Website Implementation Plan

## 1. Core Architecture
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (Utility-first)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui (Button, Card, Input, Form, Tabs, Accordion)

## 2. Page Structure & Components
### A. Global Layout
- `src/components/Navbar.tsx`: Responsive navigation with glassmorphism effect.
- `src/components/Footer.tsx`: Professional footer with logo, links, and socials.

### B. Landing Page Sections
- `src/components/Hero.tsx`: High-impact intro with logo, headline, and primary CTA.
- `src/components/ServicesOverview.tsx`: Dual-focus cards for Marketing and Software Development.
- `src/components/MarketingServices.tsx`: Detailed view of SEO, PPC, and Social capabilities.
- `src/components/SoftwareDevelopment.tsx`: Showcase of tech stack, web/mobile development processes.
- `src/components/CaseStudies.tsx`: Interactive grid showcasing recent projects.
- `src/components/Process.tsx`: "The Construction Process" - 4-step workflow.
- `src/components/ContactSection.tsx`: Lead capture form using shadcn/ui.

## 3. Design Tokens
- **Primary Color**: #2563EB (Digital Blue)
- **Secondary Color**: #0F172A (Construct Slate)
- **Typography**: Inter (Sans-serif)
- **Logo**: https://storage.googleapis.com/dala-prod-public-storage/attachments/942d3835-b52c-4970-8a77-d0cd9bafaacc/1777455568507_DC_Logo.png

## 4. Implementation Steps
1. Initialize project structure and global styles.
2. Build core UI components (Navbar, Footer).
3. Implement Hero section with Framer Motion animations.
4. Develop the dual Service sections (Marketing & Software).
5. Add Portfolio/Case Studies and Process sections.
6. Build and validate Contact Form.
7. Perform final responsive check and polish.
