# NEXORA — Modern E-Commerce Storefront

NEXORA is a modern, responsive e-commerce storefront built with React. It features a bold contemporary design, dynamic product listings, category filtering, search functionality, and a persistent shopping cart with a simulated checkout experience.

Link- https://nexora-dev-eight.vercel.app/

## ✨ Features

- **Dynamic Products:** Fetches product information from FakeStoreAPI.
- **Product Catalogue:** Displays product images, prices, ratings, and badges.
- **Search:** Search products by their names.
- **Category Filtering:** Filter products by Electronics, Jewelry, and Clothing.
- **Shopping Cart:** Add, remove, and update product quantities.
- **Persistent Cart:** Cart data is saved using Local Storage.
- **Price Calculation:** Automatically calculates subtotal, 8% tax, shipping charges, and total.
- **Free Shipping:** Free shipping on orders above ₹4,250.
- **Checkout:** Simulated checkout with form validation and order confirmation.
- **Lazy Loading:** Optimizes image loading using native browser lazy loading.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

- React.js
- JavaScript (ES6+)
- Vite
- CSS3
- React Icons
- FakeStoreAPI
- Browser Local Storage

## 🎨 Design

NEXORA follows a bold contemporary visual style with:

- Minimal and modern layouts
- Off-white background with dark typography
- Orange and yellow accent colors
- Space Grotesk and DM Sans typography
- Responsive product cards and navigation
- Smooth hover interactions

## 💰 Currency Conversion

Product prices are fetched from FakeStoreAPI in USD and converted to INR for display.

**Note:** The project currently uses a fixed demonstration conversion rate of ₹85 per USD. It is not a live exchange rate.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Install project dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL provided by Vite in your browser.

### Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📡 API Reference

NEXORA uses the FakeStoreAPI to retrieve product information.

**Endpoint:**  
https://fakestoreapi.com/products

The API provides product details including titles, descriptions, categories, images, prices, and ratings.

## 📱 Responsive Design

The storefront is designed to work across:

- Desktop screens
- Tablets
- Mobile devices

## ⚠️ Project Limitations

- Checkout is simulated; no real payment gateway is integrated.
- Orders are not stored in a backend database.
- Product information depends on FakeStoreAPI availability.
- Currency conversion uses a fixed demonstration rate.

## 🔮 Future Improvements

- User authentication and accounts
- Backend integration
- Real payment gateway
- Order history and tracking
- Wishlist functionality
- Live currency conversion

## 👨‍💻 Author

**Adarsha Naskar**

B.Tech Computer Science and Engineering Student

---

_Built with React and a passion for creating modern web experiences._
