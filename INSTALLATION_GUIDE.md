# 📦 Installation Guide - Windows/macOS/Linux

## ✅ Fixed! npm install error resolved

The issue was a missing dependency (`tailwindcss-animate`). This has been fixed and pushed to GitHub.

---

## 🚀 Fresh Installation Steps

### **Step 1: Pull the Latest Code**
```bash
cd D:\veeresh\Portfolio\portfolio
git pull origin master
```

### **Step 2: Clear npm Cache (Windows)**
```bash
npm cache clean --force
```

### **Step 3: Delete Old node_modules**
```bash
# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# macOS/Linux
rm -rf node_modules package-lock.json
```

### **Step 4: Fresh Install**
```bash
npm install
```

---

## 🎯 If You Still Get Errors

**Option A: Use npm ci (more reliable)**
```bash
npm ci
```

**Option B: Force rebuild**
```bash
npm install --force
```

**Option C: Completely nuke and reinstall**
```bash
# Windows (PowerShell - run as Admin)
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm cache clean --force
npm install
```

---

## ✨ Verify Installation

After install completes, verify it worked:
```bash
npm run dev
```

You should see:
```
> next dev
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

Then open http://localhost:3000 in your browser! 🎉

---

## 📱 Project Structure

```
portfolio/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/       # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   └── ...
│   ├── data/            # Content (easy to edit!)
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── skills.ts
│   └── utils/           # Utilities
├── public/              # Static files
│   ├── images/
│   └── Veeresh_K.pdf
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## 🎨 Customizing Your Content

**Edit these files to update your portfolio:**

1. **Personal Info:** `src/data/profile.ts`
2. **Projects:** `src/data/projects.ts`
3. **Experience:** `src/data/experience.ts`
4. **Skills/Technologies:** `src/data/skills.ts`

Just edit and save—changes appear instantly with hot reload! 🔥

---

## 🚀 Build & Deploy

**Local Build:**
```bash
npm run build
npm start
```

**Deploy to Vercel:**
1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repo: `veereshkuruba-code/portfolio`
4. Click "Deploy"
5. Done! Get your live URL in ~2 minutes

---

## ❓ Troubleshooting

| Error | Solution |
|-------|----------|
| `npm ERR! Invalid Version` | Run `npm cache clean --force` then delete node_modules and package-lock.json |
| `Next.js build fails` | Run `npm install` again or use `npm ci` |
| `Port 3000 already in use` | Kill the process: `npx kill-port 3000` or use different port: `npm run dev -- -p 3001` |
| `Tailwind classes not applying` | Rebuild: `npm run build` |

---

## 📞 Need Help?

- Check the README.md for detailed docs
- Review DEPLOYMENT.md for Vercel setup
- All files and components are well-documented

Happy coding! 🚀
