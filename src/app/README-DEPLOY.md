# Deploy FreelancerOS to Tencent Cloud EdgeOne Pages

## Prerequisites

1. A [Tencent Cloud EdgeOne Pages account](https://pages.edgeone.ai/) — sign up free
2. [Git](https://git-scm.com) installed on your computer
3. [Node.js](https://nodejs.org) (v18 or later) installed

## Step 1: Create project root config files

Your source code is in `C:\WINDOWS\system32\freelancer-os\src\app\`.
You need **5 config files** at the project root: `C:\WINDOWS\system32\freelancer-os\`

Open **Notepad** and create these files one by one:

### 1. `package.json`
Save as: `C:\WINDOWS\system32\freelancer-os\package.json`

```json
{
  "name": "freelanceros",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.400.0",
    "recharts": "^2.12.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

### 2. `tsconfig.json`
Save as: `C:\WINDOWS\system32\freelancer-os\tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/app/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 3. `tailwind.config.js`
Save as: `C:\WINDOWS\system32\freelancer-os\tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff", 100: "#dbeafe", 200: "#bfdbfe", 300: "#93c5fd",
          400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 700: "#1d4ed8",
          800: "#1e40af", 900: "#1e3a8a", 950: "#172554",
        },
        surface: {
          50: "#f8fafc", 100: "#f1f5f9", 200: "#e2e8f0", 300: "#cbd5e1",
          400: "#94a3b8", 500: "#64748b", 600: "#475569", 700: "#334155",
          800: "#1e293b", 900: "#0f172a",
        },
      },
    },
  },
  plugins: [],
};
```

### 4. `postcss.config.js`
Save as: `C:\WINDOWS\system32\freelancer-os\postcss.config.js`

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### 5. `next.config.js`
Save as: `C:\WINDOWS\system32\freelancer-os\next.config.js`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};
module.exports = nextConfig;
```

## Step 2: Install dependencies

Open **PowerShell** (or CMD) and run:

```powershell
cd C:\WINDOWS\system32\freelancer-os
npm install
```

This installs Next.js, React, framer-motion, lucide-react, recharts, and all dev tools.

## Step 3: Test the build locally (optional but recommended)

```powershell
npm run build
```

If you see `✓ Compiled successfully` — you're ready to deploy.

## Step 4: Push to GitHub

```powershell
cd C:\WINDOWS\system32\freelancer-os
git init
git add .
git commit -m "Initial commit"
```

Create a repo on [github.com](https://github.com), then:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/freelanceros.git
git push -u origin main
```

## Step 5: Deploy to EdgeOne Pages

1. Go to **[https://pages.edgeone.ai/](https://pages.edgeone.ai/)** and sign in
2. Click **"Create Project"** → **"Connect to Git"**
3. Authorize with GitHub and select your `freelanceros` repository
4. EdgeOne will auto-detect Next.js — keep the default settings:
   - **Build command:** `npm run build`
   - **Output directory:** `.next`
   - **Root directory:** `./`
5. Click **"Deploy"**

Your site will be live at `https://your-project.pages.dev` in about 2 minutes.

Every time you push to GitHub, EdgeOne automatically redeploys.

---

## All buttons already work

The app is fully functional with no sample data:
- **Landing page** — marketing site (public)
- **Dashboard** — shows stats based on your data
- **Clients** — add/edit/delete clients
- **Projects** — create projects with tasks, track budgets
- **Invoices** — create invoices with line items, mark paid/sent/overdue
- **Time Tracking** — start/stop timer, log hours, billable tracking
- **Expenses** — track expenses with categories, tax deductible flag
- **Insights** — AI-powered analysis (revenue, utilization, client concentration)
- **Settings** — profile, preferences, export/import data
