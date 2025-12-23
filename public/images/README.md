# Custom Images for Ignis Primus

This folder contains all custom images for the website.

## Folder Structure

- `hero/` - Hero section background images for all pages
- `sections/` - Images used in various sections (About, Solutions, etc.)
- `logos/` - Company logos, partner logos, and branding assets

## Usage

To use these images in your components, import them like this:

```tsx
import Image from 'next/image';

<Image
  src="/images/hero/your-image.jpg"
  alt="Description"
  width={1920}
  height={1080}
/>
```

Or for background images in PremiumHero:

```tsx
<PremiumHero
  imageUrl="/images/hero/about.jpg"
  imageAlt="About Ignis Primus"
  // ... other props
/>
```

## Recommended Image Sizes

- **Hero backgrounds**: 2560x1440px (or larger)
- **Section images**: 1920x1080px
- **Logos**: SVG preferred, or PNG at 500x500px minimum

## Supported Formats

- `.jpg` / `.jpeg`
- `.png`
- `.webp` (recommended for best performance)
- `.svg` (for logos and icons)

