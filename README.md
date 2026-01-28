# Barakah - Islamic Merchandise Store

A modern, responsive e-commerce website built with React for selling authentic Islamic merchandise including prayer caps, tasbeeh beads, Islamic books, and accessories.

## Features

- **Modern Design**: Clean, Islamic-themed design with green color scheme
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Product Catalog**: Browse products by categories with search and filtering
- **Shopping Cart**: Add, remove, and update quantities with real-time updates
- **Smooth Checkout**: Complete checkout process ready for payment gateway integration
- **State Management**: React Context API for cart management
- **Routing**: React Router for seamless navigation

## Product Categories

- **Prayer Caps**: Premium quality prayer caps in various colors and styles
- **Tasbeeh Beads**: Wooden, crystal, and olive wood tasbeeh beads
- **Islamic Books**: Quran, Hadith collections, and Islamic literature
- **Prayer Accessories**: Prayer mats, miswak, and other accessories

## Technology Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Icons**: React Icons
- **Styling**: CSS3 with modern features
- **State Management**: React Context API
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Footer.js       # Site footer
│   └── ProductCard.js  # Product display card
├── context/            # React Context for state management
│   └── CartContext.js  # Shopping cart state management
├── data/               # Static data
│   └── products.js     # Product and category data
├── pages/              # Page components
│   ├── Home.js         # Landing page
│   ├── Products.js     # Product catalog
│   ├── Cart.js         # Shopping cart
│   ├── Checkout.js      # Checkout process
│   └── CheckoutSuccess.js # Order confirmation
├── App.js              # Main app component
├── index.js            # App entry point
└── index.css           # Global styles
```

## Key Features Explained

### Shopping Cart
- Add products to cart from any product card
- View cart with item details and quantities
- Update quantities or remove items
- Real-time total calculation
- Persistent cart state during session

### Product Catalog
- Filter products by category
- Search products by name or description
- Sort by price or name
- Responsive grid layout
- Product availability status

### Checkout Process
- Multi-step checkout form
- Personal information collection
- Shipping address form
- Payment information (ready for gateway integration)
- Form validation and error handling
- Order confirmation page

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized for all screen sizes

## Customization

### Adding New Products
Edit `src/data/products.js` to add new products:

```javascript
{
  id: 13,
  name: "New Product Name",
  category: "Category Name",
  price: 29.99,
  image: "https://example.com/image.jpg",
  description: "Product description",
  inStock: true
}
```

### Adding New Categories
Add new categories to the categories array in `src/data/products.js`:

```javascript
{ id: 5, name: "New Category", icon: "🆕" }
```

### Styling Customization
- Main colors are defined in `src/index.css`
- Primary color: `#2c5530` (Islamic green)
- Secondary color: `#4CAF50` (lighter green)
- Update CSS custom properties for easy theming

## Payment Gateway Integration

The checkout process is designed to be easily integrated with payment gateways:

1. **Stripe**: Replace the mock payment processing in `Checkout.js` with Stripe Elements
2. **PayPal**: Add PayPal SDK and integrate with the existing form
3. **Other Gateways**: Modify the `handleSubmit` function in `Checkout.js`

Example Stripe integration:
```javascript
// In Checkout.js handleSubmit function
const { error } = await stripe.confirmCardPayment(clientSecret, {
  payment_method: {
    card: elements.getElement(CardElement),
    billing_details: {
      name: formData.cardName,
    },
  }
});
```

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project
2. Drag the `build` folder to Netlify
3. Configure custom domain if needed

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "homepage": "https://yourusername.github.io/islamic-merchandise-store",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Run: `npm run deploy`

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Progressive Web App (PWA) features

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please contact:
- Email: info@islamicmerchandise.com
- Phone: +1 (555) 123-4567

---

**May Allah bless your business and make it successful!** 🤲
