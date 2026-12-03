# Bresca by Govind — website prototype

A responsive, single-page storefront built with HTML, CSS and vanilla JavaScript. Open `index.html` with VS Code Live Server.

## Before taking real orders

1. Open `script.js`.
2. Set `BRESCA_WHATSAPP` to Govind's WhatsApp number in international format, digits only (for India, begin with `91`; do not include `+`, spaces or hyphens).
3. Set `BRESCA_INSTAGRAM_URL` to Bresca's official Instagram profile URL.
4. Replace the sample menu items and sample prices in the `products` array with the confirmed menu and prices.
5. Replace the temporary hero stock photograph URL in `index.html` with a high-resolution photograph of an actual Bresca dessert. The current image is a visual placeholder, not a verified Bresca product photograph.
6. Add customer testimonials only after receiving permission to publish them.

## Customer ordering flow

- Customers add menu items to the bag and adjust quantities.
- They select **Place order**, enter their name, requested date, pickup/delivery preference and optional notes.
- The website creates a formatted WhatsApp order message with item names, quantities and the estimated subtotal.
- The browser redirects to `https://wa.me/` for Govind's configured number with the message pre-filled. The customer must press **Send** in WhatsApp; the website cannot send a message without that action.
- Govind confirms availability, final price, payment and delivery/pickup details in the WhatsApp conversation.

## Technical note

This is a static website suitable for GitHub Pages. The cart is saved in the visitor's browser using `localStorage`. There is no online payment gateway, server-side order database or automatic staff dashboard in this version.
