# Veeresh K - Personal Portfolio Website

A premium, modern portfolio website for a Java Backend & Full Stack Software Engineer specializing in distributed systems, cloud architecture, and AI engineering.

## 🎯 Overview

This is a production-ready Next.js portfolio showcasing:
- **Professional Experience**: Enterprise fintech systems at Craft Silicon
- **Featured Projects**: Nimble (MSME Lending), GLOW (Loan Management), Enterprise SSO, AI Document Intelligence
- **Engineering Expertise**: Microservices, Kafka, Spring Boot, System Design, Generative AI, RAG, MCP
- **Skills**: 50+ technologies organized by category with hands-on experience tracking
- **Impact Metrics**: 18+ microservices, 6 banking clients, 300K daily Kafka events, 60% latency reduction

## 🏗️ Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Framer Motion + GSAP
- **UI Components**: React 18 with Lucide icons
- **State Management**: Zustand (optional), React Hook Form
- **Fonts**: Inter (body), Space Grotesk (headings), JetBrains Mono (code)
- **Deployment**: Vercel / GitHub Pages ready

## 📂 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Premium navigation
│   ├── Hero.tsx            # Hero section with portrait
│   ├── About.tsx           # About/interests section
│   ├── Experience.tsx      # Professional experience timeline
│   ├── Projects.tsx        # Project showcases
│   ├── Engineering.tsx     # Engineering toolkit
│   ├── Skills.tsx          # Skills by category
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   └── animations/         # Animation components
├── data/
│   ├── profile.ts          # Personal info & achievements
│   ├── projects.ts         # Project details
│   ├── experience.ts       # Professional experience
│   ├── skills.ts           # Complete skills inventory
│   └── resume.ts           # Resume data
├── lib/
│   ├── cn.ts               # Utility functions
│   ├── animations.ts       # Animation configs
│   └── constants.ts        # App constants
├── types/
│   └── index.ts            # TypeScript definitions
└── styles/
    └── globals.css         # Global styles
```

## 🎨 Design Features

- **Dark Theme**: Deep charcoal/midnight background
- **Accent Colors**: Electric blue, violet, cyan
- **Typography**: Premium font combination with strong hierarchy
- **Animations**: Smooth scroll-triggered reveals, magnetic buttons, fade-ins
- **Responsive**: Mobile-first, responsive down to 320px
- **Accessible**: Semantic HTML, WCAG contrast, keyboard navigation
- **Performance**: Image optimization, lazy loading, efficient animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/veereshkuruba-code/portfolio.git
cd portfolio

# Install dependencies
npm install

# Set up environment (if needed)
cp .env.example .env.local
```

### Development

```bash
# Start dev server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Build & Deploy

```bash
# Build for production
npm run build

# Start production server locally
npm start

# Deploy to Vercel (recommended)
npm install -g vercel
vercel

# Deploy to GitHub Pages
npm run build
# Push 'out' folder to gh-pages branch
```

## 📝 Content Management

All content is data-driven from `src/data/`:

- **Update Profile**: Edit `src/data/profile.ts`
- **Update Projects**: Edit `src/data/projects.ts`
- **Update Experience**: Edit `src/data/experience.ts`
- **Update Skills**: Edit `src/data/skills.ts`
- **Add Project Images**: Place in `public/images/`
- **Change Your Photo**: Replace `public/images/profile.jpg`

## 🎯 Key Sections

### 1. **Hero Section**
- Professional portrait
- Main headline: "Building reliable systems. Engineering meaningful experiences."
- Quick stats: 3 years, Bengaluru, Craft Silicon
- CTA buttons with hover effects
- Animated keywords

### 2. **About Me**
- Personal statement
- Engineering interests (11 curated topics)
- Working philosophy
- Responsive card layout

### 3. **Professional Experience**
- Craft Silicon (SDE)
- 7 achievement categories with expandable details
- Responsive timeline layout
- Smooth interactions

### 4. **Projects Showcase**
- 4 featured projects (3 professional, 1 personal)
- Project cards with technologies, impact metrics
- Expandable case studies
- Project-specific details and links
- Technology associations

### 5. **Engineering Toolkit**
- 15+ skill categories
- 100+ technologies tracked
- Experience levels: Hands-on, Practiced, Knowledge
- Project associations
- Searchable interface
- Dedicated AI Engineering section

### 6. **Skills**
- Organized by category
- Linked to projects
- Experience levels
- Fast filtering

### 7. **Contact**
- Functional contact form
- Email, LinkedIn, GitHub, Phone
- Form validation & submission feedback
- Responsive layout

## 🔧 Customization

### Theme Colors
Edit `tailwind.config.js`:
```js
colors: {
  accent: {
    blue: '#0ea5e9',
    violet: '#8b5cf6',
    cyan: '#06b6d4',
  }
}
```

### Fonts
Edit `app/layout.tsx`:
```tsx
// Update font imports and variables
```

### Animation Speed
Edit `src/lib/animations.ts`:
```ts
export const animationConfig = {
  duration: 0.5,  // Adjust timing
  delay: 0.1,
}
```

## 📊 SEO & Analytics

- ✅ Semantic HTML
- ✅ Meta descriptions
- ✅ Open Graph tags
- ✅ Sitemap (public/sitemap.xml)
- ✅ robots.txt
- ✅ Structured data ready
- ✅ Lazy loading images
- ✅ Core Web Vitals optimized

## 📱 Browser Support

- Chrome/Chromium (latest 2)
- Firefox (latest 2)
- Safari (latest 2)
- Edge (latest 2)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Learning Resources

Referenced Projects:
- [Brittany Chang Portfolio](https://www.brittanychiang.com/)
- [Josh Comeau Blog](https://www.joshwcomeau.com/)
- [Bruno Simon Portfolio](https://www.bruno-simon.com/)

## 📄 Resume

Your resume is integrated into the portfolio. Download link available in:
- Navigation bar ("Download Resume")
- Hero section
- Contact section

To update resume PDF:
1. Place your latest resume in `public/resume/Veeresh_K.pdf`
2. Update download links in `src/components/Navbar.tsx`

## 🤝 Contributing

This is a personal portfolio. If you're forking for learning purposes, feel free to adapt!

## 📞 Contact

- Email: veereshkuruba344@gmail.com
- Phone: +91-9652715653
- LinkedIn: https://linkedin.com/in/veeresh-kuruba
- GitHub: https://github.com/veereshkuruba

## 📄 License

Personal portfolio. Customize and deploy for your own use.

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion**
