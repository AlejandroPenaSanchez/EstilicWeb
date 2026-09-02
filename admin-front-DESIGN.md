---
name: Alpine Strategy
colors:
  surface: '#f7fafc'
  surface-dim: '#d7dadc'
  surface-bright: '#f7fafc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f6'
  surface-container: '#ebeef0'
  surface-container-high: '#e5e9eb'
  surface-container-highest: '#e0e3e5'
  on-surface: '#181c1e'
  on-surface-variant: '#42493e'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eef1f3'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6934'
  primary: '#154212'
  on-primary: '#ffffff'
  primary-container: '#2d5a27'
  on-primary-container: '#9dd090'
  inverse-primary: '#a1d494'
  secondary: '#545f72'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f7'
  on-secondary-container: '#586377'
  tertiary: '#343a40'
  on-tertiary: '#ffffff'
  tertiary-container: '#4a5157'
  on-tertiary-container: '#bdc3cb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bcf0ae'
  primary-fixed-dim: '#a1d494'
  on-primary-fixed: '#002201'
  on-primary-fixed-variant: '#23501e'
  secondary-fixed: '#d8e3fa'
  secondary-fixed-dim: '#bcc7dd'
  on-secondary-fixed: '#111c2c'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#dde3eb'
  tertiary-fixed-dim: '#c1c7cf'
  on-tertiary-fixed: '#161c22'
  on-tertiary-fixed-variant: '#41474e'
  background: '#f7fafc'
  on-background: '#181c1e'
  surface-variant: '#e0e3e5'
typography:
  h1:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  h3:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Lexend
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: Lexend
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 20px
  margin: 24px
  container-max: 1440px
---

## Brand & Style

This design system is built for a unique intersection of physical endurance and mental precision. The brand personality is **rugged yet intellectual**, evoking the fresh air of a mountain peak and the quiet intensity of a chess match. 

The design style follows a **Corporate / Modern** approach with high-contrast accessibility. It prioritizes clarity and organization to handle complex data (club memberships, tournament brackets, trail conditions) while maintaining an energetic feel through vibrant accents. The UI should feel like a premium outdoor equipment manual—highly functional, extremely durable, and meticulously organized.

Target Audience:
- Club administrators managing logistics and memberships.
- Tournament directors coordinating multi-day events.
- Athletes and players seeking reliable, real-time information.

## Colors

The palette is rooted in the "Deep Forest Green" (#2D5A27), which serves as the primary action color, symbolizing growth and the outdoors. "Slate Gray" (#4A5568) provides a professional, stone-like weight for secondary elements and UI borders.

The background uses a tiered system of White (#FFFFFF) for cards and active surfaces, and "Light Gray" (#F7FAFC) for the canvas to create a subtle distinction between the application frame and the content. High-contrast text (Slate Gray on White) ensures readability for users who may be viewing the dashboard in outdoor or high-glare environments.

## Typography

The typography strategy uses a three-font system to balance prestige with utility:
1. **Headings (Newsreader):** A sophisticated slab-serif that provides a "grounded" and traditional feel, reminiscent of classic chess club journals and heritage outdoor brands.
2. **Body & UI (Inter):** A neutral, highly legible sans-serif for dense data, settings, and general interface text.
3. **Data & Labels (Lexend):** Used for numbers, chips, and navigation items. Its athletic, open character adds the "energetic" feel required for sports-related metrics.

Maintain high contrast by using Slate Gray for body text and Deep Forest Green for emphasized headings.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for the central dashboard area to maintain a structured, organized feel, while the sidebar remains fixed to the left. 

A 12-column grid is standard, with 20px gutters. Use 24px (xl) margins for the outer container to give the content room to "breathe," echoing the openness of mountain landscapes. Rhythm is strictly 4px-based; all padding and margins must be multiples of 4 to ensure the mathematical precision expected in a chess-centric environment.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** supplemented by **Ambient Shadows**. 

- **Level 0 (Canvas):** Light Gray (#F7FAFC).
- **Level 1 (Cards/Sidebar):** White (#FFFFFF) with a soft, natural shadow (0px 4px 12px, 5% opacity Slate Gray). This creates a subtle lift that feels modern and approachable.
- **Level 2 (Modals/Dropdowns):** White (#FFFFFF) with a more defined shadow (0px 8px 24px, 12% opacity Slate Gray) to focus user attention.

Avoid heavy blacks for shadows; always tint them with a hint of Slate Gray to maintain a cohesive, "outdoor" color profile.

## Shapes

The shape language is **Rounded**, using an 8px base radius (0.5rem) for primary components like buttons and input fields. Larger containers like cards and dashboard panels use a 12px to 16px (1rem) radius. 

This roundedness softens the "brutal" nature of mountain sports and the "stiff" nature of chess, making the admin experience feel more modern and accessible. Active states and selection indicators should use the same rounded logic—never use sharp corners.

## Components

### Buttons
- **Primary:** Deep Forest Green background with White text. 8px border radius.
- **Secondary:** White background with a 1px Slate Gray border and Slate Gray text.
- **States:** Hover states should darken the background color by 10%.

### Cards
Cards are the primary container for information. They must feature a White background, 12px border radius, and the Level 1 shadow. Headers within cards should use a subtle bottom border in Tertiary Gray (#E2E8F0).

### Inputs & Form Fields
Use 8px rounded corners. The border should be a light Slate Gray, turning Deep Forest Green on focus. Labels should use the **Lexend** "label-caps" style for maximum clarity.

### Chips & Badges
Used for "Status" (e.g., Trail Open, Tournament In-Progress). These should be pill-shaped (fully rounded) with a low-opacity background of the status color and a high-opacity text color (e.g., Light Green background with Dark Green text).

### Custom Elements
- **Tournament Brackets:** Use clean Slate Gray lines with 2px thickness to represent connections.
- **Weather/Condition Widgets:** Use glyph-based icons with Deep Forest Green accents to highlight critical data like temperature or wind speed.