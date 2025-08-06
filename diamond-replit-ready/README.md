# 💎 Diamond Website - Replit Optimized

The official website for Diamond ($DMND) - the memecoin that broke free from Pepe's shadow.

**🎯 This version is specifically optimized for Replit deployment!**

## 🚀 Quick Start in Replit

### Method 1: GitHub Import (Recommended)
1. Upload all these files to your GitHub repository
2. In Replit, click "Create Repl" → "Import from GitHub"
3. Paste your repository URL
4. Replit will auto-detect it as a Node.js project

### Method 2: Direct Upload
1. Create a new "Node.js" Repl in Replit
2. Delete all default files
3. Upload all files from this package
4. Maintain the folder structure

### Installation & Running
```bash
npm install
npm run dev
```

Your site will be available at: `https://[repl-name].[username].repl.co`

## ✨ Features

- **Interactive Mouse Tracking**: Diamond character follows your mouse with gentle 3D tilts
- **Base Blockchain Theme**: Official Base blue color scheme and branding
- **Premium Animations**: Smooth scroll animations and floating particles
- **Glassmorphism Design**: Modern glass card effects throughout
- **Responsive Design**: Works perfectly on desktop and mobile
- **Performance Optimized**: Smooth 60fps animations

## 🔧 Replit Optimizations

This version has been specifically optimized for Replit:

### ✅ Fixed Dependencies
- Removed problematic packages that require Python/node-gyp
- Simplified to core React + Framer Motion + Tailwind
- No more compilation errors!

### ✅ Replit Configuration
- Added `--host 0.0.0.0` for proper external access
- Optimized build configuration for Replit environment
- Simplified development dependencies

### ✅ Maintained All Features
- Mouse tracking on Diamond character ✅
- Gradient text animation ✅
- Floating particles ✅
- All sections and content ✅
- Professional Diamond assets ✅
- Base blue color scheme ✅

## 📁 Project Structure

```
diamond-website/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/           # All Diamond images
│   ├── App.jsx          # Main application
│   ├── App.css          # Styling and animations
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind imports
├── package.json         # Simplified dependencies
├── vite.config.js       # Replit-optimized config
├── tailwind.config.js   # Tailwind configuration
└── README.md           # This file
```

## 🎨 Key Features

### Mouse Tracking
The Diamond character image responds to mouse movement with subtle 3D rotations while maintaining its floating animation.

### Base Blockchain Integration
- Official Base blue color scheme (#0000ff)
- "Built on Base" branding throughout
- Base-optimized performance

### Professional Assets
- High-quality Diamond character illustrations
- Optimized image formats
- Professional memecoin artwork

## 🛠 Tech Stack

- **React 18** - Latest stable React
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

## 🚀 Deployment

### Replit (Primary)
1. Follow the Quick Start guide above
2. Your site will be automatically deployed at your Repl URL

### Other Platforms
- **Vercel**: Connect GitHub repo for auto-deployment
- **Netlify**: Build and upload `dist` folder
- **GitHub Pages**: Enable Pages in repository settings

## 🎯 Performance

- **Optimized Images**: All images compressed for web
- **Simplified Dependencies**: No unnecessary packages
- **60fps Animations**: Smooth performance on all devices
- **Replit-Ready**: No compilation errors

## 🔧 Customization

### Colors
Base blue colors are defined in `src/App.css`:
```css
:root {
  --base-blue: #0000ff;
  --base-cerulean: #3c8aff;
}
```

### Animations
Particle count can be adjusted in `src/App.jsx`:
```javascript
// Line 45: Reduce particles for better performance
const particles = Array.from({ length: 15 }, ...
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🆘 Troubleshooting

### If you get dependency errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

### If images don't load:
- Verify all images are in `src/assets/` folder
- Check file names match exactly (case-sensitive)

### If styles don't apply:
```bash
npm run build
```

## 🌟 Built with ❤️ for the Diamond Community

**Diamond** - The memecoin that's done playing second fiddle to anyone.

---

**Contract Address**: `0x475e372b23D75A745bCEb431107167F2583AdA4C`

**Built on Base** | **Powered by Community** | **Destined for Greatness**

