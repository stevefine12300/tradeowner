<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design System & Style Guide

## CRITICAL: Use STYLE_GUIDE.md for All Design Decisions

When building any UI components or pages, you MUST follow the Fieldpaper Style Guide (STYLE_GUIDE.md) in this directory. The guide includes:

### Color Palette
- Primary: Warm Yellow (#F5D76E), Warm Orange (#FF9B50), Peachy Pink (#F9C4A8)
- Backgrounds: Cream (#FFF8E7), White (#FFFFFF)
- Text: Dark Navy (#1A1A1A), Dark Gray (#4A4A4A)
- Use only these colors unless explicitly approved

### Typography
- H1: 56-64px, weight 700
- H2: 40-48px, weight 700
- H3: 28-32px, weight 600
- Body: 14-16px, weight 400
- Line height: 1.6-1.8 for body, 1.2 for headings

### Component Standards
- Primary buttons: Dark Navy background, White text
- Secondary buttons: Outlined with Dark Navy border
- Inputs: White background, 1px #E8E8E8 border, focus state in Warm Orange
- Cards: Light backgrounds with subtle shadows

### Spacing
- Use spacing scale: 4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px
- Section padding: 64px 32px (desktop), 32px 16px (mobile)
- Card padding: 24-32px

### Layout
- Max width: 1200px
- Grid: 12 columns on desktop, 6 on tablet, 4 on mobile
- Gutter: 32px desktop, 24px tablet, 16px mobile

### Accessibility
- Minimum color contrast: 4.5:1 for normal text
- Focus states: 2-3px outline in Warm Orange
- Min font size: 12px for body copy
- All interactive elements must be keyboard accessible

## Before Writing Code
1. Read through STYLE_GUIDE.md completely
2. Reference the color hex values, not color names
3. Check component examples in the style guide
4. Verify responsive breakpoints (320px mobile, 768px tablet, 1024px desktop)
5. Test accessibility with keyboard navigation

## Component Creation
- Store all components in `/components` directory
- Use TypeScript (.tsx)
- Use Tailwind CSS classes from the tailwind.config.ts
- Import and match colors from the style guide
- Add prop-based flexibility for reusability
