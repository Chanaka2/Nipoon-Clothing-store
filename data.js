/* ==========================================================================
   NIPOON CLOTHING — Product Catalog, Currency & Promo Data
   ========================================================================== */

window.NIPOON_DATA = {
  // ========================================================================
  // SELLER CONFIGURATION (Edit your real WhatsApp & Sri Lankan Bank details)
  // ========================================================================
  sellerConfig: {
    brandName: 'NIPOON CLOTHING',
    whatsappNumber: '94768015731', // 076 801 5731
    whatsappDisplay: '076 801 5731',
    deliveryMinDays: 7,
    deliveryMaxDays: 10,
    dispatchRule: 'Orders are dispatched only after Sampath Bank deposit / payment confirmation.',
    sriLankanBanks: [
      {
        id: 'sampath',
        name: 'Sampath Bank',
        short: 'Sampath Bank',
        color: '#f26522',
        accountName: 'P. G. Chanaka Nipoon Jayawardhana',
        accountNumber: '104852329455',
        branch: 'Thambuththegama',
        supportsCard: true
      }
    ],
    cardIssuingBanks: [
      'Sampath Bank',
      'Commercial Bank',
      'HNB',
      'Bank of Ceylon (BOC)',
      "People's Bank",
      'NTB / FriMi',
      'Seylan Bank',
      'DFCC Bank'
    ]
  },

  currencies: {
    USD: { symbol: '$', rate: 1, decimals: 2 },
    LKR: { symbol: 'Rs. ', rate: 300, decimals: 0 },
    EUR: { symbol: '€', rate: 0.92, decimals: 2 },
    GBP: { symbol: '£', rate: 0.79, decimals: 2 }
  },

  promos: {
    NIPOON15: { rate: 0.15, minUsd: 35, label: '15% OFF (Min $35)' },
    WELCOME20: { rate: 0.20, minUsd: 80, label: '20% OFF (Min $80)' },
    VIP25: { rate: 0.25, minUsd: 140, label: '25% OFF VIP (Min $140)' }
  },

  products: [
    {
      id: 'np-001',
      title: 'Nipoon Studio Oversized Cream Blazer Co-Ord',
      category: 'women',
      tags: ['women', 'new', 'bestseller'],
      priceUsd: 48.00,
      originalUsd: 78.00,
      rating: 4.9,
      reviews: 412,
      soldPercent: 86,
      isFlash: true,
      isNew: true,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Cream Ivory', hex: '#efe8dc', image: 'assets/images/prod-women-blazer.svg' },
        { name: 'Jet Black', hex: '#18181b', image: 'assets/images/hero-campaign.svg' }
      ],
      fit: { small: 8, trueToSize: 84, large: 8 },
      fabric: '72% Viscose, 24% Polyester, 4% Elastane — breathable structured drape.',
      description: 'Tailored single-breasted blazer paired with high-rise wide-leg trousers. Engineered for crisp office-to-evening styling.'
    },
    {
      id: 'np-002',
      title: 'Champagne Silk-Touch Cowl Neck Slip Dress',
      category: 'dresses',
      tags: ['women', 'dresses', 'flash', 'bestseller'],
      priceUsd: 29.00,
      originalUsd: 64.00,
      rating: 4.8,
      reviews: 628,
      soldPercent: 92,
      isFlash: true,
      isNew: false,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Rose Champagne', hex: '#dfa99e', image: 'assets/images/prod-satin-dress.svg' },
        { name: 'Pearl Ivory', hex: '#f4eee6', image: 'assets/images/prod-summer-dress.svg' }
      ],
      fit: { small: 11, trueToSize: 81, large: 8 },
      fabric: '100% Luxe Matte Satin Polyester with adjustable camisole straps.',
      description: 'Bias-cut midi slip dress featuring a sculpted cowl neckline and fluid movement under evening lights.'
    },
    {
      id: 'np-003',
      title: 'Heavyweight 320GSM Boxy Tee & Olive Cargo Set',
      category: 'streetwear',
      tags: ['men', 'streetwear', 'flash', 'new'],
      priceUsd: 34.00,
      originalUsd: 58.00,
      rating: 4.9,
      reviews: 519,
      soldPercent: 79,
      isFlash: true,
      isNew: true,
      isBestseller: true,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Washed Charcoal / Olive', hex: '#464e3b', image: 'assets/images/prod-men-street.svg' },
        { name: 'Sand / Slate', hex: '#cabba4', image: 'assets/images/prod-hoodie-set.svg' }
      ],
      fit: { small: 6, trueToSize: 78, large: 16 },
      fabric: '100% Combed Heavyweight Cotton Jersey + Ripstop Cargo Twill.',
      description: 'Drop-shoulder oversized tee matched with multi-pocket utility cargos for an authentic urban silhouette.'
    },
    {
      id: 'np-004',
      title: 'Sand Monolith Unisex Fleece Hoodie & Jogger Set',
      category: 'hoodies',
      tags: ['hoodies', 'men', 'women', 'streetwear', 'flash'],
      priceUsd: 39.00,
      originalUsd: 72.00,
      rating: 4.9,
      reviews: 734,
      soldPercent: 89,
      isFlash: true,
      isNew: true,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Desert Sand', hex: '#d6c7b1', image: 'assets/images/prod-hoodie-set.svg' },
        { name: 'Obsidian', hex: '#1c1c20', image: 'assets/images/prod-men-street.svg' }
      ],
      fit: { small: 5, trueToSize: 74, large: 21 },
      fabric: '420GSM Brushed Loopback Cotton-Fleece Blend.',
      description: 'Double-lined hood without bulky seams, kangaroo pocket, and tapered ankle joggers built for all-day comfort.'
    },
    {
      id: 'np-005',
      title: 'Quilted Chain Crossbody Bag & Cat-Eye Shades Duo',
      category: 'accessories',
      tags: ['accessories', 'women', 'flash'],
      priceUsd: 24.00,
      originalUsd: 49.00,
      rating: 4.8,
      reviews: 304,
      soldPercent: 74,
      isFlash: true,
      isNew: false,
      isBestseller: false,
      sizes: ['One Size'],
      colors: [
        { name: 'Noir / Gold', hex: '#18181b', image: 'assets/images/prod-accessories.svg' }
      ],
      fit: { small: 0, trueToSize: 100, large: 0 },
      fabric: 'Vegan Pebbled Leather + UV400 Acetate Frame.',
      description: 'Diamond-quilted shoulder bag with signature gold hardware, paired with timeless sculpted sunglasses.'
    },
    {
      id: 'np-006',
      title: 'Vintage Wash Cropped Denim Jacket & Wide Jeans',
      category: 'denim',
      tags: ['women', 'denim', 'new'],
      priceUsd: 54.00,
      originalUsd: 82.00,
      rating: 4.7,
      reviews: 285,
      soldPercent: 62,
      isFlash: false,
      isNew: true,
      isBestseller: false,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Sky Indigo', hex: '#6f90b8', image: 'assets/images/prod-denim-set.svg' }
      ],
      fit: { small: 14, trueToSize: 79, large: 7 },
      fabric: '100% Rigid Vintage-Wash Non-Stretch Denim.',
      description: 'Raw-hem cropped trucker jacket with high-waisted relaxed puddle jeans for effortless 90s energy.'
    },
    {
      id: 'np-007',
      title: 'Coral Blossom Ruffled Summer Wrap Mini Dress',
      category: 'dresses',
      tags: ['women', 'dresses', 'new'],
      priceUsd: 26.00,
      originalUsd: 44.00,
      rating: 4.8,
      reviews: 390,
      soldPercent: 68,
      isFlash: false,
      isNew: true,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Sunset Coral', hex: '#f29589', image: 'assets/images/prod-summer-dress.svg' },
        { name: 'Champagne', hex: '#dfa99e', image: 'assets/images/prod-satin-dress.svg' }
      ],
      fit: { small: 9, trueToSize: 85, large: 6 },
      fabric: 'Lightweight Chiffon Georgette with soft inner lining.',
      description: 'Flattering V-neck wrap tie waist with cascading flutter hem made for beach brunches and golden hour.'
    },
    {
      id: 'np-008',
      title: 'Ivory Textured Knit Zip Polo & Pleated Trousers',
      category: 'men',
      tags: ['men', 'new', 'bestseller'],
      priceUsd: 46.00,
      originalUsd: 69.00,
      rating: 4.9,
      reviews: 247,
      soldPercent: 71,
      isFlash: false,
      isNew: true,
      isBestseller: true,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Ivory / Charcoal', hex: '#e2ddd3', image: 'assets/images/prod-men-knit.svg' }
      ],
      fit: { small: 7, trueToSize: 87, large: 6 },
      fabric: 'Fine-gauge Waffle Cotton Knit + Tailored Wool-Blend Suiting.',
      description: 'Quiet-luxury quarter-zip knit polo styled with crisp double-pleat trousers for elevated smart-casual wear.'
    },
    {
      id: 'np-009',
      title: 'Cloud-Sole Sculpted Platform Designer Sneakers',
      category: 'shoes',
      tags: ['shoes', 'streetwear', 'women', 'men', 'bestseller'],
      priceUsd: 52.00,
      originalUsd: 89.00,
      rating: 4.8,
      reviews: 478,
      soldPercent: 80,
      isFlash: false,
      isNew: false,
      isBestseller: true,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Triple Cream', hex: '#f4f1ea', image: 'assets/images/prod-sneakers.svg' }
      ],
      fit: { small: 12, trueToSize: 82, large: 6 },
      fabric: 'Layered Microfiber Leather & Featherweight EVA Cushion Sole.',
      description: '5cm architectural chunky outsole with memory-foam footbed that elevates street and tailored outfits.'
    },
    {
      id: 'np-010',
      title: 'Nipoon Trench & Tailored Monolith Duo Edit',
      category: 'women',
      tags: ['women', 'men', 'new'],
      priceUsd: 68.00,
      originalUsd: 115.00,
      rating: 4.9,
      reviews: 194,
      soldPercent: 58,
      isFlash: false,
      isNew: true,
      isBestseller: false,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Oatmeal Trench', hex: '#d8cec1', image: 'assets/images/hero-campaign.svg' },
        { name: 'Cream Tailored', hex: '#efe8dc', image: 'assets/images/prod-women-blazer.svg' }
      ],
      fit: { small: 5, trueToSize: 86, large: 9 },
      fabric: 'Water-repellent Gabardine Twill with satin interior lining.',
      description: 'Signature full-length belted trench with storm flap detailing — our most-requested studio centerpiece.'
    },
    {
      id: 'np-011',
      title: 'Washed Graphite Oversized Drop-Shoulder Tee',
      category: 'streetwear',
      tags: ['streetwear', 'men', 'women'],
      priceUsd: 19.00,
      originalUsd: 32.00,
      rating: 4.7,
      reviews: 810,
      soldPercent: 88,
      isFlash: false,
      isNew: false,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Graphite Black', hex: '#27272a', image: 'assets/images/prod-men-street.svg' },
        { name: 'Sandstone', hex: '#cabba4', image: 'assets/images/prod-hoodie-set.svg' }
      ],
      fit: { small: 4, trueToSize: 76, large: 20 },
      fabric: '100% Organic Enzyme-Washed Cotton (300GSM).',
      description: 'Thick ribbed mock-collar tee with vintage acid wash finish for an effortless boxy drape.'
    },
    {
      id: 'np-012',
      title: 'High-Rise Relaxed Straight Light-Wash Jeans',
      category: 'denim',
      tags: ['denim', 'women', 'streetwear'],
      priceUsd: 36.00,
      originalUsd: 55.00,
      rating: 4.8,
      reviews: 344,
      soldPercent: 69,
      isFlash: false,
      isNew: false,
      isBestseller: false,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Ice Blue', hex: '#87a7c9', image: 'assets/images/prod-denim-set.svg' }
      ],
      fit: { small: 16, trueToSize: 77, large: 7 },
      fabric: '99% Cotton, 1% Comfort Stretch Heritage Denim.',
      description: 'Leg-lengthening high-rise silhouette with vintage whisker fade and reinforced brass hardware.'
    },
    {
      id: 'np-013',
      title: 'Minimalist Ribbed Lounge Hoodie — Oat Edition',
      category: 'hoodies',
      tags: ['hoodies', 'women', 'men', 'new'],
      priceUsd: 31.00,
      originalUsd: 50.00,
      rating: 4.8,
      reviews: 276,
      soldPercent: 64,
      isFlash: false,
      isNew: true,
      isBestseller: false,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Oat Cream', hex: '#e6dac8', image: 'assets/images/prod-hoodie-set.svg' }
      ],
      fit: { small: 6, trueToSize: 80, large: 14 },
      fabric: 'Heavy Brushed Organic Fleece with zero-pill finish.',
      description: 'Clean tonal pull-over hoodie built for airport fits, campus days, and cold-weather layering.'
    },
    {
      id: 'np-014',
      title: 'Golden Hour Midi Dress — Satin Draped Edition',
      category: 'dresses',
      tags: ['dresses', 'women'],
      priceUsd: 33.00,
      originalUsd: 56.00,
      rating: 4.9,
      reviews: 189,
      soldPercent: 73,
      isFlash: false,
      isNew: false,
      isBestseller: true,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Blush Silk', hex: '#f5d9d2', image: 'assets/images/prod-satin-dress.svg' },
        { name: 'Coral Print', hex: '#f29589', image: 'assets/images/prod-summer-dress.svg' }
      ],
      fit: { small: 10, trueToSize: 84, large: 6 },
      fabric: 'Silky Charmeuse Satin with concealed side zip.',
      description: 'Skims the silhouette effortlessly with delicate bias draping and subtle sheen.'
    },
    {
      id: 'np-015',
      title: 'Executive Waffle Knit Polo — Cream Stone',
      category: 'men',
      tags: ['men', 'new'],
      priceUsd: 28.00,
      originalUsd: 45.00,
      rating: 4.7,
      reviews: 162,
      soldPercent: 55,
      isFlash: false,
      isNew: true,
      isBestseller: false,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Cream Stone', hex: '#fbf9f5', image: 'assets/images/prod-men-knit.svg' }
      ],
      fit: { small: 8, trueToSize: 85, large: 7 },
      fabric: 'Breathable Combed Cotton Knit.',
      description: 'Modern open-collar polo with metallic zip detail, tailored to pair cleanly with chinos or denim.'
    },
    {
      id: 'np-016',
      title: 'Noir Signature Quilted Bag & Gold Clasp',
      category: 'accessories',
      tags: ['accessories', 'women', 'bestseller'],
      priceUsd: 22.00,
      originalUsd: 39.00,
      rating: 4.9,
      reviews: 418,
      soldPercent: 83,
      isFlash: false,
      isNew: false,
      isBestseller: true,
      sizes: ['One Size'],
      colors: [
        { name: 'Midnight Noir', hex: '#141416', image: 'assets/images/prod-accessories.svg' }
      ],
      fit: { small: 0, trueToSize: 100, large: 0 },
      fabric: 'Matte Quilted PU Leather & Brushed Brass Chain.',
      description: 'Fits phone, cardholder, keys, and lip gloss with convertible shoulder-to-crossbody chain.'
    }
  ],

  sampleReviews: [
    {
      author: 'Kavindi S.',
      location: 'Colombo 05',
      rating: 5,
      sizeBought: 'M',
      fitNote: 'True to size',
      date: '2 days ago',
      comment: 'Fabric quality eka supiri! Bank deposit karala WhatsApp eken slip eka yawwa, dawas 8n gedaratama awa. Exact same as photos.'
    },
    {
      author: 'Dineth R.',
      location: 'Kandy',
      rating: 5,
      sizeBought: 'L',
      fitNote: 'True to size',
      date: '5 days ago',
      comment: 'Heavyweight material and clean stitching. Worth every rupee. Sampath bank transfer eken pay kale, customer service super fast!'
    },
    {
      author: 'Shehara M.',
      location: 'Galle',
      rating: 5,
      sizeBought: 'S',
      fitNote: 'True to size',
      date: '1 week ago',
      comment: 'Packing eka hari neat, SHEIN wage feel ekak thiyenawa. Definitely ordering again from Nipoon Clothing!'
    }
  ]
};
