# Littoral AI - Website

Autonomous coastal erosion monitoring powered by AI drone surveys.

## 🚀 GitHub Pages Deployment Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)
- A GitHub account

### Step-by-Step Deployment

#### 1. Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** icon (top right) → **New repository**
3. Name it `littoral-ai` (or any name you prefer)
4. Keep it **Public** (required for free GitHub Pages)
5. **Don't** initialize with README (we have files already)
6. Click **Create repository**

#### 2. Set Up the Project Locally

Open your terminal/command prompt and run:

```bash
# Navigate to where you downloaded/extracted the site files
cd littoral-site

# Install dependencies
npm install

# Test locally (optional but recommended)
npm run dev
```

Visit `http://localhost:5173` to preview locally.

#### 3. Update the Base URL

Open `vite.config.js` and update the `base` to match your repo name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/littoral-ai/',  // ← Change this to your repo name
  build: {
    outDir: 'dist',
  },
})
```

**Important:** The base must match your repository name exactly, with leading and trailing slashes.

#### 4. Initialize Git and Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Littoral AI website"

# Add your GitHub repository as remote (replace with YOUR username and repo name)
git remote add origin https://github.com/YOUR_USERNAME/littoral-ai.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### 5. Deploy to GitHub Pages

**Option A: Automatic deployment with GitHub Actions (Recommended)**

Create the file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then:
1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Source", select **Deploy from a branch**
4. Select **gh-pages** branch, **/ (root)** folder
5. Click **Save**

**Option B: Manual deployment with gh-pages package**

```bash
# Build and deploy in one command
npm run deploy
```

#### 6. Access Your Site

Your site will be live at:
```
https://YOUR_USERNAME.github.io/littoral-ai/
```

It may take 1-5 minutes for the first deployment to go live.

---

## 📁 Project Structure

```
littoral-site/
├── public/
│   ├── favicon.svg
│   └── logo-header.svg
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Solutions.jsx
│   │   ├── Technology.jsx
│   │   ├── Pricing.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Privacy.jsx
│   │   └── Terms.jsx
│   ├── App.jsx          # Main app with Header, Footer, routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Brand Colors

| Name   | Hex       | Usage                  |
|--------|-----------|------------------------|
| Drone  | `#1E2D3D` | Primary dark, headers  |
| Sensor | `#7EB5C9` | Accent, CTAs           |
| Mid    | `#5B8FA6` | Secondary accent       |
| Sand   | `#D4C5A9` | Warm accent            |

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## 📝 Customization

### Changing Content
- Edit page components in `src/pages/`
- Update navigation in `src/App.jsx`

### Changing Colors
- Edit `tailwind.config.js` to modify brand colors
- Colors are also defined inline in components

### Adding New Pages
1. Create new component in `src/pages/NewPage.jsx`
2. Import and add route in `src/App.jsx`
3. Add navigation link in the Header component

## 🔗 Pages & Routes

| Page       | Route        |
|------------|--------------|
| Home       | `/`          |
| Solutions  | `/solutions` |
| Technology | `/technology`|
| Pricing    | `/pricing`   |
| About      | `/about`     |
| Contact    | `/contact`   |
| Privacy    | `/privacy`   |
| Terms      | `/terms`     |

## ❓ Troubleshooting

**Site shows 404 after deployment:**
- Make sure the `base` in `vite.config.js` matches your repo name
- Wait a few minutes for GitHub Pages to update
- Check that gh-pages branch was created

**Styles not loading:**
- Clear browser cache
- Ensure Tailwind is properly configured

**Links not working:**
- We use HashRouter for GitHub Pages compatibility
- URLs will have `/#/` in them (this is normal)

---

## 📞 Support

For questions about the website, contact: hello@littoral.ai

---

© 2025 Littoral AI. All rights reserved.
