# Cybercept - Cybersecurity Services Website

A modern, responsive website for Cybercept cybersecurity services built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional cybersecurity-themed interface
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Professional Animations**: Smooth Motion animations for enhanced UX
- **Interactive Components**: Expandable service towers, animated elements
- **Service Showcase**: 10 specialized cybersecurity service towers
- **Contact Integration**: Direct links to support and social media
- **Performance Optimized**: Fast loading with Vite build system

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Motion (Framer Motion)
- **Build Tool**: Vite
- **UI Components**: Custom components with Lucide React icons
- **Package Manager**: pnpm

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16 or higher)
- **pnpm** (recommended) or npm
- **Git** (for version control)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/KronosWasTaken/Cybercept.git
cd Cybercept
```

### 2. Install Dependencies

Using pnpm (recommended):
```bash
pnpm install
```

Or using npm:
```bash
npm install
```

### 3. Start Development Server

```bash
pnpm dev
```

Or using npm:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

### 4. Build for Production

```bash
pnpm build
```

Or using npm:
```bash
npm run build
```

### 5. Preview Production Build

```bash
pnpm preview
```

Or using npm:
```bash
npm run preview
```

## 📁 Project Structure

```
Cybercept/
├── public/                     # Static assets
│   ├── lovable-uploads/        # Image assets
│   └── cybercept.svg          # Company logo
├── src/
│   ├── animations/           # Motion animation configurations
│   │   ├── fadeIn.ts        # Fade in animations
│   │   ├── stagger.ts       # Staggered animations
│   │   ├── hover.ts         # Hover effects
│   │   ├── scroll.ts        # Scroll-triggered animations
│   │   ├── loading.ts       # Loading animations
│   │   └── index.ts         # Animation exports
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── Header.tsx        # Navigation header
│   │   ├── HeroSection.tsx   # Hero banner
│   │   ├── AboutSection.tsx  # About content
│   │   ├── ServicesSection.tsx # Main services
│   │   ├── ServiceTowersSection.tsx # Service towers (1-10)
│   │   ├── SOCSection.tsx    # SOC services
│   │   ├── OtherServicesSection.tsx # Additional services
│   │   └── FooterSection.tsx  # Footer with contact info
│   ├── pages/                # Page components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # App entry point
│   └── index.css             # Global styles
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies and scripts
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## 🎨 Customization

### Colors
The website uses a custom color scheme defined in `src/index.css`:
- **Primary**: #0d6efd (Blue accent)
- **Cyber Green**: Custom green for highlights
- **Dark Theme**: Professional dark background

### Adding New Services
To add new services to the service towers:

1. Open `src/components/ServiceTowersSection.tsx`
2. Add new service objects to the `serviceTowers` array
3. Follow the existing pattern for structure

### Adding Animations
To add new animations:

1. Create animation variants in `src/animations/`
2. Import and use in components with `motion` components
3. Use `whileInView` for scroll-triggered animations
4. Use `whileHover` for hover effects

### Updating Contact Information
Edit `src/components/FooterSection.tsx` to update:
- Company name
- Contact email
- Phone number
- Social media links

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Netlify
1. Build the project: `pnpm build`
2. Deploy the `dist` folder to Netlify
3. Configure redirects for SPA routing

### Manual Deployment
1. Run `pnpm build`
2. Upload the contents of the `dist` folder to your web server
3. Configure your server to serve `index.html` for all routes

## 🛠️ Development Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint

# Type check
pnpm type-check
```

## 📞 Support

For technical support or questions:
- **Email**: support@cybercept.com
- **Phone**: 573.550.9350

## 📄 License

This project is proprietary software. All rights reserved.

---

**Cybercept** - Protecting your digital future with comprehensive cybersecurity solutions.