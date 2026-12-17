import { StoreConfig } from '../types/store';

import heroCampaignImg from '../assets/images/hero_fashion_editorial_1797503544216.jpg';
import catWomenImg from '../assets/images/cat_women_apparel_1797503545771.jpg';
import catMenImg from '../assets/images/cat_men_apparel_1797503545347.jpg';
import catKidsImg from '../assets/images/cat_kids_apparel_1797503545064.jpg';
import prodKurtaImg from '../assets/images/prod_ivory_kurta_1797503546613.jpg';
import prodSilkDrapeImg from '../assets/images/prod_silk_drape_1797503548656.jpg';
import prodBandhgalaImg from '../assets/images/prod_charcoal_bandhgala_1797503549167.jpg';
import aboutAtelierImg from '../assets/images/about_atelier_craft_1797503549306.jpg';

/**
 * CENTRAL CLIENT CUSTOMIZATION CONFIG
 * -----------------------------------------------------------------------------
 * Swap only this file when deploying for a new clothing or fashion retailer.
 * All components read dynamically from `storeConfig` and automatically omit any
 * optional field or section (such as `oldPrice`, `sizes`, `testimonials`, or
 * `sizeChart`) when left empty or undefined.
 */
export const storeConfig: StoreConfig = {
  brand: {
    name: 'VASTRA ATELIER',
    tagline: 'Handloom Textiles & Tailored Indian Silhouettes',
    heroTitle: 'Quiet Craft for the Modern Wardrobe',
    heroSubtitle:
      'Breathable handloom linens, Chanderi silks, and structured tailoring shaped for everyday ease and celebratory gatherings.',
    heroCtaLabel: 'Shop Now',
    heroImage: heroCampaignImg,
    aboutTitle: 'Woven with Patience, Tailored for Longevity',
    aboutDescription:
      'Every garment begins at family-run looms working with unbleached cotton, pure flax linen, and lightweight silk blends. We focus on timeless cuts, French-seamed interiors, and breathable finishes suited to the Indian climate.',
    aboutSecondaryText:
      'Small-batch production ensures careful attention from yarn dyeing to final pressing.',
    aboutImage: aboutAtelierImg,
    contact: {
      email: 'concierge@example-store.in',
      phone: '+91 98000 00000',
      address: '14 Heritage Lane, Civil Lines, Jaipur, Rajasthan 302006',
      hours: 'Mon – Sat · 10:30 AM – 7:30 PM IST',
      social: {
        instagram: 'https://instagram.com',
        facebook: 'https://facebook.com',
      },
    },
  },

  categories: [
    {
      id: 1,
      name: 'Women',
      slug: 'women',
      image: catWomenImg,
      description: 'Handwoven Chanderi drapes, relaxed tunics, and tailored separates.',
    },
    {
      id: 2,
      name: 'Men',
      slug: 'men',
      image: catMenImg,
      description: 'Structured bandhgalas, handloom kurtas, and pleated linen trousers.',
    },
    {
      id: 3,
      name: 'Kids',
      slug: 'kids',
      image: catKidsImg,
      description: 'Soft organic cotton kurtas and breathable celebration wear.',
    },
    {
      id: 4,
      name: 'Collections',
      slug: 'collections',
      image: prodSilkDrapeImg,
      description: 'Seasonal limited-run fabrics and signature handloom pieces.',
    },
  ],

  products: [
    {
      id: 101,
      name: 'Ivory Handloom Linen Kurta',
      slug: 'ivory-handloom-linen-kurta',
      images: [prodKurtaImg, catMenImg],
      price: 3490,
      currency: 'INR',
      shortDescription: 'Relaxed mandarin-collar kurta in pure breathable flax linen.',
      description:
        'Cut for an unhurried drape, this long kurta is woven from pure breathable linen with mother-of-pearl buttons, side slits, and neat French seams inside.',
      material: '100% Handloom European-Yarn Linen',
      care: 'Gentle cold hand wash or dry clean. Steam press while damp.',
      categoryIds: [2, 4],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Ivory', hex: '#F4EFE6' },
        { name: 'Warm Sand', hex: '#D6C7B2' },
      ],
      inStock: true,
      isFeatured: true,
      isNewArrival: true,
      reviews: [],
    },
    {
      id: 102,
      name: 'Champagne Zari Chanderi Silk Saree',
      slug: 'champagne-zari-chanderi-silk-saree',
      images: [prodSilkDrapeImg, catWomenImg],
      price: 8950,
      currency: 'INR',
      oldPrice: 10500,
      shortDescription: 'Featherlight Chanderi silk-cotton saree with subtle woven gold border.',
      description:
        'Handwoven in Chanderi with fine silk warp and soft cotton weft, finished with delicate floral butis and a restrained champagne-gold zari pallu.',
      material: '70% Mulberry Silk, 30% Mercerised Cotton',
      care: 'Dry clean only. Store wrapped in unbleached muslin cloth.',
      categoryIds: [1, 4],
      colors: [
        { name: 'Champagne Ivory', hex: '#EAE0CC' },
      ],
      inStock: true,
      isFeatured: true,
      isNewArrival: true,
      reviews: [],
    },
    {
      id: 103,
      name: 'Charcoal Wool-Linen Bandhgala Jacket',
      slug: 'charcoal-wool-linen-bandhgala-jacket',
      images: [prodBandhgalaImg, catMenImg],
      price: 11400,
      currency: 'INR',
      shortDescription: 'Single-breasted Mandarin collar jacket with horn buttons.',
      description:
        'Tailored with a softly structured shoulder and breathable cotton-twill half lining, designed to transition cleanly from daytime ceremonies to evening receptions.',
      material: '55% Merino Wool, 45% Linen',
      care: 'Specialist dry clean only.',
      categoryIds: [2, 4],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Charcoal', hex: '#3A3A38' },
        { name: 'Taupe', hex: '#8C7F70' },
      ],
      inStock: true,
      isFeatured: true,
      isNewArrival: false,
      reviews: [],
    },
    {
      id: 104,
      name: 'Sandstone Tailored Trench Coat',
      slug: 'sandstone-tailored-trench-coat',
      images: [heroCampaignImg, catWomenImg],
      price: 7800,
      currency: 'INR',
      shortDescription: 'Lightweight unlined linen outer layer for transitional evenings.',
      description:
        'Designed with clean notched lapels, deep welt pockets, and a fluid knee-length silhouette crafted to layer gracefully over sarees or dresses.',
      material: '100% Heavyweight Washed Linen',
      care: 'Dry clean recommended.',
      categoryIds: [1, 4],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Ivory Stone', hex: '#EFE9DF' },
      ],
      inStock: true,
      isFeatured: true,
      isNewArrival: true,
      reviews: [],
    },
    {
      id: 105,
      name: 'Organic Cotton Henley Kurta Set',
      slug: 'organic-cotton-henley-kurta-set',
      images: [catKidsImg, prodKurtaImg],
      price: 1890,
      currency: 'INR',
      oldPrice: 2250,
      shortDescription: 'Pre-washed soft slub cotton tunic with wooden button placket.',
      description:
        'Crafted specifically for children’s comfort with zero harsh dyes, flat interior seams, and soft elasticised trousers.',
      material: '100% Organic Unbleached Cotton',
      care: 'Machine wash cold gentle cycle with mild detergent.',
      categoryIds: [3],
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
      colors: [
        { name: 'Oatmeal', hex: '#E3DACB' },
        { name: 'Natural Cream', hex: '#F7F3EC' },
      ],
      inStock: true,
      isFeatured: true,
      isNewArrival: false,
      reviews: [],
    },
    {
      id: 106,
      name: 'Heritage Limewash Silk Ensemble',
      slug: 'heritage-limewash-silk-ensemble',
      images: [catWomenImg, prodSilkDrapeImg],
      price: 9600,
      currency: 'INR',
      shortDescription: 'Woven ivory silk drape paired with tailored tonal blouse.',
      description:
        'An understated festive ensemble balanced with fine zari selvedge and a sculpted short-sleeve blouse cut from matching silk.',
      material: 'Pure Silk & Zari Weave',
      care: 'Dry clean only.',
      categoryIds: [1],
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Warm Ivory', hex: '#F3ECE0' },
      ],
      inStock: false,
      isFeatured: true,
      isNewArrival: false,
      reviews: [],
    },
  ],

  lookbook: [
    {
      id: 'lb-1',
      image: heroCampaignImg,
      caption: 'Courtyard Linen Overcoat & Silk Drape',
      alt: 'Woman wearing ivory tailored linen coat over draped champagne silk saree in sunlit sandstone courtyard',
    },
    {
      id: 'lb-2',
      image: catMenImg,
      caption: 'Tailored Menswear · Bandhgala & Pleated Linen',
      alt: 'Man dressed in off-white tailored bandhgala jacket and sand pleated trousers',
    },
    {
      id: 'lb-3',
      image: prodSilkDrapeImg,
      caption: 'Chanderi Silk & Zari Border Study',
      alt: 'Handwoven champagne gold and ivory Chanderi silk saree draped over travertine stone',
    },
    {
      id: 'lb-4',
      image: catWomenImg,
      caption: 'Evening Silk Draping',
      alt: 'Portrait in draped ivory and gold Chanderi silk against warm beige wall',
    },
    {
      id: 'lb-5',
      image: prodBandhgalaImg,
      caption: 'Structured Merino-Linen Tailoring',
      alt: 'Charcoal linen-wool bandhgala jacket on minimalist tailor bust',
    },
    {
      id: 'lb-6',
      image: aboutAtelierImg,
      caption: 'Inside the Textile & Pattern Atelier',
      alt: 'Folded handloom textiles, brass shears, and wooden spools on atelier table',
    },
  ],

  // Leave empty to gracefully omit the Testimonials section until verified client reviews are supplied.
  testimonials: [],

  settings: {
    showStock: true,
    currencySymbol: '₹',
    enableWishlist: true,
    enableNewsletter: true,
    newsletterHeading: 'Join Our Atelier List',
    newsletterSubtext:
      'Receive quiet seasonal lookbooks, private trunk show invitations, and new textile arrivals.',
    shippingNote: 'Dispatched within 2–4 business days across India.',
    returnPolicyNote: '7-day size exchange or store credit on unworn garments with tags intact.',
    acceptedPayments: ['UPI', 'Visa', 'Mastercard', 'COD'],
    sizeChart: [
      { size: 'XS', chest: '34 in', waist: '28 in', length: '42 in' },
      { size: 'S', chest: '36 in', waist: '30 in', length: '43 in' },
      { size: 'M', chest: '38 in', waist: '32 in', length: '44 in' },
      { size: 'L', chest: '40 in', waist: '34 in', length: '45 in' },
      { size: 'XL', chest: '42 in', waist: '36 in', length: '46 in' },
    ],
    policies: [
      {
        id: 'shipping',
        title: 'Shipping & Dispatch',
        summary: 'All orders are inspected, pressed, and packed in breathable cotton garment bags prior to dispatch across India.',
      },
      {
        id: 'returns',
        title: 'Returns & Exchanges',
        summary: 'Unworn garments with original tags may be exchanged within 7 days of delivery. Custom-tailored lengths are final sale.',
      },
      {
        id: 'privacy',
        title: 'Privacy Policy',
        summary: 'Customer contact details submitted via inquiry or checkout forms are used strictly for order coordination and never shared with third parties.',
      },
      {
        id: 'faq',
        title: 'Frequently Asked Questions',
        summary: 'For custom sizing adjustments, fabric care advice, or boutique appointments, please contact our atelier team via the Contact page.',
      },
    ],
  },
};
