# N7 — The New Foundation of Modern Banking

A pixel-perfect, responsive landing page for **N7** — a fintech banking solutions company. Built as a frontend technical assessment demonstrating modern web development practices.

![N7 Landing Page](./public/images/Overall%20website.png)

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | CSS Modules (Vanilla CSS) |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Fonts** | Google Fonts (DM Sans, Inter) |
| **Deployment** | Vercel |

## 📋 Features

- **Pixel-Perfect Design** — Faithful implementation of the Figma design with precise spacing, typography, and visual consistency
- **Fully Responsive** — Optimized for Desktop (1280px+), Tablet (768-1279px), and Mobile (<768px)
- **Smooth Animations** — Scroll-triggered reveals, parallax effects, infinite marquee, and hover micro-interactions
- **Component Architecture** — Clean, reusable component structure with CSS Modules for scoped styling
- **Performance Optimized** — Static generation, lazy loading, optimized images, and minimal bundle size
- **SEO Ready** — Proper meta tags, semantic HTML5, heading hierarchy, and accessibility

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd n7-landing

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.js          # Root layout with SEO metadata
│   ├── page.js            # Main landing page
│   └── globals.css        # Global styles & design tokens
├── components/
│   ├── Navbar/            # Sticky navigation with mobile hamburger
│   ├── Hero/              # Hero section with CTA buttons
│   ├── TrustedBy/         # Partner logos strip
│   ├── Solutions/         # 5 solution cards grid
│   ├── CloudBanking/      # Cloud banking showcase with dashboards
│   ├── Features/          # 6 feature cards in 3x2 grid
│   ├── CTABanner/         # Reusable CTA (dark & blue variants)
│   ├── Marquee/           # Infinite scrolling ticker
│   ├── DigitalBanking/    # Mobile app showcase with phone mockups
│   ├── Blog/              # Blog articles grid
│   ├── CaseStudies/       # Case studies carousel
│   └── Footer/            # Site footer with links
```

## 🎨 Design Decisions

- **CSS Modules over Tailwind**: Chosen for maximum control over pixel-perfect styling and maintainability
- **Framer Motion**: Provides smooth, performant animations with scroll-triggered reveals
- **Component-per-section**: Each page section is an independent, self-contained component
- **CSS Custom Properties**: Centralized design tokens for consistent theming

## 📱 Responsive Breakpoints

| Breakpoint | Target Device |
|------------|--------------|
| ≥1280px | Desktop |
| 768px–1279px | Tablet |
| <768px | Mobile |

## 🔗 Deployment

This project is deployed on Vercel. Push to `main` branch for automatic deployment.

## 📄 License

This project was created as a technical assessment.
