# ServiGo Website - AI Agent Instructions

## Project Overview
ServiGo is a React + Vite landing page for a UK-based unified services platform (laundry, car wash, cleaning, shoe cleaning). The codebase is a **single-file React component** (`App.jsx`) with 664 lines of JSX and Tailwind CSS—intentionally monolithic for simplicity.

**Stack:** React 19, Vite, Tailwind CSS, Lucide icons, ESLint  
**Build:** `npm run dev` (dev server), `npm run build` (production)

---

## Architecture & Code Organization

### Single Component Structure
- **App.jsx** contains the entire landing page as one exported component (`ServiGoLanding`)
- No subcomponents or separate files—all UI is self-contained for easy deployment
- **Pattern:** Sections are wrapped in semantic HTML5 (`<section id="...">`), organized in render order: Navigation → Hero → Services → Solution → About → Benefits → How It Works → Download CTA → Partner → Footer

### State Management
- Minimal local state: `isMenuOpen` (mobile menu toggle), `darkMode` (theme toggle)
- **Default:** Dark mode enabled (`useState(true)`)
- No external state management (Redux, Context) needed—this is a static marketing page

### Data-Driven Patterns
- `servicesData` array (lines ~65-140) defines all service cards with structure: `{ id, title, icon, color, status, features, description, subcategories }`
- Benefits, steps, and partner features are defined inline as arrays, mapped into JSX
- **Dynamic styling:** Color classes use Tailwind's safelist pattern (see `tailwind.config.js`); colors are injected via `${variable}` templates like `bg-${service.color}-100`

---

## Critical Styling Conventions

### Tailwind + Dark Mode
- **Theme toggle:** `darkMode` state controls `className={darkMode ? 'dark bg-gray-950...' : 'bg-white...'}`
- **Pattern:** Ternary operators for every themed element, e.g., `${darkMode ? 'text-gray-300 hover:bg-emerald-500/20' : 'text-gray-600 hover:bg-emerald-500/20'}`
- **Safelist:** `tailwind.config.js` includes color patterns to prevent purging dynamic classes like `bg-blue-100`, `text-orange-600`
- **Consistency:** Emerald/teal is primary accent; gray, blue, sky, purple, orange used for service cards

### Layout Patterns
- `max-w-7xl mx-auto` for container consistency
- Mobile-first: `hidden md:flex` for desktop, mobile menu appears via `{isMenuOpen && (...)}`
- Grid layout: `grid md:grid-cols-2 gap-16` common pattern; services alternate with `index % 2 === 1 ? 'lg:flex-row-reverse' : ''`
- Sections use `py-24` for vertical spacing, `px-4 sm:px-6 lg:px-8` for responsive padding

---

## Developer Workflows

### Development
```bash
npm run dev          # Starts Vite dev server with HMR (http://localhost:5173)
npm run build        # Builds to dist/ for production
npm run lint         # Runs ESLint on codebase
npm run preview      # Preview built output locally
```

### Debugging Common Issues
- **Build failures:** Check if dynamic Tailwind classes are in `tailwind.config.js` safelist (see line with pattern)
- **Dark mode bugs:** Search for incomplete ternaries—every colored element must have both light/dark variants
- **Layout shifts:** Verify `max-w-7xl mx-auto` and `px-4` are applied to container divs
- **HMR issues:** Restart dev server if Vite cache conflicts (clear `.vite/` folder if needed)

---

## Key Conventions & Patterns

### Naming
- **Section IDs:** kebab-case, used for smooth scrolling (`id="services"`, `scrollToSection('services')`)
- **Classes:** Tailwind utility classes; no custom CSS classes except baseline animations in `App.css`

### Component Patterns
- **Logo component** (reusable sub-component, lines ~32-50): Displays image or fallback text, accepts `className` and `textClassName` props for theming
- **Icons:** All from `lucide-react`; sized with `size={16|18|20|28|32}` prop
- **Buttons:** Use `onClick={() => scrollToSection(...)}` for internal navigation; consistent rounded-xl, shadow, hover:scale-105 pattern

### Forms & Interactivity
- **Partner form** (lines ~560-600): Basic HTML form with input/select; no validation or submission logic (placeholder state)
- **Scroll behavior:** `scrollToSection()` uses `element.scrollIntoView({ behavior: 'smooth' })`
- **Mobile menu:** State-driven toggle; dynamically rendered based on `isMenuOpen`

### Image Handling
- **Logo:** Graceful fallback when image fails (`onError` handler sets `imgError` state)
- **Background images:** External Unsplash URLs with blur/overlay effects
- **Local images:** `image1.png` referenced (not in repo—would need to be added)

---

## Integration Points & Dependencies

### External Assets
- **Lucide icons:** 30+ icons imported for UI (Shirt, Car, CheckCircle, etc.); see lucide-react docs for icon names
- **Unsplash images:** Hero and about sections use placeholder URLs (adjust in production)
- **Local assets:** `/servigo-logo.png` expected in `public/` folder

### Build & Deployment
- **Vite config:** Minimal setup (see `vite.config.js`)
- **PostCSS:** Configured for Tailwind processing (see `postcss.config.js`)
- **No API integration:** This is a static landing page; form submissions would require backend

---

## When Making Changes

### Adding Sections
1. Create a `<section id="section-name">` with semantic structure
2. Use `scrollToSection('section-name')` to link navigation buttons
3. Follow grid/flex layout patterns from existing sections
4. Add both light/dark mode ternaries for all text/bg colors

### Adding Services
1. Extend `servicesData` array with new object (include `subcategories`)
2. Use existing color names that are in Tailwind safelist
3. Test color rendering in both light and dark modes

### Styling Changes
- Prefer Tailwind utilities over custom CSS (`App.css` is minimal—keep it that way)
- Always add new dynamic colors to `tailwind.config.js` safelist
- Use `transition duration-300` for consistent animations

---

## Quick Reference: Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | **Entire UI**—main component (664 lines) |
| `tailwind.config.js` | Tailwind config with safelist for dynamic colors |
| `vite.config.js` | Vite + React plugin setup |
| `package.json` | Dependencies (React 19, Vite, Tailwind, Lucide) |
| `.github/copilot-instructions.md` | This file—AI agent guide |

---

## Known Limitations & TODOs

- **No backend:** Partner form and download buttons don't submit/navigate (placeholder UI)
- **Static content:** All text is hardcoded in JSX (no CMS integration)
- **Image asset:** `image1.png` referenced but not in repo—needs to be added to `public/`
- **No tests:** No test files present (Jest/Vitest not configured)
- **Terminal exit code 1:** Previous dev session failed; verify all dependencies are installed before running
