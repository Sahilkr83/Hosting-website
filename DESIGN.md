version: alpha
name: Serververse
description: "Dark interface measured from serververs.com: Plus Jakarta Sans type, vivid purple accents, tonal surfaces and pill-shaped controls."
colors:
background: "#000000"
surface: "#000000"
on-surface: "#ECECEC"
on-background: "#ECECEC"
on-surface-strong: "#FFFFFF"
on-surface-variant: "#B7B7B7"
on-surface-muted: "#A3A3A3"
surface-container-low: "#050505"
surface-container: "#0A0A0A"
surface-container-high: "#111111"
overlay: "#FFFFFF1F"
overlay-strong: "#FFFFFF14"
outline: "#1A1A1A"
outline-variant: "#FFFFFF2E"
primary: "#8B5CF6"
on-primary: "#111111"
secondary: "#5B21B6"
tertiary: "#A78BFA"
typography:
headline-display:
fontFamily: Plus Jakarta Sans
fontSize: 56px
fontWeight: 800
lineHeight: 1.06
letterSpacing: -0.028em
headline-lg:
fontFamily: Plus Jakarta Sans
fontSize: 32px
fontWeight: 800
lineHeight: 1.12
letterSpacing: -0.02em
headline-md:
fontFamily: Plus Jakarta Sans
fontSize: 26px
fontWeight: 800
lineHeight: 1.5
letterSpacing: -0.02em
headline-sm:
fontFamily: Plus Jakarta Sans
fontSize: 23px
fontWeight: 700
lineHeight: 1.25
letterSpacing: -0.02em
body-md:
fontFamily: Plus Jakarta Sans
fontSize: 17px
fontWeight: 700
lineHeight: 1.5
letterSpacing: -0.02em
body-lg:
fontFamily: Plus Jakarta Sans
fontSize: 19.5px
fontWeight: 700
lineHeight: 1.3
letterSpacing: -0.015em
body-sm:
fontFamily: Plus Jakarta Sans
fontSize: 14px
fontWeight: 400
lineHeight: 1.5
label-lg:
fontFamily: Plus Jakarta Sans
fontSize: 16px
fontWeight: 400
lineHeight: 1.5
label-md:
fontFamily: Plus Jakarta Sans
fontSize: 15px
fontWeight: 700
lineHeight: 1.4
label-sm:
fontFamily: Plus Jakarta Sans
fontSize: 14.5px
fontWeight: 700
lineHeight: 1.5
headline-display-mobile:
fontFamily: Plus Jakarta Sans
fontSize: 35px
fontWeight: 800
lineHeight: 1.06
letterSpacing: -0.03em
headline-lg-mobile:
fontFamily: Plus Jakarta Sans
fontSize: 24px
fontWeight: 800
lineHeight: 1.12
letterSpacing: -0.02em
rounded:
xs: 12px
sm: 18px
md: 20px
lg: 28px
xl: 99px
full: 9999px
spacing:
xs: 2px
sm: 8px
md: 16px
lg: 18px
xl: 34px
gutter: 8px
section: 120px
margin: 32px
container: 880px
components:
button-primary:
backgroundColor: "{colors.primary}"
textColor: "{colors.on-primary}"
typography: "{typography.body-sm}"
rounded: "{rounded.xl}"
padding: 7px 16px
height: 35px
button-outline:
backgroundColor: "{colors.surface-container}"
textColor: "{colors.on-surface}"
typography: "{typography.label-md}"
rounded: 100px
padding: 14px 28px
height: 53px
button-ghost:
backgroundColor: "{colors.overlay}"
textColor: "{colors.on-surface-strong}"
typography: "{typography.body-sm}"
rounded: "{rounded.full}"
padding: 0px 14px
height: 36px
card:
backgroundColor: "#121212"
textColor: "{colors.on-surface}"
typography: "{typography.label-lg}"
rounded: "{rounded.lg}"
padding: 0px
link:
textColor: "{colors.on-surface}"
Serververse Design System
Overview
Serververse describes itself as: “Game servers, KVM VPS and web hosting in India, Singapore, Germany and the USA, with 3-layer DDoS protection. Pay by card, UPI, PayPal or crypto.” The interface is dark, built on Near Black (#000000) with Mist (#ECECEC) text, and Vivid Purple (#8B5CF6) as the main accent.

Type is set in Plus Jakarta Sans. Headlines run large with tight negative tracking; body text is 17px. Depth comes from soft drop shadows. Controls are pill-shaped.

Measured from serververs.com on December 1, 2026 at 1440×900 and 390×844 from 411 rendered elements. Values are computed styles from the live page, not the original source files.
Colors
The palette has 16 roles, plus gradient stops #8B5CF6.
- Near Black (#000000): Page background, seen 17 times. Token background, CSS --sv-bg.
- Mist (#ECECEC): Primary text and headings, seen 72 times. Token on-surface.
- White (#FFFFFF): Headings and emphasis, seen 27 times. Token on-surface-strong, CSS --tw-ring-offset-color.
- Gray (#B7B7B7): Secondary text, seen 6 times. Token on-surface-variant.
- Gray (#A3A3A3): Muted text and metadata, seen 6 times. Token on-surface-muted, CSS --text-muted.
- Near Black (#050505): Raised areas one step from the page, seen 8 times. Token surface-container-low, CSS --bg-dark-card.
- Near Black (#0A0A0A): Cards and panels, seen 46 times. Token surface-container, CSS --bg-card.
- Charcoal (#111111): Hover and pressed fills, seen 10 times. Token surface-container-high.
- White 12% (#FFFFFF1F): Translucent fill for cards and controls, seen 17 times. Token overlay.
- White 8% (#FFFFFF14): Stronger translucent fill, seen 3 times. Token overlay-strong.
- Charcoal (#1A1A1A): Borders and dividers, seen 48 times. Token outline, CSS --border-light.
- White 18% (#FFFFFF2E): Secondary dividers, seen 17 times. Token outline-variant.
- Vivid Purple (#8B5CF6): Primary buttons and calls to action, seen 31 times. Token primary, CSS --sv-accent-text.
- Charcoal (#111111): Text and icons on primary. Token on-primary.
- Deep Purple (#5B21B6): Accent (CSS variable). Token secondary.
- Purple (#A78BFA): Accent (CSS variable). Token tertiary.
Typography
Plus Jakarta Sans carries the whole interface. Fallback stack: Plus Jakarta Sans, Plus Jakarta Sans Fallback, Inter, Inter Fallback. Other loaded fonts: Inter.
- headline-display: Plus Jakarta Sans 56px at weight 800, line height 1.06, tracking -0.028em (35px on mobile). Page title (h1).
- headline-lg: Plus Jakarta Sans 32px at weight 800, line height 1.12, tracking -0.02em (24px on mobile). Section headings (h2).
- headline-md: Plus Jakarta Sans 26px at weight 800, line height 1.5, tracking -0.02em. Sub-section headings.
- headline-sm: Plus Jakarta Sans 23px at weight 700, line height 1.25, tracking -0.02em. Card and feature titles.
- body-md: Plus Jakarta Sans 17px at weight 700, line height 1.5, tracking -0.02em. Body text.
- body-lg: Plus Jakarta Sans 19.5px at weight 700, line height 1.3, tracking -0.015em. Lead paragraphs.
- body-sm: Plus Jakarta Sans 14px at weight 400, line height 1.5. Secondary and small text.
- label-lg: Plus Jakarta Sans 16px at weight 400, line height 1.5. Large buttons and tabs.
- label-md: Plus Jakarta Sans 15px at weight 700, line height 1.4. Buttons, navigation and labels.
- label-sm: Plus Jakarta Sans 14.5px at weight 700, line height 1.5. Small labels and badges.
Layout
Spacing does not follow a strict grid: 59% of measured values are multiples of 4px, so match the measured steps rather than rounding to a grid.
- Scale: xs 2px, sm 8px, md 16px, lg 18px, xl 34px.
- Sections: 120px vertical padding between major sections.
- Gaps: 8px is the most common gap in flex and grid layouts.
- Container: content is capped at 880px.
- Page margin: 32px on each side of full-width sections.
- Breakpoints: 360px, 480px, 560px, 580px, 640px, 700px, 768px, 769px, 900px, 1024px, 1080px, 1100px, 1101px, 1400px.
Elevation & Depth
Raised elements use soft drop shadows. The most used recipes:
- rgba(0, 0, 0, 0.5) 0px 4px 14px 0px
- rgba(139, 92, 246, 0.38) 0px 4px 18px 0px
- rgba(0, 0, 0, 0.2) 0px 4px 12px 0px
Shapes
Interactive controls are pill-shaped. Measured radii, most used first:
- sm (18px): 112 elements.
- full (9999px): 104 elements.
- xl (99px): 40 elements.
- xs (12px): 36 elements.
- md (20px): 32 elements.
- lg (28px): 32 elements.
Components
Measured from the rendered page. Token values reference the tokens above.
- button-primary (“Register”): #8B5CF6 fill, #111111 text, 13.76px/700, 99px radius, padding 7px 16px, shadow rgba(0, 0, 0, 0.2) 0px 4px 12px 0px.
- button-outline (“See locations”): #0A0A0A fill, #ECECEC text, 15px/700, 100px radius, padding 14px 28px, border 1px solid #1A1A1A.
- button-ghost (“Minecraft”): #FFFFFF1F fill, #FFFFFF text, 14px/600, 999px radius, padding 0px 14px, border 1px solid #FFFFFF2E.
- card: #121212 fill, #ECECEC text, 16px/400, 28px radius, padding 0px, border 1px solid #FFFFFF1A.
- link: transparent fill, #ECECEC text, padding 0px.
Do's and Don'ts
- Do use #000000 for the page and lift surfaces in small steps: #050505, #0A0A0A, #111111.
- Do keep text in 4 levels: #ECECEC, #FFFFFF, #B7B7B7, #A3A3A3.
- Do reserve #8B5CF6 for primary actions and key highlights.
- Do set headlines in Plus Jakarta Sans with tight tracking (-0.028em).
- Do reuse the measured spacing steps (8px, 16px, 18px).
- Do make buttons and chips fully rounded (9999px); most other elements use 18px corners.
- Don't introduce new font families beyond Plus Jakarta Sans.
- Don't use #8B5CF6 for large backgrounds or body text.
- Don't make interface transitions slower than 0.35s.
Motion
Interface transitions are quick: 0.2s, 0.25s, 0.22s, 0.35s. Longer ambient animations run 2.4s, 6s.
- Easing: ease, cubic-bezier(0.16, 1, 0.3, 1), linear.
- Reduced motion: the page responds to prefers-reduced-motion.
Generated by Sitepeel, the free DESIGN.md generator (engine 2026.10.29+f0c146f7cdfd).
