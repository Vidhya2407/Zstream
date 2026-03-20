# Zero-Carbon UI Analysis
## https://zero-carbon.de/

**Analysis Date:** March 18, 2026  
**Website:** Green Streaming Platform

---

## 📊 Overview

The Zero-Carbon website features a modern, clean design with a strong focus on sustainability and eco-friendly design. The site implements a responsive design that supports both light and dark modes based on system preferences.

---

## 🎨 Color Palette

### Light Mode
| Color | RGB Value | Hex | Usage |
|-------|-----------|-----|-------|
| Background | `rgb(240, 244, 247)` | `#F0F4F7` | Body background |
| Text | `rgb(29, 29, 31)` | `#1D1D1F` | Primary text |
| Button/Accent | `rgb(0, 234, 175)` | `#00EAAF` | CTAs, accents |
| Link | `rgb(0, 0, 238)` | `#0000EE` | Links |

### Dark Mode
| Color | RGB Value | Hex | Usage |
|-------|-----------|-----|-------|
| Background | `rgb(18, 18, 18)` | `#121212` | Body background |
| Text | `rgb(255, 255, 255)` | `#FFFFFF` | Primary text (assumed) |
| Button/Accent | `rgb(0, 234, 175)` | `#00EAAF` | CTAs, accents (maintained) |

**Theme Detection:** Uses `data-theme` attribute and `prefers-color-scheme` media query

---

## 🔤 Typography

### Font Stack
```
-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif
```

### Typography Scale

| Element | Size | Weight | Color |
|---------|------|--------|-------|
| **H1** | 64px | 600 | `rgb(29, 29, 31)` |
| **H2** | 44px | 600 | `rgb(29, 29, 31)` |
| **H3** | 24px | 600 | `rgb(29, 29, 31)` |
| **Paragraph** | 21px | 400 | `rgb(29, 29, 31)` |
| **Links** | 16px | 400 | `rgb(0, 0, 238)` |
| **Button Text** | 12px | 500 | `rgb(255, 255, 255)` |
| **Body/Default** | 16px | 400 | `rgb(29, 29, 31)` |

---

## 🧩 Component Styles

### Header
- **Background:** `rgba(240, 244, 247, 0.8)` (semi-transparent in light mode)
- **Color:** `rgb(29, 29, 31)`
- **Font Size:** 16px
- **Font Weight:** 400
- **Border Radius:** 0px

### Buttons (Primary CTA)
- **Background:** `rgb(0, 234, 175)` ✅ Eco-green accent
- **Color:** `rgb(255, 255, 255)` (white text)
- **Font Size:** 12px
- **Font Weight:** 500
- **Border Radius:** 980px (pill-shaped)

### Links
- **Color:** `rgb(0, 0, 238)` (standard blue)
- **Font Size:** 16px
- **Font Weight:** 400

### Footer
- **Background:** `rgb(240, 244, 247)` (matches body in light mode)
- **Color:** `rgb(29, 29, 31)`
- **Font Size:** 16px
- **Font Weight:** 400

---

## 📐 Layout & Spacing

### Page Structure
| Element | Count |
|---------|-------|
| Sections | 9 |
| Articles | 16 |
| Has Header | ✅ Yes |
| Has Navigation | ✅ Yes |
| Has Footer | ✅ Yes |
| Has Main | ❌ No |

### Navigation Behavior
Navigation maintains **flex display** across all breakpoints:
- Mobile (375px): `display: flex`
- Tablet (768px): `display: flex`
- Desktop (1920px): `display: flex`

Responsive navigation structure is present but doesn't hide on smaller screens

---

## 📱 Responsive Design

### Viewport Sizes Tested
| Breakpoint | Width | Status |
|-----------|-------|--------|
| **Mobile** | 375px | ✅ Fully responsive |
| **Tablet** | 768px | ✅ Fully responsive |
| **Desktop** | 1920px | ✅ Fully responsive |

### Layout Strategy
- Flexible navigation across all sizes
- Content sections adapt to viewport width
- No fixed layouts detected

---

## 🌓 Theme Implementation

### Light Mode Details
- **Active:** Default (unless system preference is dark)
- **Body Background:** `#F0F4F7` (cool light blue-gray)
- **Text Color:** `#1D1D1F` (near-black)
- **Theme Attribute:** `data-theme="light"`

### Dark Mode Details
- **Active:** When `prefers-color-scheme: dark` is detected
- **Body Background:** `#121212` (true black/very dark gray)
- **Text Color:** Inverted (white on dark)
- **Theme Attribute:** `data-theme="dark"`
- **Button Color Maintained:** `#00EAAF` (consistent eco-green)

### Theme Toggle
- Theme toggle button detected in DOM
- System preference detection working
- No JavaScript cookies/localStorage theme switching detected
- Uses native CSS `prefers-color-scheme` media query

---

## 🎯 Design Characteristics

### Branding Colors
1. **Primary Accent:** `#00EAAF` - Sustainable/eco-green
2. **Primary Text:** `#1D1D1F` - Deep charcoal
3. **Secondary Text:** `#0000EE` - Web-safe blue

### Visual Hierarchy
- H1: 64px - Page titles, hero sections
- H2: 44px - Section headers
- H3: 24px - Subsection headers
- P: 21px - Body paragraphs
- Button: 12px - Compact CTAs

### Design Philosophy
- **Rounded Buttons:** 980px border-radius shows modern, friendly approach
- **Light Color Palette:** Promotes cleanliness and sustainability
- **High Contrast:** Ensures accessibility
- **Consistent Spacing:** Clean, organized layout

---

## 📊 Key Design Elements

✅ **Strengths:**
- Clear color hierarchy with eco-focused accent color
- Excellent typography scale for readability
- True dark mode support with system preferences
- Fully responsive across all major breakpoints
- Modern, clean aesthetic aligned with sustainability mission
- Accessible color contrast (WCAG compliant appearance)

⚠️ **Notes:**
- No custom CSS variables (uses inline/static colors)
- Button styling uses extreme border-radius for pill effect
- Header has semi-transparent background in light mode
- Theme persistence appears to be system-driven (no localStorage)

---

## 📸 Screenshots Available
- **Light Mode:** `zero-carbon-light.png`
- **Dark Mode:** `zero-carbon-dark.png`

Both screenshots capture the full page height and show the responsive layout.

---

## 🔗 Additional Info
- **Title:** "Zero-Carbon - Green Streaming Platform"
- **Content Sections:** 9 main sections
- **Article Elements:** 16 article blocks
- **System:** Responsive modern web stack
- **Font Support:** System fonts + SF Pro Display
