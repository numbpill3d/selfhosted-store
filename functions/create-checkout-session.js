// Netlify Function: Create Stripe Checkout Session
// File: functions/create-checkout-session.js

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { productId, successUrl, cancelUrl } = JSON.parse(event.body);

    // Define product prices (in real implementation, you'd fetch from a database)
    const productPrices = {
      'everskies-gothic-fog': { amount: 1000, name: 'Gothic Fog Everskies Layout' },
      'everskies-neon-cyber': { amount: 1200, name: 'Neon Cyber Everskies Layout' },
      'everskies-vaporwave': { amount: 1500, name: 'Vaporwave Dreams Layout' },
      'tumblr-y2k-sigil': { amount: 1500, name: 'Y2K Sigil Tumblr Theme' },
      'tumblr-dark-portal': { amount: 1800, name: 'Dark Portal Tumblr Theme' },
      'tumblr-retro-grid': { amount: 1200, name: 'Retro Grid Tumblr Theme' },
      'neko-cyber-widget': { amount: 800, name: 'Cybersigil Nekoweb Widget Pack' },
      'neocities-forest-haze': { amount: 2000, name: 'Forest Haze Neocities Theme' },
      'neko-digital-rune': { amount: 1000, name: 'Digital Rune Widgets' }
    };

    const productInfo = productPrices[productId];

    if (!productInfo) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid product ID' }),
      };
    }

    // Create a Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: productInfo.name,
              description: `Digital download for ${productInfo.name}`,
            },
            unit_amount: productInfo.amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        productId: productId,
      },
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ sessionId: session.id }),
    };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to create checkout session' }),
    };
  }
};