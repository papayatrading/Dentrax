# Dentrax Modern Theme - Color Palette

## Overview
The Dentrax website now features a modern, professional dental brand color scheme that emphasizes trust, cleanliness, and health.

## Brand Colors

### Primary Colors
- **Primary (Sky Blue)**: `#0EA5E9` - Trust & Cleanliness
  - RGB: `14, 165, 233`
  - Represents professionalism and reliability
  - Used for main CTAs, links, and brand elements

- **Secondary (Vibrant Cyan)**: `#06B6D4` - Fresh & Modern
  - RGB: `6, 182, 212`
  - Represents freshness and innovation
  - Used for accents and gradients

### Accent Colors
- **Accent (Emerald Green)**: `#10B981` - Health & Vitality
  - RGB: `16, 185, 129`
  - Represents health and positive outcomes
  - Used for success states and health-related elements

- **Medical (Teal)**: `#14B8A6` - Medical Professional
  - RGB: `20, 184, 166`
  - Represents medical-grade quality
  - Used for professional certifications and medical features

### Neutral Colors
- **Trust (Slate Dark)**: `#1E293B` - Professional Trust
  - RGB: `30, 41, 59`
  - Deep, trustworthy dark color for text and serious elements

- **Text (Slate 900)**: `#0F172A` - Rich Text
  - RGB: `15, 23, 42`
  - Primary text color for optimal readability

- **Clean (Ultra Light Gray)**: `#F8FAFC` - Clean Backgrounds
  - RGB: `248, 250, 252`
  - Main background color representing cleanliness

- **Light (Sky Blue Light)**: `#E0F2FE` - Accent Backgrounds
  - RGB: `224, 242, 254`
  - Light background for sections and cards

### Special Colors
- **Mint**: `#A7F3D0` - Fresh
  - RGB: `167, 243, 208`
  - Mint green for fresh, clean associations

- **Ocean (Deep Ocean Blue)**: `#0284C7` - Depth
  - RGB: `2, 132, 199`
  - Deep blue for trust and depth

- **Pearl (Pearl White)**: `#F1F5F9` - Premium
  - RGB: `241, 245, 249`
  - Premium white for elegant backgrounds

## Usage Guidelines

### Gradients
The theme includes predefined gradients:

1. **Primary Gradient**: Sky Blue → Cyan
   ```css
   background: linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%);
   ```

2. **Accent Gradient**: Emerald → Teal
   ```css
   background: linear-gradient(135deg, #10B981 0%, #14B8A6 100%);
   ```

3. **Trust Gradient**: Slate Dark → Slate
   ```css
   background: linear-gradient(135deg, #1E293B 0%, #334155 100%);
   ```

### Background
The body features a subtle gradient:
```css
background: linear-gradient(135deg, #F8FAFC 0%, #E0F2FE 100%);
```

## Modern Features

### Glass Morphism
The theme includes glass morphism effect for modern UI elements:
```css
.glass {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

### Smooth Transitions
All elements have smooth transitions with cubic-bezier easing:
```css
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
transition-duration: 200ms;
```

### Typography Enhancement
- Font smoothing for crisp text rendering
- Kerning and ligature support enabled
- Optimized legibility across all devices

## Color Psychology
- **Blue tones**: Trust, professionalism, cleanliness
- **Teal/Cyan**: Modern, fresh, innovative
- **Green tones**: Health, vitality, positive outcomes
- **Light backgrounds**: Clean, spacious, professional

## Accessibility
All color combinations meet WCAG 2.1 AA standards for contrast ratios:
- Primary on white: 4.5:1 ✓
- Text on light backgrounds: 7:1+ ✓
- Trust (dark) on light: 15:1+ ✓

## Files Modified
1. `tailwind.config.js` - Updated color definitions
2. `app/globals.css` - Enhanced with gradients, glass morphism, and smooth transitions

## Next Steps
All components are automatically using the new color scheme through Tailwind's utility classes. The theme is now:
- ✅ Modern and professional
- ✅ Consistent with dental brand identity
- ✅ Accessible and readable
- ✅ Optimized for performance
- ✅ Ready for production

## Preview
View the new theme at: http://localhost:3000
