# Cybersigil Designs - Retro HTML E-commerce Site

Welcome to Cybersigil Designs - a retro HTML e-commerce site for selling digital HTML-based products like Everskies profile widgets and layouts, Tumblr themes, and Neocities/Nekoweb themes and widgets.

## Features

- Retro HTML aesthetic with Y2K gothic design
- Monochrome color scheme with glowing red accents
- Ethereal fog background effects
- Cybersigil designs throughout the interface
- Fully responsive design
- Stripe payment integration
- Serverless functions for payment processing
- Product categories: Everskies Widgets, Tumblr Themes, Neocities/Nekoweb Themes

## Tech Stack

- HTML5, CSS3, JavaScript (ES6+)
- Stripe API for payment processing
- Netlify Functions for serverless backend
- Google Fonts (VT323 for retro feel)

## Setup Instructions

### Prerequisites

- Node.js (for local development)
- Stripe account for payment processing
- Netlify account for deployment

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/cybersigil-designs.git
cd cybersigil-designs
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with your Stripe keys:
```
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

4. Run the development server:
```bash
netlify dev
```

### Deployment to Netlify

1. Push your code to a GitHub repository
2. Connect your repository to Netlify
3. In Netlify build settings, set:
   - Build command: `echo "Build completed"`
   - Publish directory: `.` (root directory)
4. Add environment variables in Netlify dashboard:
   - `STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
5. Deploy!

### Stripe Configuration

1. Create a Stripe account at [https://stripe.com](https://stripe.com)
2. Get your API keys from the Stripe Dashboard
3. Configure webhook endpoints:
   - Endpoint: `https://yourdomain.com/.netlify/functions/stripe-webhook`
   - Events to listen for: `checkout.session.completed`

## Project Structure

```
cybersigil-designs/
├── index.html              # Homepage
├── products.html           # Product listings
├── product-detail.html     # Product detail template
├── thank-you.html          # Post-purchase page
├── 404.html               # Custom error page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # Main JavaScript
├── functions/
│   ├── create-checkout-session.js  # Create Stripe checkout session
│   ├── stripe-redirect.js          # Handle Stripe redirect
│   └── stripe-webhook.js           # Process payment webhooks
└── README.md
```

## Customization

### Adding New Products

To add new products, update the product listings in `products.html` and adjust the pricing logic in the serverless functions.

### Styling

The CSS uses a monochrome retro aesthetic with the following color variables:
- `--black: #000000`
- `--deep-gray-1: #1a1a1a`
- `--deep-gray-2: #2a2a2a`
- `--mid-gray: #4d4d4d`
- `--light-gray: #808080`
- `--silver: #c0c0c0`
- `--white: #ffffff`
- `--red: #ff0000`
- `--dark-red: #cc0000`

### Cybersigil Elements

Custom SVG cybersigil elements can be added throughout the site using the `.cyber-sigil` class. Modify the SVG paths in the HTML or CSS to create new designs.

## Environment Variables

The following environment variables need to be set for the site to function properly:

- `STRIPE_SECRET_KEY`: Your Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Your Stripe webhook signing secret

## Support

For support, please contact [your-email@example.com] or open an issue in this repository.

## License

This project is licensed under the MIT License - see the LICENSE file for details.