# Claude / AG Tasks

## Task 1: Build CodingSoft Real Estate Website Demo

Read these files first:

- docs/PROJECT_CONTEXT.md
- docs/DESIGN_SYSTEM.md
- docs/BRAND_GUIDELINES.md

## Project Identity

This project is not Carito Eguia’s website.

This is a neutral commercial Real Estate Website Demo for CodingSoft Technology.

Use CodingSoft Technology branding and demo content only.

## Required Tech

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Responsive mobile-first design
- SEO-friendly structure
- Accessible UI
- Clean reusable components

## Required Components

Create:

- components/Navbar.tsx
- components/Hero.tsx
- components/HeroVideo.tsx
- components/SearchBar.tsx
- components/FeaturedProperties.tsx
- components/AboutPreview.tsx
- components/Communities.tsx
- components/LeadCaptureForm.tsx
- components/CTASection.tsx
- components/Footer.tsx

If using a sections-based structure, place major homepage sections inside:

- components/sections/

## Visual Requirements

- Use #2B2626 as main background
- Use #C8A15A as gold accent
- Use #F8F8F8 as main text color
- Match a premium luxury real estate style
- Use large serif headings
- Use clean spacing
- Keep the design elegant and uncluttered

## Hero Requirements

Use:

public/videos/hero-real-estate.mp4

If this file does not exist, use a premium image/gradient placeholder and leave a clean TODO.

Hero copy:

Premium Real Estate Websites.  
Built to Convert Leads.

Subtitle:

A luxury website demo by CodingSoft Technology for realtors, brokers, and real estate professionals who want a modern digital presence.

## CTA Requirements

All CTA buttons must lead to:

https://www.codingsoft.tech/start-project?industry=real-estate

CTA labels can include:

- Request This Website
- Schedule a Demo
- Get My Realtor Website
- Start My Project

Do not route CTAs to a realtor phone number or personal email.

## Lead Capture Form

Create a frontend lead capture form with these fields:

- Name
- Business name
- Email
- Phone
- Industry
- Service needed
- Budget range
- Timeline
- Message

Use contact@codingsoft.tech as the intended recipient reference.

If email sending is not implemented yet, leave a TODO for Resend, EmailJS, or server action integration.

## Demo Content Rules

Use demo properties only.

Do not use Carito Eguia’s personal branding, name, photos, email, phone number, or real client data.

Use neutral demo content such as:

- Luxury Waterfront Residence
- Modern Downtown Condo
- Family Home in South Florida
- Investment Property Opportunity

## Footer Requirement

Add this footer note:

Demo website created by CodingSoft Technology to showcase real estate web solutions.

## Logo Placement Task

Apply the logo usage rules from docs/BRAND_GUIDELINES.md.

Use:

- logo-navbar.png for Navbar
- logo-principal.png for Footer
- logo-monograma.png for favicon/watermark
- logo-card.png for social preview if needed
- logo-vertical.png only for vertical/print-style layouts

## Quality Checklist

Before considering the task complete, verify:

- Mobile responsiveness
- Desktop responsiveness
- Navbar layout
- Hero readability
- CTA flow
- Form usability
- Footer branding
- Accessibility
- SEO metadata
- No Carito Eguia references remain
- No real client data remains