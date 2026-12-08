// Text for the FAQ and policy pages.

export type InfoPage = {
  title: string
  intro: string
  sections: { heading: string; text: string }[]
}

export const infoPages: Record<string, InfoPage> = {
  '/shipping': {
    title: 'Shipping Policy',
    intro: 'How your order is prepared and delivered.',
    sections: [
      { heading: 'Order processing', text: 'Orders are prepared after we confirm them with you on WhatsApp.' },
      { heading: 'Delivery time', text: 'Usually 3 to 5 working days. Remote areas can take longer.' },
      { heading: 'Delivery charges', text: 'Charges are shown in your cart or confirmed on WhatsApp before dispatch.' },
      { heading: 'Delivery charges are not refundable', text: 'Delivery charges are not returned to the customer, including when an order is returned or refunded.' },
      { heading: 'Correct contact details', text: 'Please give a correct phone number and address so the courier can reach you.' },
    ],
  },
  '/returns': {
    title: 'Return & Refund',
    intro: 'When we exchange or refund, and when we cannot.',
    sections: [
      { heading: 'Exchange window', text: 'You can ask for an exchange within 7 days of receiving your order.' },
      { heading: 'Condition', text: 'The wallet must be unused, undamaged and in its original packaging.' },
      { heading: 'Damaged or wrong on arrival', text: 'If your parcel arrives damaged or with the wrong item, send us a photo on WhatsApp within 48 hours. We will replace the item or refund its price.' },
      { heading: 'Used or damaged items', text: 'A product that has been used, or damaged after delivery, will not be taken back, exchanged or refunded.' },
      { heading: 'Delivery charges', text: 'Delivery charges are not refundable.' },
      { heading: 'Refunds', text: 'Approved refunds cover the product price only and are sent after we receive and check the returned item.' },
      { heading: 'Not returnable', text: 'Personalised or engraved items cannot be returned unless they arrive damaged.' },
    ],
  },
  '/terms': {
    title: 'Terms & Conditions',
    intro: 'The simple rules for ordering from us.',
    sections: [
      { heading: 'Using this website', text: 'This website shows our products. Orders are placed and confirmed on WhatsApp.' },
      { heading: 'Orders', text: 'Sending an order message does not guarantee stock. An order is accepted once we confirm it.' },
      { heading: 'Prices', text: 'Prices and availability can change without notice. The price confirmed on WhatsApp applies.' },
      { heading: 'Product appearance', text: 'Leather has natural marks, and screen colors can differ slightly from the real item.' },
      { heading: 'Cancellation', text: 'You may cancel before your order is dispatched.' },
    ],
  },
  '/privacy': {
    title: 'Privacy Policy',
    intro: 'What we receive from you and how we use it.',
    sections: [
      { heading: 'What we receive', text: 'Your name, phone and address reach us inside the WhatsApp message you send.' },
      { heading: 'How we use it', text: 'Only to confirm, deliver and support your order.' },
      { heading: 'What this website stores', text: 'Your cart is saved in your own browser. The website does not keep a record of your orders.' },
      { heading: 'Product reviews', text: 'If you write a review, we save your name, email, rating and review. Your name and review may be shown on the website. Your email is only seen by our shop. Message us if you want your review removed.' },
    ],
  },
  '/faq': {
    title: 'Frequently Asked Questions',
    intro: 'Quick answers before you order. Tap a question to open it.',
    sections: [
      { heading: 'How do I order?', text: 'Add wallets to your cart, fill in your details and press "Order on WhatsApp". Then press Send in WhatsApp.' },
      { heading: 'When is my order confirmed?', text: 'When our team replies to you on WhatsApp.' },
      { heading: 'How do I pay?', text: 'Payment options are shared with you on WhatsApp when you order.' },
      { heading: 'Can I see more photos?', text: 'Yes, message us on WhatsApp about any wallet.' },
    ],
  },
}
