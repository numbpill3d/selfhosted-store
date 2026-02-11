// Netlify Function: Stripe Webhook Handler
// File: functions/stripe-webhook.js

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const buffer = require('buffer');

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  const sig = event.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let eventObject;

  try {
    eventObject = stripe.webhooks.constructEvent(event.body, sig, endpointSecret);
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Webhook signature verification failed' }),
    };
  }

  // Handle the event
  switch (eventObject.type) {
    case 'checkout.session.completed':
      const session = eventObject.data.object;
      
      // Here you would typically:
      // 1. Fulfill the customer's order
      // 2. Send email with download link
      // 3. Update your database
      
      console.log(`Payment succeeded for session ${session.id}`);
      console.log(`Customer email: ${session.customer_details.email}`);
      console.log(`Product ID: ${session.metadata.productId}`);
      
      // In a real implementation, you would process the order here
      // For example, send an email with download links
      
      break;
    default:
      console.log(`Unhandled event type ${eventObject.type}`);
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ received: true }),
  };
};