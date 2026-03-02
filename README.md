# Omniflow - Modern Industrial Corporate Website

A professional Next.js website for industrial/engineering companies, built with modern design principles, high information density, and optimized for B2B audiences.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS (custom industrial theme)
- **Language**: TypeScript
- **Export**: Static Site Generation (SSG)

## Features

- ✅ Compact, high-density layouts optimized for industrial B2B
- ✅ Grid-based service and industry sections
- ✅ Two-column hero with stats highlights
- ✅ Responsive design with mobile navigation
- ✅ Static contact form
- ✅ Custom Tailwind theme (navy blues, industrial grays, accent orange/red)
- ✅ SEO-optimized metadata
- ✅ Fast static site export

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This generates a static export in the `/out` directory.

### Preview Production Build

```bash
npm run start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Homepage with all sections
│   └── globals.css         # Tailwind base styles
├── components/
│   ├── Header.tsx          # Navigation component
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
├── tailwind.config.ts      # Custom industrial theme
├── next.config.ts          # Static export config
└── tsconfig.json           # TypeScript config
```

## Sections

1. **Hero** - Two-column layout with headline, description, and stats badges
2. **About** - Two-column factual company information
3. **Services** - 3-column grid of product/service offerings
4. **Industries** - 6-column compact grid of sectors served
5. **Strengths** - 4-column grid highlighting competitive advantages
6. **Contact** - Two-column with contact info and static form

## Customization

### Update Content

All content is currently placeholder text based on reference images. Update the following:

- Company name, logo, and tagline in [Header.tsx](components/Header.tsx) and [Footer.tsx](components/Footer.tsx)
- Services/products in the Services section of [page.tsx](app/page.tsx)
- Industries list in the Industries section
- Contact information in Footer and Contact section
- About company description

### Color Scheme

Customize colors in [tailwind.config.ts](tailwind.config.ts):

- `primary.*` - Navy blue shades
- `accent.*` - Orange/red call-to-action colors
- `industrial.gray.*` - Neutral grays

### Spacing

Adjust section padding in [globals.css](app/globals.css):

- `.section-padding` - Standard sections (48-64px)
- `.hero-padding` - Hero section (64-80px)

## Design Principles

- **High Information Density** - Efficient use of space, minimal empty gaps
- **Grid-Based Layouts** - Multi-column sections with clear structure
- **Professional Industrial Aesthetic** - Credible for B2B engineering audiences
- **Modern but Not Trendy** - Clean, functional, operational feel
- **Mobile Responsive** - Adapts gracefully to all screen sizes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Screenshot

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/3c655447-b190-4f13-a641-84ad131f0fdf" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/c8512a1e-043e-4d9e-94b2-70c5ab016c69" />


## License

Private project - All rights reserved
