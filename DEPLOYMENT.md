# Veeresh K Portfolio - Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd /tmp/veeresh-portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📋 What's Included

### 8 Main Sections
1. **Navbar** - Sticky navigation with mobile menu
2. **Hero** - Featured hero section with portrait & CTAs
3. **About** - Professional bio with interests
4. **Experience** - 7 expandable experience categories
5. **Projects** - 4 featured projects with filtering
6. **Engineering** - 11 tech categories with search
7. **Contact** - Contact form with validation
8. **Footer** - Navigation & social links

### Features
✅ Dark theme with cyan/violet accents
✅ Fully responsive (mobile-first)
✅ Smooth animations (Framer Motion)
✅ Form validation & feedback
✅ SEO optimized (robots.txt, sitemap.xml)
✅ TypeScript throughout
✅ Accessibility compliant
✅ Data-driven content (no hardcoding)

## 📁 File Structure

```
src/
├── app/
│   ├── globals.css        # Global styles & animations
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Engineering.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── animations/        # Reusable animation components
├── data/
│   ├── profile.ts         # Personal info & keywords
│   ├── projects.ts        # Project details
│   ├── experience.ts
│   └── skills.ts
├── lib/
│   ├── cn.ts              # Utilities
│   ├── animations.ts      # Animation configs
│   └── constants.ts       # Navigation & data
├── types/
│   └── index.ts           # TypeScript definitions
└── styles/

public/
├── shared_image.jpg       # Professional portrait
├── Veeresh_K.pdf          # Resume
├── robots.txt             # SEO
└── sitemap.xml            # SEO
```

## 🎨 Customization

### Colors
Edit `src/app/globals.css`:
```css
:root {
  --color-primary: #0ea5e9;      /* Cyan */
  --color-secondary: #8b5cf6;    /* Violet */
  --color-accent: #06b6d4;       /* Cyan */
}
```

### Content
Edit files in `src/data/`:
- `profile.ts` - Name, bio, links
- `projects.ts` - Project details
- `experience.ts` - Work experience
- `skills.ts` - Skills data

### Navigation Links
Edit `src/lib/constants.ts`:
```typescript
export const NAVIGATION_LINKS = [
  // Add/modify links here
];
```

## 📧 Contact Form

The contact form includes:
- Client-side validation
- Loading state
- Success/error feedback
- Simulated submission

To connect to a backend:
1. Edit `handleSubmit` in `src/components/Contact.tsx`
2. Replace simulation with actual API call:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  // ... validation ...
  
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  
  // ... handle response ...
};
```

## 🔄 Resume Download

The resume download works from `public/Veeresh_K.pdf`. To update:
1. Replace the PDF file: `public/Veeresh_K.pdf`
2. No code changes needed

## 🖼️ Update Portrait

Replace `public/shared_image.jpg` with your portrait (recommended 400x500px or similar aspect ratio).

## 📱 Mobile Menu

The mobile menu is fully functional:
- Hamburger icon on screens < 768px
- Smooth slide animation
- Closes on navigation
- Touch-friendly buttons

## 🌙 Theme Toggle

Theme toggle button is prepared in Navbar. To enable:
1. Install `next-themes`: `npm install next-themes`
2. Update `src/app/layout.tsx` to use ThemeProvider
3. Update `Navbar.tsx` to use `useTheme()` hook

## 🚢 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### Traditional Server
```bash
npm run build
npm start
```

## 🔍 SEO Checklist

- ✅ robots.txt configured
- ✅ sitemap.xml created
- ✅ Meta tags in layout
- ✅ Open Graph tags
- ✅ Proper heading hierarchy
- ✅ Image alt text
- ✅ Semantic HTML

## 📊 Performance

- Google Fonts: Cached by browser
- Images: Next.js Image optimization
- CSS: Tailwind purged (only used classes)
- JavaScript: Code split by route
- Animations: GPU-accelerated (transforms)

## 🐛 Troubleshooting

### Build fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Port 3000 in use
```bash
PORT=3001 npm run dev
```

### TypeScript errors
Check `tsconfig.json` - strict mode may be too strict. Set `"strict": false` if needed.

## 📞 Support

For issues with:
- **Components** - Check component implementation
- **Styling** - Check Tailwind classes and CSS
- **Data** - Check src/data files
- **Deployment** - Check framework docs (Next.js)

## 📄 Additional Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript Docs](https://www.typescriptlang.org/)

---

**Version**: 1.0.0
**Last Updated**: December 19, 2026
**Status**: ✅ Production Ready
