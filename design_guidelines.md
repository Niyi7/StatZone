# Football Stats Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid - Design System (Material Design principles) + Reference (SofaScore, Transfermarkt, Linear)

**Justification:** This is a data-intensive dashboard requiring clear hierarchy and readability (utility-focused), but sports applications demand visual excitement and brand personality (experience-focused). We'll combine Material Design's structured approach to data display with the polished aesthetics of modern sports analytics platforms.

**Key Design Principles:**
- Data clarity above all: Information hierarchy drives every design decision
- Controlled energy: Dark theme with strategic green accents for excitement without distraction
- Responsive density: Adapt information density gracefully across screen sizes
- Purposeful motion: Animations enhance comprehension, not decoration

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background Base: `222 15% 9%` (Rich charcoal, not pure black)
- Surface Cards: `222 15% 12%` with subtle border `222 12% 18%`
- Surface Elevated: `222 14% 15%` (for modals, dropdowns)
- Text Primary: `0 0% 95%`
- Text Secondary: `0 0% 65%`
- Text Muted: `0 0% 45%`

**Brand & Accent Colors:**
- Football Green Primary: `142 76% 36%` (vibrant, energetic)
- Football Green Hover: `142 76% 42%`
- Success/Win: `142 71% 45%`
- Warning/Draw: `45 93% 47%`
- Danger/Loss: `0 84% 60%`
- Info/Live: `217 91% 60%`

**Chart & Data Visualization:**
- Chart Line 1: `142 76% 36%` (primary green)
- Chart Line 2: `217 91% 60%` (blue for contrast)
- Chart Line 3: `280 65% 60%` (purple)
- Chart Background: `222 15% 11%` (slightly lighter than base)
- Grid Lines: `0 0% 20%` (subtle, low contrast)

### B. Typography

**Font Families:**
- Primary: 'Inter' (body text, UI elements, tables)
- Display: 'Poppins' (headings, hero numbers, stat highlights)

**Type Scale:**
- Hero/Display: 3xl to 5xl (Poppins SemiBold) - Live scores, featured stats
- H1: 2xl (Poppins SemiBold) - Section headers
- H2: xl (Poppins Medium) - Card titles
- H3: lg (Poppins Medium) - Sub-sections
- Body: base (Inter Regular) - Paragraphs, descriptions
- Small: sm (Inter Regular) - Labels, captions
- Tiny: xs (Inter Medium) - Badges, tags

**Key Typographic Treatments:**
- Stat numbers: Poppins SemiBold with tabular-nums for alignment
- Player/team names: Inter Medium for readability
- Live match times: Inter SemiBold with slight letter-spacing
- Table headers: Inter SemiBold uppercase text-xs tracking-wide

### C. Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16, 20** consistently
- Component padding: `p-6` standard, `p-8` for larger cards
- Section gaps: `gap-6` for card grids, `gap-4` for compact lists
- Page margins: `px-4 md:px-8 lg:px-12` responsive container padding
- Vertical rhythm: `space-y-8` between major sections, `space-y-4` within sections

**Grid Systems:**
- Dashboard Layout: 12-column grid with `gap-6`
- Player Cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
- Live Matches: `grid-cols-1 lg:grid-cols-2` (larger cards need room)
- League Table: Full-width single column (data tables don't benefit from multiple columns)

**Container Max-Widths:**
- Main dashboard: `max-w-[1600px]` (accommodate data density)
- Content sections: `max-w-7xl`
- Modals/overlays: `max-w-4xl`

### D. Component Library

**Navigation Header:**
- Fixed top position with backdrop blur effect `backdrop-blur-md bg-background/80`
- Height: 64px (h-16) with centered logo, search bar (max-w-md), and right-aligned icons
- Logo: "StatZone" in Poppins SemiBold with small football icon
- Search: Rounded-full input with subtle focus ring in green
- Icons: Lucide icons at size-5, with notification badge (red dot)

**Hero Section:**
- Compact hero (h-auto, not full viewport) with league carousel
- Horizontal scroll of league pills (Premier League, La Liga badges)
- Featured live score cards: 2-3 highlighted matches with larger typography
- Background: Subtle radial gradient `from-green-500/5 to-transparent`

**Card Components:**
- Base: Rounded-xl, border, shadow-sm, bg-card with p-6
- Elevated (hover): shadow-lg transition-all duration-200
- Player Cards: Aspect square with player image, overlay gradient for text readability
- Match Cards: Horizontal layout with team logos (size-12), score in center (text-3xl Poppins)

**Data Tables (League Table):**
- Sticky header row with backdrop blur
- Zebra striping: odd rows slightly lighter `bg-muted/30`
- Form indicators: Small circular badges (W=green, D=yellow, L=red) with size-2
- Hover row: subtle bg-muted/50 highlight
- Compact spacing: py-3 for rows, px-4 for cells

**Charts (Recharts):**
- Dark theme configuration with custom tooltip styling
- Line charts: 2px stroke width, dot markers on data points
- Radar charts: Semi-transparent fill, bold stroke
- Grid: Subtle gray lines, no axis labels for clean look
- Tooltips: Dark card with rounded corners, green accent border on left

**AI Insights Panel:**
- Chat bubble aesthetic with rounded-2xl container
- Gradient border: `border-l-4 border-green-500`
- Message layout: Icon (Lucide Sparkles) + heading + description
- Typography: Mix Poppins (insight title) + Inter (explanation)
- Background: Slightly elevated from base `bg-card`

**Live Match Status Badges:**
- Pill shape (rounded-full) with px-3 py-1
- Live: Pulsing animation, bg-blue-500, text-white
- HT/FT: Static, bg-muted, text-muted-foreground
- Minute indicator: Small, Inter SemiBold, tabular-nums

**Buttons:**
- Primary: bg-green-600 hover:bg-green-500, rounded-lg, px-6 py-2.5, Poppins Medium
- Secondary: border variant with hover:bg-muted/50
- Icon buttons: Square aspect, rounded-md, size-10
- If buttons appear over hero images: Add backdrop-blur-sm bg-background/10

**Footer:**
- Minimal height (py-8), centered text-sm Inter
- Three links with separator dots between them
- Muted color scheme, no background differentiation

### E. Animations

**Framer Motion Applications (Subtle):**
- Live score updates: Scale pulse effect (scale 1 → 1.05 → 1) on change
- Card hover: Lift effect with y-offset -2px and shadow increase
- Player sparklines: Animate on viewport entry with stagger
- Page transitions: Fade-in with y-offset 20px → 0
- Match status changes: Color transition over 300ms

**No Animations:**
- Background gradients (static only)
- Continuous rotations or movements
- Parallax effects (distracting from data)

---

## Images

**Player Photos:**
- Square aspect ratio (1:1), rounded-lg
- High-quality headshots with team jersey visible
- Overlay gradient from transparent to rgba(0,0,0,0.7) for stat overlays
- Placement: Top portion of player stat cards

**Team Logos:**
- SVG format preferred for crisp rendering
- Consistent sizing: size-10 for tables, size-12 for match cards, size-16 for hero
- Centered alignment with team names

**Hero Section:** No large hero image - this is a data dashboard prioritizing information density over imagery. The hero is compact with live match highlights and league navigation.

**Placeholder Images:** Use sport-themed placeholder services or abstract football patterns if real images unavailable during development.