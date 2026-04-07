# E-Commerce Catalog Page

A Next.js e-commerce catalog page with filter functionality, localStorage persistence, and responsive design.

## Features

- **Category/Sub Category/Brand Filtering**: Hierarchical filter system with dropdown menus
- **LocalStorage Persistence**: Filter selections are saved and restored on page reload
- **Reset Button**: Clear all filters with one click
- **Responsive Design**: 
  - Desktop: Table view with all columns
  - Mobile: Card-based grid layout
- **Data Source**: JSON-based product data with categories, sub-categories, brands, and products

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/app/
├── page.tsx          # Main catalog page with filters
├── layout.tsx        # Root layout
├── globals.css       # Global styles
├── loading.tsx      # Loading state
├── error.tsx        # Error boundary
├── data/
│   └── data.json    # Product data (categories, sub-categories, brands, products)
└── api/
    └── route.ts     # API route (if needed)
```

## Filter System

- **Main Category**: Electronics, Apparel
- **Sub Category**: Filtered based on selected main category
- **Brand**: Filtered based on selected sub category
- **Reset**: Clears all filters and localStorage

## Screenshoots

![Image1](./public/Screenshot%202026-04-07%20232808.png)


![Image2](./public/Screenshot%202026-04-07%20233124.png)