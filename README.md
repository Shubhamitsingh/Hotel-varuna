# Hotel Varuna - Modern Website

A beautiful, modern, and responsive website for Hotel Varuna, Varanasi built with React.js.

## Features

- 🎨 Modern and attractive UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎭 Smooth animations and transitions
- 🏨 Detailed room information and amenities
- 📧 Contact form
- 🗺️ Google Maps integration
- 🌐 Social media integration

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
hotel-varuna/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Accommodation.jsx
│   │   ├── Facilities.jsx
│   │   ├── Events.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- React 18
- Vite
- React Router DOM
- React Icons
- CSS3 (Custom Properties, Flexbox, Grid)

## Customization

### Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #8B4513;
  --secondary-color: #D4AF37;
  --accent-color: #2C1810;
  /* ... */
}
```

### Images

Replace image URLs in the components with your own hosted images or add them to the `public` folder.

### Contact Form

The contact form currently shows an alert. To make it functional, integrate with a backend service or email service provider.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Hotel Varuna. All rights reserved.
