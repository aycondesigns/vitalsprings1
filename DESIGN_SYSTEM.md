# VitalSprings Design System

## Brand Identity: Kwara Roots

VitalSprings draws visual inspiration from Kwara State, Nigeria, incorporating cultural elements while maintaining a modern, professional healthcare aesthetic.

### Colors

Primary Palette:
- VitalGreen: #2E7D32 (Trust, Growth, Health)
- AsaBlue: #1565C0 (Water, Connection, Reliability)
- EarthBrown: #8D6E63 (Grounding, Heritage, Stability)

Secondary Palette:
- WarmYellow: #FFB300 (Energy, Optimism, Accessibility)
- AlertRed: #C62828 (Urgency, Importance, Warnings)
- NeutralGray: #757575 (Balance, Neutrality, Text)

Accent Colors:
- LightGreen: #81C784 (Success, Positive Feedback)
- LightBlue: #64B5F6 (Information, Calm)
- LightYellow: #FFF176 (Attention, Highlights)

### Typography

Primary Font: Inter (Modern, clean, highly readable)
Secondary Font: DM Sans (Friendly, approachable)

Font Hierarchy:
- H1: 32px Bold
- H2: 24px SemiBold
- H3: 20px Medium
- H4: 18px Medium
- Body: 16px Regular
- Caption: 14px Regular

### Spacing System

Base Unit: 8px

Scale:
- XXS: 4px
- XS: 8px
- S: 16px
- M: 24px
- L: 32px
- XL: 48px
- XXL: 64px

### Icons

Icons should be:
- Simple and recognizable
- Consistent stroke weight (2px)
- Meaningful and culturally appropriate
- Accessible with proper labeling

### Components

#### Buttons

Primary Button:
- Background: VitalGreen
- Text: White
- Border: None
- Hover: Darken 10%
- Focus: Outline 2px AsaBlue

Secondary Button:
- Background: White
- Text: AsaBlue
- Border: 1px AsaBlue
- Hover: LightBlue background

Danger Button:
- Background: AlertRed
- Text: White
- Border: None
- Hover: Darken 10%

#### Cards

Elevation: 0px, 2px, 4px, 8px
Border Radius: 8px
Padding: 16px (S), 24px (M)
Shadow: Soft, directional

#### Forms

Input Height: 44px
Border: 1px NeutralGray
Focus: 2px AsaBlue outline
Error: 2px AlertRed outline
Success: 2px LightGreen outline

Label: 14px, 500 weight, marginBottom 4px

#### Navigation

Sidebar Width: 240px (desktop), hidden by default (mobile)
Top Bar Height: 64px
Mobile Menu: Full-screen overlay

Navigation Items:
- Active: VitalGreen indicator bar
- Hover: Light background
- Icon: 20px, left-aligned
- Text: 16px, medium weight

### Accessibility

Contrast Ratios:
- Text: Minimum 4.5:1 against background
- Interactive Elements: Minimum 3:1 against background

Focus Indicators:
- Visible outlines on focus
- Custom focus styles for all interactive elements

Responsive Breakpoints:
- Mobile: 0px - 768px
- Tablet: 769px - 1024px
- Desktop: 1025px+

Touch Targets:
- Minimum 44px x 44px for interactive elements
- Adequate spacing between targets

### Cultural Considerations

Visual Elements:
- Subtle geometric patterns inspired by Yoruba textiles
- Organic shapes reflecting natural elements
- Illustrations featuring diverse Nigerian demographics
- Icons that are universally understood

Language Support:
- English (primary)
- Yoruba
- Nupe
- Hausa
- Baruba/Baatonum
- Fulfulde

Text Direction: Left-to-right with potential for right-to-left adaptations

### Implementation Guidelines

Component Structure:
1. Shared components in `/components/shared`
2. Role-specific components in respective directories
3. Atomic design principles (atoms, molecules, organisms)
4. Reusable utility classes for common patterns

Responsive Behavior:
- Mobile-first approach
- Progressive enhancement
- Touch-friendly interactions
- Keyboard navigation support

Performance:
- Lightweight SVG icons
- Optimized images
- Efficient CSS with Tailwind
- Lazy loading where appropriate