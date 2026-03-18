# IYVIX Shopify Theme

A modern, luxurious Shopify theme featuring a dark aesthetic with gold accents. Perfect for curated product marketplaces, fashion brands, and premium e-commerce stores.

## Features

### 🎨 Design
- **Dark Theme** with elegant gold accents
- **Responsive Design** that looks great on all devices
- **Modern Layout** with smooth animations and transitions
- **GPU-Accelerated** cursor for smooth interactions

### 💻 Functionality
- **Dynamic Navigation** - Customize all navigation links from theme settings
- **Featured Products** - Display tagged products with customizable count
- **Breadcrumb Navigation** - Easy navigation on product and collection pages
- **Product Variants** - Display and select product variants
- **Cart Counter** - Real-time cart item count in header
- **Newsletter Signup** - Integrated newsletter section
- **Social Media Links** - Add social profiles in footer settings
- **Multi-Image Products** - Display product image gallery

### 📱 Pages
- **Home** - Landing page with featured products and collections preview
- **Product** - Detailed product view with images, description, and variants
- **Collection** - Browse products by collection with pagination
- **About** - Pre-built about page template
- **Contact** - Contact form with business info

### ⚙️ Customization
All theme options are available in the Shopify Theme Editor:

**Theme Settings:**
- Store name
- Primary color (accent color)
- Background color
- Text color

**Navigation:**
- Up to 4 customizable navigation links
- Set custom URLs for each link

**Footer:**
- Social media links (Facebook, Instagram, Twitter)
- Custom about/contact page URLs

**Sections:**
- Featured Products - Customize heading, tag filter, and product count
- Newsletter - Customize heading, description, and button text

## Installation

1. Download or clone this theme
2. Upload to your Shopify store using the theme editor
3. Customize settings and content in the Shopify Theme Editor

## File Structure

```
├── assets/
│   ├── styles.css        - Main stylesheet
│   └── scripts.js        - JavaScript functionality
├── config/
│   └── settings_schema.json - Theme settings configuration
├── layout/
│   └── theme.liquid      - Main layout template
├── locales/
│   └── en.default.json   - Language translations
├── sections/
│   ├── header.liquid     - Header with navigation
│   ├── footer.liquid     - Footer with links and social
│   ├── featured-products.liquid - Featured products section
│   └── newsletter.liquid - Newsletter signup
├── templates/
│   ├── index.liquid      - Home page
│   ├── product.liquid    - Product page
│   ├── collection.liquid - Collection page
│   ├── page.about.liquid - About page
│   └── page.contact.liquid - Contact page
└── README.md
```

## Customization Guide

### Colors
Edit the CSS variables in `assets/styles.css`:
- `--ink`: Background color
- `--text`: Primary text color
- `--muted`: Secondary text color
- `--gold`: Accent color (default: #c9a84c)

### Navigation
Configure navigation links in the Shopify Theme Editor under "Theme Settings" → "Navigation"

### Featured Products
1. Tag products with your chosen tag (default: "featured")
2. Go to Theme Editor → "Featured Products" section
3. Adjust the tag and number of products to display

### Fonts
Default fonts: Inter (sans-serif), Cormorant Garamond (brand/heading)

To change fonts, replace the font imports in `theme.liquid` or CSS

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- **Optimized CSS** - Inline critical styles
- **Minimal JavaScript** - Only essential features
- **Image Optimization** - Responsive image sizes
- **Caching** - Leverages browser caching

## Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## Product Requirements

- Feature images for products
- Product variants (for variant selection)
- Product tags (for featured products filtering)
- Collections set up in Shopify

## Tips & Tricks

1. **Featured Products** - Add the "featured" tag to products you want to highlight
2. **Product Images** - Use high-quality images (at least 600x600px)
3. **Descriptions** - Use markdown in product descriptions for formatting
4. **SEO** - All templates support Shopify's built-in SEO features

## Support & Customization

For custom modifications or support, contact your Shopify developer.

## License

All rights reserved © IYVIX
