# Design Guidelines: Oil & Gas Job Platform Landing Page

## Design Approach

**Selected Approach:** Professional Industry-Standard with Strict Brand Compliance
- Industry Reference: Drawing from LinkedIn's professional job platform aesthetics + Shell/BP corporate website structure
- Core Principle: Trust, credibility, and professional excellence reflecting the Oil & Gas industry standards
- Color Mandate: Strict adherence to client-provided brand colors - no deviations

## Color System (Client-Mandated)

**Primary Colors:**
- Deep Blue: #00509D (204 100% 31%) - Headers, navigation, primary branding, section backgrounds
- Off-White: #F4F4F9 (240 22% 97%) - Main backgrounds, cards, content containers

**Accent Colors:**
- Energetic Orange: #FF7E00 (30 100% 50%) - Primary CTAs, interactive elements
- Bright Green: #28A745 (134 61% 41%) - Success states, positive indicators
- Muted Yellow: #FFC107 (45 100% 51%) - Warning states, pending status

**Dark Mode:** Not applicable - maintain light professional theme throughout

## Typography

**Font Stack:**
- Primary: 'Inter' via Google Fonts - clean, modern, professional
- Headings: 600-700 weight, tracking tight (-0.02em to -0.01em)
- Body: 400-500 weight, 1.6 line-height for readability
- Sizes: Hero (48-64px), H2 (36-42px), H3 (24-30px), Body (16-18px)

## Layout System

**Spacing Units:** Tailwind primitives - 4, 8, 12, 16, 20, 24, 32 (focus on 8, 16, 24 for consistency)
- Section padding: py-20 lg:py-32
- Container: max-w-7xl mx-auto px-4 lg:px-8
- Component gaps: gap-8 to gap-16
- Card padding: p-6 to p-8

## Required Landing Page Sections

**1. Hero Section (80vh minimum)**
- Large hero image: Oil rig or Angola industrial landscape (right side or background)
- Left-aligned headline showcasing job platform value proposition
- Subheading emphasizing Oil & Gas industry specialization and Angola/South Africa location
- Dual CTAs: Primary "Request Demo" (Orange #FF7E00), Secondary "Learn More" (outlined)
- Trust indicator badge: "Trusted by Leading Oil & Gas Companies in Southern Africa"

**2. Product Showcase (Two-Column)**
- Split layout: Admin Panel features (left) + Mobile App features (right)
- Each side: Screenshot mockup placeholder, 3-4 key features with icons
- Background: Alternating Deep Blue and Off-White sections
- Visual representations using mockup frames

**3. Company Services (Three-Column Grid)**
- Oil & Gas industry services in card format
- Icon + title + description pattern
- Cards: Off-White background, subtle shadow, hover elevation
- Services include: Recruitment Solutions, Workforce Management, Industry Compliance, etc.

**4. Platform Benefits (Asymmetric Layout)**
- Left: Numbered benefits list with icons (Employers)
- Right: Numbered benefits list with icons (Job Seekers)
- Accent color usage: Orange for employer benefits, Green for job seeker benefits

**5. Location & Presence**
- Angola/South Africa emphasis with map visual or location pins
- Geographic coverage statistics
- Office locations and regional presence

**6. Social Proof/Statistics**
- Four-column metrics grid
- Large numbers in Deep Blue, labels in gray
- Stats: Jobs Posted, Active Users, Companies Partnered, Success Rate
- Background: Deep Blue section with white text

**7. How It Works (Timeline/Process)**
- Three-step process visualization
- For Employers: Post → Review → Hire
- For Job Seekers: Browse → Apply → Get Hired
- Connected flow with arrows or lines

**8. Call-to-Action Section**
- Full-width Deep Blue background
- Centered content: compelling headline + Orange CTA button
- Secondary contact information
- Newsletter signup option

**9. Footer (Multi-Column)**
- Five columns: Company Info, Products, Services, Contact, Legal
- Social media links with brand-appropriate icons
- Angola office address and contact details
- Newsletter subscription form
- Copyright and trust badges

## Component Specifications

**Buttons:**
- Primary: Orange (#FF7E00) background, white text, rounded-lg, px-8 py-3
- Secondary: Deep Blue (#00509D) border, transparent bg, Deep Blue text
- On images: Blur backdrop (backdrop-blur-sm bg-white/20)
- No custom hover states - rely on native interactions

**Cards:**
- Background: Off-White (#F4F4F9)
- Border: 1px solid rgba(0,80,157,0.1)
- Rounded: rounded-xl
- Shadow: shadow-md, hover:shadow-lg transition
- Padding: p-6 to p-8

**Navigation:**
- Sticky header with Deep Blue background
- Logo left, menu center, CTA button right
- Mobile: Hamburger menu with smooth slide-in
- Transparent on hero, solid on scroll

## Images Required

**Hero Section:**
- Primary hero image: Modern oil rig or Angola industrial facility (1920x1080, right-aligned or full-width background with overlay)
- Position: Background with dark overlay (40% opacity) for text readability

**Product Screenshots:**
- Admin panel dashboard mockup (desktop view)
- Mobile app interface mockup (phone frame)
- Use placeholder screens with Deep Blue UI elements

**Services Section:**
- Industry-relevant icons (oil rig, workers, compliance, technology)
- Use Font Awesome or Heroicons library

**Location Section:**
- Angola map outline or pin graphic
- Optional: Office building or regional presence visual

## Visual Enhancements

**Minimal Animations:**
- Fade-in on scroll for sections (subtle, 0.3s duration)
- Hover elevations for cards (shadow transitions)
- Smooth scroll behavior for anchor links
- NO complex parallax or distracting motions

**Depth & Hierarchy:**
- Use shadows sparingly: sm, md, lg levels only
- Color contrast for section separation (alternating Deep Blue and Off-White)
- Typography scale creates clear information hierarchy
- White space between sections: 80-120px vertical

**Accessibility:**
- WCAG AA compliance for color contrast
- All Orange CTAs pass contrast requirements on white/blue backgrounds
- Focus states: 2px Orange outline on interactive elements
- Semantic HTML structure with proper heading hierarchy

## Responsive Behavior

- Desktop (1280px+): Multi-column layouts, full imagery
- Tablet (768-1279px): Two-column grids, adjusted spacing
- Mobile (<768px): Single column stack, full-width components, 16px padding
- All sections maintain readability and visual hierarchy across breakpoints