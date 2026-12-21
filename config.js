/**
 * =========================================================================
 * FEMELIA MART — STORE CONFIGURATION (config.js)
 * =========================================================================
 * Place this file in the same folder as your master `index.html`.
 * Edit store details, theme colors, banners, offers, or products below
 * anytime without touching your master `index.html`.
 */

window.STORE_CONFIG = {
  /* -----------------------------------------------------------------------
   * 1. STORE IDENTITY & CONTACT DETAILS
   * ----------------------------------------------------------------------- */
  store: {
    id: "femelia-mart",
    mode: "retail",
    name: "Femelia Mart",
    operatedBy: "J H D Marketing",
    tagline: "Better Products, Better Lifestyle",
    currency: "₹",
    orderPrefix: "FM",
    whatsapp: "919999999999", // TODO: Update with your real WhatsApp number (country code + 10 digits)
    website: "femeliamart.com",
    b2bWebsite: "femeliamart.in",
    email: "femeliamart@gmail.com",
    address: "Navi Masjid, 0, Savgadh, Lalpur, Himatnagar, Gujarat – 383001",
    hours: "Mon – Fri: 10:00 AM – 6:00 PM (Sunday Closed)",
    logo: "https://femeliamart.com/wp-content/uploads/2025/08/logo-1.webp",
    logoFallback: "https://femeliamart.com/wp-content/uploads/2025/08/logo.png",
    paymentIcons: "https://femeliamart.com/wp-content/uploads/2017/11/payment-icons.png",
    searchPlaceholder: "Search pads, neem comb, bamboo brush...",
    addButtonText: "ADD",
    footerNote: "Prices & availability are subject to change based on current stock and offers."
  },

  /* -----------------------------------------------------------------------
   * 2. THEME DESIGN TOKENS (Exact match to reference design)
   * ----------------------------------------------------------------------- */
  theme: {
    bg: "#FAF8F3",
    surface: "#FFFFFF",
    "surface-alt": "#F3EFE6",
    border: "#EAE4D8",
    primary: "#143A2A",
    "primary-hover": "#0F2C20",
    accent: "#B87B4B",
    "accent-dark": "#9B6439",
    wa: "#25D366",
    "wa-hover": "#1DA851"
  },

  /* -----------------------------------------------------------------------
   * 3. CHECKOUT & SMART UPSELL CONFIGURATION
   * ----------------------------------------------------------------------- */
  checkout: {
    paymentOptions: [
      "Prepaid – Free Shipping",
      "Cash on Delivery"
    ]
  },
  paymentOptions: [
    { label: "Prepaid – Free Shipping", title: "Prepaid", subtitle: "Free Shipping" },
    { label: "Cash on Delivery", title: "Cash on Delivery", subtitle: "Pay at doorstep" }
  ],
  upsellIds: [10, 34, 33],

  /* -----------------------------------------------------------------------
   * 4. TOP ANNOUNCEMENT TICKER
   * ----------------------------------------------------------------------- */
  ticker: [
    "Free Shipping on Prepaid Orders",
    "Free Bamboo Toothbrush with 40-Pad Drynet Jumbo Combo",
    "Flat ₹100 Neem Comb Zone",
    "Direct WhatsApp Ordering — Fast Dispatch from Himatnagar"
  ],

  /* -----------------------------------------------------------------------
   * 5. RESPONSIVE HERO BANNERS (Desktop + Mobile)
   * ----------------------------------------------------------------------- */
  banners: [
    {
      desktop: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-1st_Homepage-Banner.jpeg",
      mobile: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-1st_Homepage-Banner-Mobile-Size.jpeg",
      alt: "Femelia Mart Featured Banner 1"
    },
    {
      desktop: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-2nd_Homepage-Banner.jpeg",
      mobile: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-2nd_Homepage-Banner-Mobile-Size.jpeg",
      alt: "Femelia Mart Featured Banner 2"
    },
    {
      desktop: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-3rd_Homepage-Banner.jpeg",
      mobile: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-3rd_Homepage-Banner-Mobile-Size.jpeg",
      alt: "Femelia Mart Featured Banner 3"
    },
    {
      desktop: "https://femeliamart.com/wp-content/uploads/2026/01/New-Pine-4th-Bamboo-Toothbrush_Homepage-Banner-scaled.jpg",
      mobile: "https://femeliamart.com/wp-content/uploads/2026/01/Femelia-4th_Homepage-Banner-Mobile-Size.jpeg",
      alt: "NewPine Bamboo Toothbrush Banner"
    }
  ],

  /* -----------------------------------------------------------------------
   * 6. OFFER BANNER, DUAL STRIPS & CATEGORY BANNERS
   * ----------------------------------------------------------------------- */
  offerBanner: "https://femeliamart.com/wp-content/uploads/2026/02/Femelia_Offer-Banner.jpeg",

  dualStrips: [
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/01/resize-cotton-dry-18045-720-x-180-px_1.jpg",
      alt: "Cotton vs Dry Sanitary Pads Guide",
      variant: "Cotton",
      filterCat: "Sanitary Pads",
      filterVariant: "Cotton"
    },
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/Dry-720-x-180-px.png",
      alt: "Dry Surface Sanitary Pads Highlight",
      variant: "Dry",
      filterCat: "Sanitary Pads",
      filterVariant: "Dry"
    }
  ],
  spotlightStrips: [
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/01/resize-cotton-dry-18045-720-x-180-px_1.jpg",
      alt: "Cotton vs Dry Sanitary Pads Guide",
      filterCat: "Sanitary Pads",
      filterVariant: "Cotton"
    },
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/Dry-720-x-180-px.png",
      alt: "Dry Surface Sanitary Pads Highlight",
      filterCat: "Sanitary Pads",
      filterVariant: "Dry"
    }
  ],

  categoryBanners: {
    "Neem Wood Combs": "https://femeliamart.com/wp-content/uploads/2026/01/New-Pine-Hair-Comb-Category-Banner.png",
    "Oral, Bath & Eco Essentials": "https://femeliamart.com/wp-content/uploads/2026/02/New-pine_Other-Categories_-banner.png"
  },

  /* -----------------------------------------------------------------------
   * 7. SUB-FILTERS & INTERACTIVE 2-TAP PAD FINDER
   * ----------------------------------------------------------------------- */
  subFilters: [
    { label: "All Types", type: "all", value: "All" },
    { label: "Cotton Soft", type: "variant", value: "Cotton" },
    { label: "Dry / Drynet", type: "variant", value: "Dry" },
    { label: "Maxi Series", type: "series", value: "Maxi" },
    { label: "Ultra Secure", type: "series", value: "Ultra Secure" },
    { label: "Jumbo Packs", type: "minPacks", value: 20 },
    { label: "Flat ₹100 Neem", type: "priceEquals", value: 100, category: "Neem Wood Combs" }
  ],

  finder: {
    cardTitle: "Cotton vs Dry?",
    cardSubtitle: "Find your ideal comfort & size in 2 quick taps.",
    buttonText: "Find My Pad →",
    modalTitle: "Find Your Perfect Pad",
    step1Title: "1. What top-sheet feel do you prefer?",
    step1Options: [
      { value: "Cotton", label: "☁️ Skin Softness", desc: "Gentle cotton feel for sensitive skin" },
      { value: "Dry", label: "⚡ Instant Dry", desc: "Dry / Drynet top locks moisture fast" }
    ],
    step2Title: "2. Choose your preferred length / size:",
    step2Options: [
      { value: "All", label: "Any", desc: "Show all" },
      { value: "XL", label: "XL", desc: "280mm" },
      { value: "XXL", label: "XXL", desc: "320mm" }
    ],
    targetCategory: "Sanitary Pads",
    applyText: "Show Matching Pads →"
  },

  /* -----------------------------------------------------------------------
   * 8. INSTAGRAM-STYLE CIRCULAR STORIES
   * ----------------------------------------------------------------------- */
  stories: [
    {
      label: "Free Gift Combo",
      title: "🎁 Free Gift Combo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/02-scaled.jpg",
      text: "Order the 40-Pad Jumbo Sanitary Pads Maxi Drynet (XXL 320mm) at ₹225 (MRP ₹399) and get 1 Organic Bamboo Toothbrush completely FREE!",
      actionText: "View Free Gift Combo",
      actionType: "quickView",
      target: 10
    },
    {
      label: "₹100 Neem Zone",
      title: "₹100 Pure Neem Comb Zone",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Neem-Bina-Comb-350x350.webp",
      text: "Upgrade from static plastic combs to antibacterial 100% pure Neem wood combs — flat ₹100 on our bestselling styles!",
      actionText: "Shop ₹100 Neem Combs",
      actionType: "filter",
      target: "Neem Wood Combs"
    },
    {
      label: "Cotton vs Dry Guide",
      title: "Cotton vs Dry Guide",
      image: "https://femeliamart.com/wp-content/uploads/2026/01/resize-cotton-dry-18045-720-x-180-px_1.jpg",
      text: "Prefer rash-free softness? Choose Cotton. Want rapid absorption and instant dry feel? Choose Dry / Drynet.",
      actionText: "Open 2-Tap Pad Finder",
      actionType: "finder"
    },
    {
      label: "Bamboo Brushes",
      title: "Biodegradable Bamboo Brushes",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Paddle-Comb-350x350.png",
      text: "Cushioned airbag bases and rounded wooden bristles gently massage the scalp and reduce breakage. Starting at just ₹200.",
      actionText: "Shop Bamboo Brushes",
      actionType: "filter",
      target: "Bamboo Hair Brushes"
    },
    {
      label: "Prepaid Free Ship",
      title: "Free Shipping on Prepaid Orders",
      image: "https://femeliamart.com/wp-content/uploads/2026/02/Femelia_Offer-Banner.jpeg",
      text: "Select 'Prepaid – Free Shipping' inside your WhatsApp Cart Drawer to enjoy free delivery across India directly from Himatnagar.",
      actionText: "Continue Shopping",
      actionType: "close"
    }
  ],

  /* -----------------------------------------------------------------------
   * 9. "SEE IT IN ACTION" GIF REELS
   * ----------------------------------------------------------------------- */
  reelsTitle: "See It In Action",
  reelsSubtitle: "Swipe through our everyday eco-wellness favorites",
  reels: [
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/GIF-1.gif",
      tag: "Daily Comfort",
      title: "Daily Comfort — Maxi Cotton & Dry Protection",
      ctaText: "Shop Pads",
      filterCategory: "Sanitary Pads",
      actionType: "filter",
      target: "Sanitary Pads"
    },
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/GIF-2.gif",
      tag: "Flat ₹100 Zone",
      title: "Flat ₹100 Zone — Pure Antibacterial Neem Combs",
      ctaText: "Shop Neem",
      filterCategory: "Neem Wood Combs",
      actionType: "filter",
      target: "Neem Wood Combs"
    },
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/GIF-3.gif",
      tag: "Scalp Massage",
      title: "Scalp Massage — Biodegradable Bamboo Brushes",
      ctaText: "Shop Brushes",
      filterCategory: "Bamboo Hair Brushes",
      actionType: "filter",
      target: "Bamboo Hair Brushes"
    },
    {
      image: "https://femeliamart.com/wp-content/uploads/2026/02/GIF-4.gif",
      tag: "Free Gift Combo",
      title: "Free Gift Combo — 40-Pad Jumbo + Bamboo Brush",
      ctaText: "View Combo",
      quickOpenId: 10,
      actionType: "quickView",
      target: 10
    }
  ],

  /* -----------------------------------------------------------------------
   * 10. EXTRA PROMO / B2B SECTION
   * ----------------------------------------------------------------------- */
  extraPromo: {
    image: "https://femeliamart.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-03-at-2.54.47-PM.jpeg",
    title: "Bulk, Retail & B2B Orders Welcome",
    text: "Looking to stock Femelia sanitary pads, NewPine neem combs, or bamboo essentials at your store or institution? Connect with us directly on WhatsApp or visit femeliamart.in for B2B pricing.",
    waButtonText: "Enquire on WhatsApp",
    waMessage: "Hi Femelia Mart! I would like B2B / bulk wholesale pricing details.",
    linkText: "Visit B2B Portal ↗",
    linkUrl: "https://femeliamart.in"
  },
  promoSection: {
    image: "https://femeliamart.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-03-at-2.54.47-PM.jpeg",
    title: "Bulk, Retail & B2B Orders Welcome",
    text: "Looking to stock Femelia sanitary pads, NewPine neem combs, or bamboo essentials at your store or institution? Connect with us directly on WhatsApp or visit femeliamart.in for B2B pricing.",
    waButtonText: "Enquire on WhatsApp",
    waMessage: "Hi Femelia Mart! I would like B2B / bulk wholesale pricing details.",
    linkText: "Visit B2B Portal ↗",
    linkUrl: "https://femeliamart.in"
  },

  /* -----------------------------------------------------------------------
   * 11. MARKETPLACE TRUST LOGOS
   * ----------------------------------------------------------------------- */
  marketplaces: [
    { name: "Amazon", image: "https://femeliamart.com/wp-content/uploads/2026/02/Amazon_logo.svg-150x45.png" },
    { name: "Flipkart", image: "https://femeliamart.com/wp-content/uploads/2026/02/flipkart-150x40.png" },
    { name: "JioMart", image: "https://femeliamart.com/wp-content/uploads/2026/02/JioMart-150x53.jpg" },
    { name: "Meesho", image: "https://femeliamart.com/wp-content/uploads/2026/02/meesho-150x37.jpg" }
  ],

  /* -----------------------------------------------------------------------
   * 12. COMPLETE 35-PRODUCT CATALOG
   * (Sanitary Pads numbered URLs marked // verify photo match)
   * ----------------------------------------------------------------------- */
  products: [
    // --- Sanitary Pads: Maxi Series ---
    {
      id: 1,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Cotton Sanitary Pads",
      size: "Regular (240mm)",
      packs: 7,
      unitCount: 7,
      unitLabel: "pad",
      mrp: 35,
      price: 25,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/7-2-350x412.jpg" // verify photo match
    },
    {
      id: 2,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Dry Sanitary Pads",
      size: "Regular (240mm)",
      packs: 7,
      unitCount: 7,
      unitLabel: "pad",
      mrp: 35,
      price: 22,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/16-350x412.jpg" // verify photo match
    },
    {
      id: 3,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Cotton Sanitary Pads",
      size: "XL (280mm)",
      packs: 7,
      unitCount: 7,
      unitLabel: "pad",
      mrp: 45,
      price: 30,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/22-350x412.jpg" // verify photo match
    },
    {
      id: 4,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Dry Sanitary Pads",
      size: "XL (280mm)",
      packs: 7,
      unitCount: 7,
      unitLabel: "pad",
      mrp: 45,
      price: 28,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/24-350x412.jpg" // verify photo match
    },
    {
      id: 5,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Jumbo Cotton Pads",
      size: "XXL (320mm)",
      packs: 20,
      unitCount: 20,
      unitLabel: "pad",
      mrp: 110,
      price: 105,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/28-350x412.jpg" // verify photo match
    },
    {
      id: 6,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Dry Sanitary Pads",
      size: "XXL (320mm)",
      packs: 20,
      unitCount: 20,
      unitLabel: "pad",
      mrp: 110,
      price: 100,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/36-1-350x412.jpg" // verify photo match
    },
    {
      id: 7,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Jumbo Cotton Pads",
      size: "XXL (320mm)",
      packs: 30,
      unitCount: 30,
      unitLabel: "pad",
      mrp: 249,
      price: 180,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/7-2-595x700.jpg" // verify photo match
    },
    {
      id: 8,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Femelia Maxi Jumbo Dry Pads",
      size: "XXL (320mm)",
      packs: 30,
      unitCount: 30,
      unitLabel: "pad",
      mrp: 249,
      price: 182,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/16-595x700.jpg" // verify photo match
    },
    {
      id: 9,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Jumbo Sanitary Pads Maxi Cotton",
      size: "XXL (320mm)",
      packs: 40,
      unitCount: 40,
      unitLabel: "pad",
      mrp: 399,
      price: 230,
      variant: "Cotton",
      badge: "Value Jumbo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/01-scaled.jpg" // verify photo match
    },
    {
      id: 10,
      category: "Sanitary Pads",
      series: "Maxi",
      name: "Jumbo Sanitary Pads Maxi Drynet",
      size: "XXL (320mm)",
      packs: 40,
      unitCount: 40,
      unitLabel: "pad",
      mrp: 399,
      price: 225,
      variant: "Drynet",
      note: "Includes 1 Free Organic Bamboo Toothbrush",
      badge: "Free Gift Combo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/02-scaled.jpg" // verify photo match
    },

    // --- Sanitary Pads: Ultra Secure Series ---
    {
      id: 11,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Cotton Pads",
      size: "XL (280mm)",
      packs: 6,
      unitCount: 6,
      unitLabel: "pad",
      mrp: 46,
      price: 38,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0001-450x450.jpg" // verify photo match
    },
    {
      id: 12,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Dry Pads",
      size: "XL (280mm)",
      packs: 6,
      unitCount: 6,
      unitLabel: "pad",
      mrp: 46,
      price: 35,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0002-450x450.jpg" // verify photo match
    },
    {
      id: 13,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Cotton Pads",
      size: "XL (280mm)",
      packs: 15,
      unitCount: 15,
      unitLabel: "pad",
      mrp: 175,
      price: 94,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0003-450x450.jpg" // verify photo match
    },
    {
      id: 14,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Dry Pads",
      size: "XL (280mm)",
      packs: 15,
      unitCount: 15,
      unitLabel: "pad",
      mrp: 175,
      price: 90,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_204034_0000-450x450.jpg" // verify photo match
    },
    {
      id: 15,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Cotton Pads",
      size: "XXL (320mm)",
      packs: 6,
      unitCount: 6,
      unitLabel: "pad",
      mrp: 70,
      price: 50,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0001-450x450.jpg" // verify photo match
    },
    {
      id: 16,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Dry Pads",
      size: "XXL (320mm)",
      packs: 6,
      unitCount: 6,
      unitLabel: "pad",
      mrp: 70,
      price: 47,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0002-450x450.jpg" // verify photo match
    },
    {
      id: 17,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Cotton Pads",
      size: "XXL (320mm)",
      packs: 15,
      unitCount: 15,
      unitLabel: "pad",
      mrp: 175,
      price: 99,
      variant: "Cotton",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_203702_0003-450x450.jpg" // verify photo match
    },
    {
      id: 18,
      category: "Sanitary Pads",
      series: "Ultra Secure",
      name: "Femelia Ultra Secure Dry Pads",
      size: "XXL (320mm)",
      packs: 15,
      unitCount: 15,
      unitLabel: "pad",
      mrp: 175,
      price: 95,
      variant: "Dry",
      image: "https://femeliamart.com/wp-content/uploads/2025/10/Thumbnail-Femelia_20251015_204034_0000-450x450.jpg" // verify photo match
    },

    // --- Neem Wood Combs ---
    {
      id: 19,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Pure Neem Wood Comb",
      spec: "Antibacterial, anti-static",
      mrp: 200,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Neem-Bina-Comb-350x350.webp"
    },
    {
      id: 20,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Handle Comb (Small / Regular)",
      spec: "100% Neem wood, ergonomic grip",
      mrp: 200,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Handle-Comb-350x350.webp"
    },
    {
      id: 21,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Small Handle Comb",
      spec: "Compact Neem wood grip",
      mrp: 200,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Small-Handle-Comb-350x350.webp"
    },
    {
      id: 22,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Plain Lily Comb",
      spec: "Smooth detangling",
      mrp: 250,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Plain-Lily-Comb-350x350.webp"
    },
    {
      id: 23,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Beard Comb",
      spec: "Pocket-friendly, beard grooming",
      mrp: 250,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Beard-Comb-350x350.webp"
    },
    {
      id: 24,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Neem Lice Comb",
      spec: "Chemical-free lice removal",
      mrp: 300,
      price: 100,
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Neem-Lice-Comb-350x350.webp"
    },
    {
      id: 25,
      category: "Neem Wood Combs",
      series: "Neem",
      name: "Shampoo Comb",
      spec: "Wide tooth for wet hair",
      mrp: 400,
      price: null,
      askLabel: "Ask Price on WhatsApp",
      variant: "Neem Wood",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Shampoo-Comb-350x350.webp"
    },

    // --- Bamboo Hair Brushes ---
    {
      id: 26,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Bamboo Airbag Hair Comb",
      spec: "Cushioned base, scalp massage",
      mrp: 500,
      price: 200,
      variant: "Bamboo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Paddle-Comb-350x350.png"
    },
    {
      id: 27,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Bamboo Hair Brush",
      spec: "Rounded wooden bristles, biodegradable",
      mrp: 615,
      price: 250,
      variant: "Bamboo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Paddle-Comb-light-350x350.png"
    },
    {
      id: 28,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Natural Wooden Paddle Hair Brush",
      spec: "Daily detangling",
      mrp: 600,
      price: 250,
      variant: "Bamboo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Paddle-Comb-round-350x350.png"
    },
    {
      id: 29,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Small Hair Brush Wooden",
      spec: "Compact & travel-friendly",
      mrp: 650,
      price: 250,
      variant: "Bamboo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Small-Paddle-Comb-350x350.png"
    },
    {
      id: 30,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Round Hair Brush",
      spec: "Styling, curls & volume",
      mrp: 450,
      price: 200,
      variant: "Bamboo",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Round-HairComb-350x350.png"
    },
    {
      id: 31,
      category: "Bamboo Hair Brushes",
      series: "Bamboo",
      name: "Cat Kids Hair Brush",
      spec: "Gentle brushing for kids",
      mrp: 500,
      price: 200,
      variant: "Kids",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/Cat-Kid-Paddle-Comb-350x350.png"
    },

    // --- Oral, Bath & Eco Essentials ---
    {
      id: 32,
      category: "Oral, Bath & Eco Essentials",
      series: "Eco",
      name: "Bamboo Toothbrush",
      spec: "Eco-friendly oral care",
      mrp: null,
      price: null,
      askLabel: "Check Variants",
      variant: "Oral Care",
      image: "https://femeliamart.com/wp-content/uploads/2026/01/New-Pine-4th-Bamboo-Toothbrush_Homepage-Banner-scaled.jpg"
    },
    {
      id: 33,
      category: "Oral, Bath & Eco Essentials",
      series: "Eco",
      name: "Bamboo Tongue Cleaner (NewPine)",
      spec: "Sustainable oral hygiene",
      mrp: 125,
      price: 59,
      variant: "Oral Care",
      image: "https://femeliamart.com/wp-content/uploads/2026/02/New-pine_Other-Categories_-banner.png"
    },
    {
      id: 34,
      category: "Oral, Bath & Eco Essentials",
      series: "Eco",
      name: "Natural Loofah",
      spec: "Bath & exfoliation essential",
      mrp: 120,
      price: 59,
      variant: "Bath",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/D1Loofah-350x350.png"
    },
    {
      id: 35,
      category: "Oral, Bath & Eco Essentials",
      series: "Eco",
      name: "Bamboo Insulated Bottle",
      spec: "Sustainable drinkware",
      mrp: null,
      price: null,
      askLabel: "Ask Price on WhatsApp",
      variant: "Drinkware",
      image: "https://femeliamart.com/wp-content/uploads/2025/09/A1-Bamboo-Bottle-350x350.png"
    }
  ]
};