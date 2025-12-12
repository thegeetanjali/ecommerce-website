# Denvick - Premium Ecommerce Store

A modern, responsive ecommerce website built with React, featuring a clean design and smooth user experience. The store displays prices in Indian Rupees (₹) and showcases premium products with attractive sale offers. The platform includes a secure authentication system and protected routes for enhanced user experience.

## Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **User Authentication**: Secure login/logout functionality with protected routes
- **Contact System**: Protected contact form for authenticated users
- **Product Catalog**: Browse products with filtering and search capabilities
- **Shopping Cart**: Add, remove, and manage items in your cart
- **Product Details**: Detailed product pages with images and specifications
- **Hero Section**: Dynamic product showcase with real images and sale information
- **Sale System**: Featured products with discount badges and original/sale price display
- **Indian Currency**: All prices displayed in Indian Rupees (₹)
- **Context API**: State management for cart, wishlist, and authentication
- **Styled Components**: Modern CSS-in-JS styling approach

## Technologies Used

- React 18
- React Router DOM
- Styled Components
- Framer Motion (animations)
- React Icons
- Context API for state management

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd d:\Project\ecommerce-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Hero.js         # Hero section
│   ├── FeaturedSection.js # Features showcase
│   ├── ProductGrid.js  # Product listing
│   └── Footer.js       # Footer component
├── pages/              # Page components
│   ├── Home.js         # Homepage
│   ├── ProductDetail.js # Product detail page
│   └── Cart.js         # Shopping cart page
├── context/            # React Context
│   └── CartContext.js  # Cart state management
├── data/               # Static data
│   └── products.js     # Product data
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## Authentication

The application includes a secure authentication system:

- Protected routes that require user login
- Login page with form validation
- Persistent session management
- Secure redirects after authentication

### Demo Credentials
For testing purposes, you can use any non-empty email and password combination to log in.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Features Overview

### Homepage
- **Hero section** with gradient background featuring:
  - Real product images from the product catalog
  - Dynamic sale badges with discount percentages (17-20% OFF)
  - Original prices (strikethrough) and sale prices in ₹
  - Featured new launches and popular products
- **Featured benefits section** highlighting:
  - Free shipping on orders over ₹50
  - Secure payment processing
  - 30-day return policy
  - 24/7 customer support
- **Product grid** with category filtering (Electronics, Accessories)

### Product Pages
- Detailed product information with prices in ₹
- High-quality product images
- Add to cart and wishlist functionality
- Stock status indicators
- Product ratings and reviews
- Key features listing

### Shopping Cart & Wishlist
- View cart items with ₹ pricing
- Update quantities and remove items
- Wishlist functionality for saving favorite products
- Order summary calculations in Indian Rupees

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interface

## Customization

### Adding New Products
Edit `src/data/products.js` to add new products with the following structure:

```javascript
{
  id: unique_id,
  name: "Product Name",
  price: 99, // Price in Indian Rupees (₹)
  image: "image_url", // High-quality product image URL
  category: "Category", // Electronics or Accessories
  description: "Product description",
  features: ["Feature 1", "Feature 2"],
  inStock: true,
  rating: 4.5
}
```

### Hero Section Configuration
The Hero section automatically displays featured products with sale information. To customize the featured products and their sale prices, edit the `featuredProducts` array in `src/components/Hero.js`:

```javascript
const featuredProducts = [
  {
    ...products[0], // Use existing product data
    salePrice: 249, // Sale price in ₹
    discount: "17% OFF", // Discount percentage
    isNewLaunch: true // Mark as new launch
  }
];
```

### Styling
The project uses Styled Components for styling. Each component has its styles defined within the same file for better maintainability.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
