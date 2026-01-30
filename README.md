# Invictus Connect Landing Page

A modern, high-performance landing page for roofing lead generation services. Built with Next.js 13, TypeScript, and Tailwind CSS, featuring smooth animations, responsive design, and optimized for conversions.

## 🚀 Features

- **Modern Design**: Dark theme with glassmorphism effects and smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast Performance**: Built with Next.js 13 for optimal performance
- **SEO Optimized**: Proper metadata and semantic HTML
- **Interactive Elements**: Smooth scroll animations using Framer Motion
- **Booking Integration**: Calendly integration for strategy call bookings
- **Legal Pages**: Privacy Policy, Terms of Service, and Cookie Policy included

## 🛠️ Tech Stack

- **Framework**: Next.js 13.5.1
- **Language**: TypeScript 5.2.2
- **Styling**: Tailwind CSS 3.3.3
- **Animations**: Framer Motion 10.18.0
- **UI Components**: Radix UI components
- **Icons**: Lucide React
- **Deployment**: Netlify (configured)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Invictus-Connect-Landing
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 🎨 Customization Guide

Before deploying, you need to replace the following placeholder values with your actual business information:

### 1. Company/Brand Name
Replace **"Invictus Connect"** in:
- `app/layout.tsx` (metadata title)
- `components/Footer.tsx` (brand statement, copyright)
- `app/terms/page.tsx` (terms content)
- `app/cookies/page.tsx` (cookies policy)

### 2. Contact Email
Replace **"griffinb@invictusconnect.com"** in:
- `components/Footer.tsx` (contact section)
- `app/privacy/page.tsx` (privacy policy contact)

### 3. Calendly Booking Link
Replace the Calendly URL in:
- `app/book-call/page.tsx` (line 84)
- Current: `https://calendly.com/hasnainaftab87/30min`
- Replace with your own Calendly booking link

### 4. Social Media Links
Update social media URLs in:
- `components/Footer.tsx` (lines 62-64)
- Replace `href="#"` with your actual Facebook, Instagram, and Twitter profile URLs

### 5. Images
- **Logo**: Replace `public/image.webp` with your company logo
- **Hero Image**: Replace the Pexels stock photo in `app/page.tsx` (line 262) with your own image
- **Favicon**: Update `public/favicon.png` with your brand favicon

### 6. Metadata & SEO
Update in `app/layout.tsx`:
- Page title
- Meta description
- Ensure it reflects your actual business

### 7. Legal Pages Dates
Update "Last updated" dates in:
- `app/privacy/page.tsx`
- `app/terms/page.tsx`
- `app/cookies/page.tsx`

## 📁 Project Structure

```
Invictus-Connect-Landing/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── book-call/         # Booking page with Calendly
│   ├── cookies/           # Cookie policy page
│   ├── privacy/           # Privacy policy page
│   ├── services/          # Services page
│   ├── terms/             # Terms of service page
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # Reusable UI components (shadcn/ui)
│   ├── Footer.tsx         # Footer component
│   └── Header.tsx         # Navigation header
├── public/                # Static assets
│   ├── favicon.png        # Site favicon
│   └── image.webp         # Logo image
├── lib/                   # Utility functions
└── hooks/                 # Custom React hooks
```

## 🚢 Deployment

### Netlify Deployment

This project is configured for Netlify deployment with `netlify.toml`. To deploy:

1. Push your code to a Git repository
2. Connect your repository to Netlify
3. Netlify will automatically detect Next.js and deploy

### Manual Build

```bash
npm run build
```

The production build will be in the `.next` folder.

## 🎯 Key Pages

- **Homepage** (`/`): Main landing page with hero, services, and CTA sections
- **Services** (`/services`): Detailed service offerings
- **About** (`/about`): Company information and approach
- **Book Call** (`/book-call`): Calendly booking integration
- **Privacy Policy** (`/privacy`): Privacy policy page
- **Terms of Service** (`/terms`): Terms and conditions
- **Cookie Policy** (`/cookies`): Cookie usage policy

## 🔧 Configuration

### Tailwind CSS
Configuration is in `tailwind.config.ts`. Custom colors and animations are defined here.

### TypeScript
TypeScript configuration is in `tsconfig.json`. Strict mode is enabled for type safety.

### ESLint
ESLint configuration is in `.eslintrc.json` with Next.js recommended rules.

## 📝 Notes

- The development server is configured to run on a specific hostname (192.168.0.106). You may want to change this in `package.json` if needed.
- All animations use Framer Motion for smooth, performant transitions.
- The design uses a dark theme with glassmorphism effects for a modern look.
- All UI components are from shadcn/ui and are fully customizable.

## 📄 License

This project is private and proprietary.

## 🤝 Support

For questions or issues, please contact the development team.

---

**Last Updated**: January 2026
