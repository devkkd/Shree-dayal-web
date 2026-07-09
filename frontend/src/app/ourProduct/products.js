// ===============================
// OUR PRODUCT MASTER DATA
// ===============================

export const categories = [
  {
    slug: "dresses",
    title: "Dresses",
    image: "/category/dresses.jpg",
    description:
      "Flowing, versatile, and designed to move, our dresses collection spans casual day dresses, maxi dresses, A-line dresses, bohemian styles, and premium silhouettes crafted for international fashion brands.",
  },

  {
    slug: "shirts",
    title: "Blouses, Tops & Shirts",
    image: "/category/shirts.jpg",
    description:
      "Contemporary blouses, shirts, and tops manufactured using premium fabrics with modern silhouettes and export-quality finishing.",
  },

  {
    slug: "skirts",
    title: "Skirts",
    image: "/category/skirts.jpg",
    description:
      "Elegant skirts developed in contemporary silhouettes, premium fabrics, and versatile styles for global fashion collections.",
  },

  {
    slug: "trousers",
    title: "Trousers",
    image: "/category/trousers.jpg",
    description:
      "Fashion trousers combining comfort, durability, and modern tailoring with export-quality manufacturing.",
  },

  {
    slug: "kaftans",
    title: "Kaftans & Cover Ups",
    image: "/category/kaftans.jpg",
    description:
      "Luxury kaftans and cover ups crafted using lightweight fabrics, artistic prints, and premium finishing.",
  },

  {
    slug: "shorts",
    title: "Shorts",
    image: "/category/shorts.jpg",
    description:
      "Stylish women's shorts designed for resort wear, casual collections, and contemporary fashion brands.",
  },

  {
    slug: "co-ords",
    title: "Co-ord Sets",
    image: "/category/coord.jpg",
    description:
      "Matching co-ord sets developed with modern styling, premium fabrics, and export-quality craftsmanship.",
  },

  {
    slug: "rompers",
    title: "Rompers & Jumpsuits",
    image: "/category/rompers.jpg",
    description:
      "Premium rompers and jumpsuits designed for comfort, versatility, and modern international fashion collections.",
  },
];

export const products = [

  // ====================================================
  // DRESSES
  // ====================================================

  {
    id: 1,

    category: "dresses",

    slug: "floral-summer-dress",

    name: "Floral Summer Dress",

    categoryName: "Women's Dresses",

    image: "/drees/dresses/1.png",

    gallery: [
      "/drees/dresses/1.png",
      "/drees/dresses/2.png",
      "/drees/dresses/3.png",
      "/drees/dresses/4.png",
    ],

    colors: [
      "/drees/dresses/1.png",
      "/drees/dresses/2.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Sleeve",
        value:"Half Sleeve"
      },
      {
        label:"Neck",
        value:"Round Neck"
      },
      {
        label:"Fit",
        value:"Regular Fit"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Crafted using premium rayon fabric with vibrant prints and soft hand feel.",
      "Ideal for resort wear, casual collections, and private label manufacturing.",
      "Manufactured with export-quality stitching and premium finishing."
    ]
  },

  {
    id:2,

    category:"dresses",

    slug:"printed-cotton-dress",

    name:"Printed Cotton Dress",

    categoryName:"Women's Dresses",

    image:"/drees/dresses/2.png",

    gallery:[
      "/drees/dresses/2.png",
      "/drees/dresses/3.png",
      "/drees/dresses/4.png",
      "/drees/dresses/5.png",
    ],

    colors:[
      "/drees/dresses/2.png",
      "/drees/dresses/3.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Cotton"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Sleeve",
        value:"3/4 Sleeve"
      },
      {
        label:"Fit",
        value:"Regular Fit"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium cotton dress offering exceptional comfort and breathability.",
      "Designed for international buyers and fashion retailers.",
      "Available for OEM and private label manufacturing."
    ]
  },

  {
    id:3,

    category:"dresses",

    slug:"rayon-printed-dress",

    name:"Rayon Printed Dress",

    categoryName:"Women's Dresses",

    image:"/drees/dresses/3.png",

    gallery:[
      "/drees/dresses/3.png",
      "/drees/dresses/4.png",
      "/drees/dresses/5.png",
      "/drees/dresses/1.png",
    ],

    colors:[
      "/drees/dresses/3.png",
      "/drees/dresses/4.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Sleeve",
        value:"Short Sleeve"
      },
      {
        label:"Fit",
        value:"Comfort Fit"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Elegant rayon printed dress developed for premium export collections.",
      "Lightweight, breathable, and ideal for summer fashion.",
      "Finished with international quality standards."
    ]
  },
    {
    id: 4,

    category: "dresses",

    slug: "designer-maxi-dress",

    name: "Designer Maxi Dress",

    categoryName: "Women's Dresses",

    image: "/drees/dresses/4.png",

    gallery: [
      "/drees/dresses/4.png",
      "/drees/dresses/5.png",
      "/drees/dresses/1.png",
      "/drees/dresses/2.png",
    ],

    colors: [
      "/drees/dresses/4.png",
      "/drees/dresses/5.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label: "Fabric",
        value: "Viscose"
      },
      {
        label: "Pattern",
        value: "Solid"
      },
      {
        label: "Sleeve",
        value: "Full Sleeve"
      },
      {
        label: "Fit",
        value: "Relaxed Fit"
      },
      {
        label: "Length",
        value: "Maxi"
      },
      {
        label: "Country",
        value: "India"
      }
    ],

    about: [
      "Premium designer maxi dress manufactured using high-quality viscose fabrics.",
      "Ideal for premium boutiques, fashion retailers, and luxury collections.",
      "Produced with export-quality stitching and premium finishing."
    ]
  },

  {
    id: 5,

    category: "dresses",

    slug: "boho-dress",

    name: "Boho Dress",

    categoryName: "Women's Dresses",

    image: "/drees/dresses/5.png",

    gallery: [
      "/drees/dresses/5.png",
      "/drees/dresses/1.png",
      "/drees/dresses/2.png",
      "/drees/dresses/3.png",
    ],

    colors: [
      "/drees/dresses/5.png",
      "/drees/dresses/1.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label: "Fabric",
        value: "Rayon"
      },
      {
        label: "Pattern",
        value: "Bohemian Print"
      },
      {
        label: "Sleeve",
        value: "3/4 Sleeve"
      },
      {
        label: "Fit",
        value: "Comfort Fit"
      },
      {
        label: "Style",
        value: "Boho"
      },
      {
        label: "Country",
        value: "India"
      }
    ],

    about: [
      "Bohemian-inspired dress developed using premium rayon fabrics.",
      "Suitable for resort wear, vacation collections, and contemporary fashion brands.",
      "Manufactured under strict export-quality standards."
    ]
  },

  // ====================================================
  // BLOUSES, TOPS & SHIRTS
  // ====================================================

 {
  id: 6,

  category: "shirts",

  slug: "classic-linen-shirt",

  name: "Classic Linen Shirt",

  categoryName: "Blouses, Tops & Shirts",

  image: "/drees/tops/1.png",

  gallery: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
    "/drees/tops/3.png",
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  colors: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Premium Linen" },
    { label: "Pattern", value: "Solid" },
    { label: "Sleeve", value: "Full Sleeve" },
    { label: "Collar", value: "Classic Collar" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Premium linen shirt crafted for breathable comfort and timeless styling.",
    "Suitable for premium fashion brands, boutiques, and export collections.",
    "Finished with superior stitching and international quality standards."
  ]
},

{
  id: 7,

  category: "shirts",

  slug: "printed-viscose-shirt",

  name: "Printed Viscose Shirt",

  categoryName: "Blouses, Tops & Shirts",

  image: "/drees/tops/2.png",

  gallery: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
    "/drees/tops/3.png",
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  colors: [
    "/drees/tops/2.png",
    "/drees/tops/3.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Viscose" },
    { label: "Pattern", value: "Printed" },
    { label: "Sleeve", value: "Full Sleeve" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Premium viscose shirt featuring elegant prints and a soft hand feel.",
    "Designed for contemporary women's fashion collections.",
    "Manufactured with export-quality finishing and detailing."
  ]
},

{
  id: 8,

  category: "shirts",

  slug: "floral-cotton-shirt",

  name: "Floral Cotton Shirt",

  categoryName: "Blouses, Tops & Shirts",

  image: "/drees/tops/3.png",

  gallery: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
    "/drees/tops/3.png",
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  colors: [
    "/drees/tops/3.png",
    "/drees/tops/4.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Cotton" },
    { label: "Pattern", value: "Floral Print" },
    { label: "Sleeve", value: "Half Sleeve" },
    { label: "Fit", value: "Comfort Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Premium cotton shirt with elegant floral prints and breathable comfort.",
    "Ideal for spring-summer collections and international retailers.",
    "Produced with premium export-quality craftsmanship."
  ]
},

{
  id: 9,

  category: "shirts",

  slug: "oversized-shirt",

  name: "Oversized Shirt",

  categoryName: "Blouses, Tops & Shirts",

  image: "/drees/tops/4.png",

  gallery: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
    "/drees/tops/3.png",
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  colors: [
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Cotton Linen" },
    { label: "Pattern", value: "Solid" },
    { label: "Sleeve", value: "Full Sleeve" },
    { label: "Fit", value: "Oversized" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Fashion-forward oversized shirt with a relaxed contemporary silhouette.",
    "Perfect for premium casualwear and international fashion brands.",
    "Manufactured using export-quality fabrics and finishing."
  ]
},

{
  id: 10,

  category: "shirts",

  slug: "casual-striped-shirt",

  name: "Casual Striped Shirt",

  categoryName: "Blouses, Tops & Shirts",

  image: "/drees/tops/5.png",

  gallery: [
    "/drees/tops/1.png",
    "/drees/tops/2.png",
    "/drees/tops/3.png",
    "/drees/tops/4.png",
    "/drees/tops/5.png",
  ],

  colors: [
    "/drees/tops/5.png",
    "/drees/tops/1.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Cotton" },
    { label: "Pattern", value: "Stripe" },
    { label: "Sleeve", value: "Half Sleeve" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Classic striped cotton shirt offering timeless styling and everyday comfort.",
    "Designed for premium retail collections and international buyers.",
    "Finished with superior export-quality stitching and craftsmanship."
  ]
},

  // ====================================================
  // SKIRTS
  // ====================================================

  {
    id: 11,

    category: "skirts",

    slug: "printed-midi-skirt",

    name: "Printed Midi Skirt",

    categoryName: "Skirts",

    image: "/drees/skirts/1.png",

    gallery: [
      "/drees/skirts/1.png",
      "/drees/skirts/2.png",
      "/drees/skirts/3.png",
      "/drees/skirts/4.png",
    ],

    colors: [
      "/drees/skirts/1.png",
      "/drees/skirts/2.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Length",
        value:"Midi"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Elegant printed midi skirt developed for premium fashion collections.",
      "Lightweight, breathable fabric with export-quality finishing.",
      "Suitable for boutiques, retailers, and private label manufacturing."
    ]
  },

  {
    id: 12,

    category: "skirts",

    slug: "floral-maxi-skirt",

    name: "Floral Maxi Skirt",

    categoryName: "Skirts",

    image: "/drees/skirts/2.png",

    gallery: [
      "/drees/skirts/2.png",
      "/drees/skirts/3.png",
      "/drees/skirts/4.png",
      "/drees/skirts/5.png",
    ],

    colors: [
      "/drees/skirts/2.png",
      "/drees/skirts/3.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Viscose"
      },
      {
        label:"Length",
        value:"Maxi"
      },
      {
        label:"Pattern",
        value:"Floral"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium floral maxi skirt designed for contemporary fashion collections.",
      "Elegant silhouette with luxurious drape and comfort.",
      "Manufactured to international export-quality standards."
    ]
  },
    {
    id: 13,

    category: "skirts",

    slug: "pleated-midi-skirt",

    name: "Pleated Midi Skirt",

    categoryName: "Skirts",

    image: "/drees/skirts/3.png",

    gallery: [
      "/drees/skirts/3.png",
      "/drees/skirts/4.png",
      "/drees/skirts/5.png",
      "/drees/skirts/6.png",
    ],

    colors: [
      "/drees/skirts/3.png",
      "/drees/skirts/4.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Poly Viscose"
      },
      {
        label:"Length",
        value:"Midi"
      },
      {
        label:"Pattern",
        value:"Pleated"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Classic pleated midi skirt designed with premium export-quality construction.",
      "Lightweight and comfortable for everyday fashion collections.",
      "Ideal for retailers, boutiques, and private label brands."
    ]
  },

  {
    id: 14,

    category: "skirts",

    slug: "a-line-skirt",

    name: "A-Line Skirt",

    categoryName: "Skirts",

    image: "/drees/skirts/4.png",

    gallery: [
      "/drees/skirts/4.png",
      "/drees/skirts/5.png",
      "/drees/skirts/6.png",
      "/drees/skirts/7.png",
    ],

    colors: [
      "/drees/skirts/4.png",
      "/drees/skirts/5.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton"
      },
      {
        label:"Length",
        value:"Knee Length"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"A-Line"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium A-line skirt with timeless styling and export-quality finishing.",
      "Designed using high-quality cotton fabrics for superior comfort.",
      "Perfect for casual, office, and fashion collections."
    ]
  },

  {
    id: 15,

    category: "skirts",

    slug: "wrap-skirt",

    name: "Wrap Skirt",

    categoryName: "Skirts",

    image: "/drees/skirts/5.png",

    gallery: [
      "/drees/skirts/5.png",
      "/drees/skirts/6.png",
      "/drees/skirts/7.png",
      "/drees/skirts/8.png",
    ],

    colors: [
      "/drees/skirts/5.png",
      "/drees/skirts/6.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Length",
        value:"Midi"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Wrap Style"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Stylish wrap skirt combining comfort, elegance, and premium finishing.",
      "Ideal for resort wear and international fashion collections.",
      "Manufactured with superior export-quality craftsmanship."
    ]
  },

  // ====================================================
  // TROUSERS
  // ====================================================

  {
    id: 16,

    category: "trousers",

    slug: "wide-leg-trouser",

    name: "Wide Leg Trouser",

    categoryName: "Trousers",

    image: "/drees/trousers/1.png",

    gallery: [
      "/drees/trousers/1.png",
      "/drees/trousers/2.png",
      "/drees/trousers/3.png",
      "/drees/trousers/4.png",
    ],

    colors: [
      "/drees/trousers/1.png",
      "/drees/trousers/2.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Linen Blend"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Wide Leg"
      },
      {
        label:"Waist",
        value:"Mid Rise"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium wide-leg trousers offering exceptional comfort and contemporary styling.",
      "Designed for modern fashion collections and international buyers.",
      "Manufactured with export-quality finishing."
    ]
  },

  {
    id: 17,

    category: "trousers",

    slug: "straight-fit-trouser",

    name: "Straight Fit Trouser",

    categoryName: "Trousers",

    image: "/drees/trousers/2.png",

    gallery: [
      "/drees/trousers/2.png",
      "/drees/trousers/3.png",
      "/drees/trousers/4.png",
      "/drees/trousers/5.png",
    ],

    colors: [
      "/drees/trousers/2.png",
      "/drees/trousers/3.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Straight Fit"
      },
      {
        label:"Waist",
        value:"Mid Rise"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Elegant straight-fit trousers developed for premium retail collections.",
      "Comfortable construction with modern tailoring and export-quality finishing.",
      "Suitable for casual and formal fashion collections."
    ]
  },
    {
    id: 18,

    category: "trousers",

    slug: "printed-palazzo",

    name: "Printed Palazzo",

    categoryName: "Trousers",

    image: "/drees/trousers/3.png",

    gallery: [
      "/drees/trousers/3.png",
      "/drees/trousers/4.png",
      "/drees/trousers/5.png",
      "/drees/trousers/1.png",
    ],

    colors: [
      "/drees/trousers/3.png",
      "/drees/trousers/4.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Palazzo"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Comfortable printed palazzo trousers manufactured using premium rayon fabric.",
      "Ideal for resort wear, casual collections, and export markets.",
      "Premium stitching and quality finishing."
    ]
  },

  {
    id: 19,

    category: "trousers",

    slug: "cargo-trouser",

    name: "Cargo Trouser",

    categoryName: "Trousers",

    image: "/drees/trousers/4.png",

    gallery: [
      "/drees/trousers/4.png",
      "/drees/trousers/5.png",
      "/drees/trousers/1.png",
      "/drees/trousers/2.png",
    ],

    colors: [
      "/drees/trousers/4.png",
      "/drees/trousers/5.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton Twill"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Cargo"
      },
      {
        label:"Waist",
        value:"Mid Rise"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium cargo trousers combining utility styling with superior comfort.",
      "Designed for modern fashion collections and export buyers.",
      "Manufactured with durable construction and premium finishing."
    ]
  },

  {
    id: 20,

    category: "trousers",

    slug: "relaxed-fit-trouser",

    name: "Relaxed Fit Trouser",

    categoryName: "Trousers",

    image: "/drees/trousers/5.png",

    gallery: [
      "/drees/trousers/5.png",
      "/drees/trousers/1.png",
      "/drees/trousers/2.png",
      "/drees/trousers/3.png",
    ],

    colors: [
      "/drees/trousers/5.png",
      "/drees/trousers/2.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Linen Blend"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Relaxed fit trousers designed for effortless comfort and premium styling.",
      "Suitable for lifestyle collections, resort wear, and international retailers.",
      "Produced under export-quality manufacturing standards."
    ]
  },

  // ====================================================
  // KAFTANS & COVER UPS
  // ====================================================

  {
    id: 21,

    category: "kaftans",

    slug: "printed-kaftan",

    name: "Printed Kaftan",

    categoryName: "Kaftans & Cover Ups",

    image: "/drees/kaftanandcoverups/1.png",

    gallery: [
      "/drees/kaftanandcoverups/1.png",
      "/drees/kaftanandcoverups/2.png",
      "/drees/kaftanandcoverups/3.png",
      "/drees/kaftanandcoverups/4.png",
    ],

    colors: [
      "/drees/kaftanandcoverups/1.png",
      "/drees/kaftanandcoverups/2.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Sleeve",
        value:"Kimono"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium printed kaftan designed using lightweight rayon fabrics.",
      "Perfect for resort wear, beach collections, and luxury fashion brands.",
      "Finished with export-quality craftsmanship."
    ]
  },

  {
    id: 22,

    category: "kaftans",

    slug: "resort-kaftan",

    name: "Resort Kaftan",

    categoryName: "Kaftans & Cover Ups",

    image: "/drees/kaftanandcoverups/2.png",

    gallery: [
      "/drees/kaftanandcoverups/2.png",
      "/drees/kaftanandcoverups/3.png",
      "/drees/kaftanandcoverups/4.png",
      "/drees/kaftanandcoverups/5.png",
    ],

    colors: [
      "/drees/kaftanandcoverups/2.png",
      "/drees/kaftanandcoverups/3.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Loose Fit"
      },
      {
        label:"Sleeve",
        value:"Wide Sleeve"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Luxury resort kaftan developed for premium international buyers.",
      "Breathable fabrics and elegant silhouettes for all-day comfort.",
      "Manufactured with superior export-quality finishing."
    ]
  },
    {
    id: 23,

    category: "kaftans",

    slug: "beach-cover-up",

    name: "Beach Cover Up",

    categoryName: "Kaftans & Cover Ups",

    image: "/drees/kaftanandcoverups/3.png",

    gallery: [
      "/drees/kaftanandcoverups/3.png",
      "/drees/kaftanandcoverups/4.png",
      "/drees/kaftanandcoverups/5.png",
      "/drees/kaftanandcoverups/6.png",
    ],

    colors: [
      "/drees/kaftanandcoverups/3.png",
      "/drees/kaftanandcoverups/4.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton Voile"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Sleeve",
        value:"Kimono"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium beach cover up crafted using lightweight breathable fabrics.",
      "Perfect for vacation wear, cruise collections, and resort fashion.",
      "Manufactured with export-quality stitching and finishing."
    ]
  },

  {
    id: 24,

    category: "kaftans",

    slug: "embroidered-kaftan",

    name: "Embroidered Kaftan",

    categoryName: "Kaftans & Cover Ups",

    image: "/drees/kaftanandcoverups/4.png",

    gallery: [
      "/drees/kaftanandcoverups/4.png",
      "/drees/kaftanandcoverups/5.png",
      "/drees/kaftanandcoverups/6.png",
      "/drees/kaftanandcoverups/7.png",
    ],

    colors: [
      "/drees/kaftanandcoverups/4.png",
      "/drees/kaftanandcoverups/5.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Viscose"
      },
      {
        label:"Technique",
        value:"Embroidery"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Sleeve",
        value:"Wide Sleeve"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Elegant embroidered kaftan featuring premium craftsmanship.",
      "Designed for boutique collections and international luxury brands.",
      "Finished with exceptional export-quality detailing."
    ]
  },

  {
    id: 25,

    category: "kaftans",

    slug: "luxury-kaftan",

    name: "Luxury Kaftan",

    categoryName: "Kaftans & Cover Ups",

    image: "/drees/kaftanandcoverups/5.png",

    gallery: [
      "/drees/kaftanandcoverups/5.png",
      "/drees/kaftanandcoverups/6.png",
      "/drees/kaftanandcoverups/7.png",
      "/drees/kaftanandcoverups/1.png",
    ],

    colors: [
      "/drees/kaftanandcoverups/5.png",
      "/drees/kaftanandcoverups/6.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Premium Rayon"
      },
      {
        label:"Pattern",
        value:"Designer Print"
      },
      {
        label:"Fit",
        value:"Luxury Fit"
      },
      {
        label:"Sleeve",
        value:"Flowing Sleeve"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Luxury kaftan designed with elegant drape and premium export-quality fabrics.",
      "Perfect for high-end resort wear and exclusive fashion collections.",
      "Manufactured with strict quality control and superior finishing."
    ]
  },

  // ====================================================
  // SHORTS
  // ====================================================

  {
    id: 26,

    category: "shorts",

    slug: "casual-cotton-shorts",

    name: "Casual Cotton Shorts",

    categoryName: "Shorts",

    image: "/drees/shorts/1.png",

    gallery: [
      "/drees/shorts/1.png",
      "/drees/shorts/2.png",
      "/drees/shorts/3.png",
      "/drees/shorts/4.png",
    ],

    colors: [
      "/drees/shorts/1.png",
      "/drees/shorts/2.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Cotton"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium cotton shorts developed for modern casual fashion collections.",
      "Comfortable construction with soft hand feel and export-quality finishing.",
      "Ideal for resort wear and international retail brands."
    ]
  },

  {
    id:27,

    category:"shorts",

    slug:"printed-shorts",

    name:"Printed Shorts",

    categoryName:"Shorts",

    image:"/drees/shorts/2.png",

    gallery:[
      "/drees/shorts/2.png",
      "/drees/shorts/3.png",
      "/drees/shorts/4.png",
      "/drees/shorts/1.png",
    ],

    colors:[
      "/drees/shorts/2.png",
      "/drees/shorts/3.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Lightweight printed shorts manufactured using premium rayon fabric.",
      "Perfect for summer collections, resort wear, and export markets.",
      "Produced with international quality standards."
    ]
  },
    {
    id: 28,

    category: "shorts",

    slug: "linen-shorts",

    name: "Linen Shorts",

    categoryName: "Shorts",

    image: "/drees/shorts/3.png",

    gallery: [
      "/drees/shorts/3.png",
      "/drees/shorts/4.png",
      "/drees/shorts/1.png",
      "/drees/shorts/2.png",
    ],

    colors: [
      "/drees/shorts/3.png",
      "/drees/shorts/4.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Linen Blend"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium linen shorts offering breathable comfort and elegant styling.",
      "Ideal for resort wear, summer collections, and international retailers.",
      "Manufactured with export-quality stitching and premium finishing."
    ]
  },

  {
    id: 29,

    category: "shorts",

    slug: "high-waist-shorts",

    name: "High Waist Shorts",

    categoryName: "Shorts",

    image: "/drees/shorts/4.png",

    gallery: [
      "/drees/shorts/4.png",
      "/drees/shorts/1.png",
      "/drees/shorts/2.png",
      "/drees/shorts/3.png",
    ],

    colors: [
      "/drees/shorts/4.png",
      "/drees/shorts/1.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Cotton Twill"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"High Waist"
      },
      {
        label:"Closure",
        value:"Button"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Fashionable high-waist shorts with a premium tailored finish.",
      "Designed for modern casual collections and export-quality production.",
      "Comfortable construction with superior craftsmanship."
    ]
  },

  {
    id: 30,

    category: "shorts",

    slug: "resort-shorts",

    name: "Resort Shorts",

    categoryName: "Shorts",

    image: "/drees/shorts/1.png",

    gallery: [
      "/drees/shorts/1.png",
      "/drees/shorts/2.png",
      "/drees/shorts/3.png",
      "/drees/shorts/4.png",
    ],

    colors: [
      "/drees/shorts/1.png",
      "/drees/shorts/3.png",
    ],

    sizes: ["XS","S","M","L","XL"],

    moq: "100 Pieces",

    specifications: [
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Waist",
        value:"Elastic"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium resort shorts crafted for vacation and beachwear collections.",
      "Soft fabrics with export-quality finishing and excellent comfort.",
      "Suitable for private label and international fashion brands."
    ]
  },

  // ====================================================
  // CO-ORD SETS
  // ====================================================

  {
  id: 31,

  category: "co-ords",

  slug: "printed-coord-set",

  name: "Printed Co-ord Set",

  categoryName: "Co-ord Sets",

  image: "/drees/coordsets1/1.png",

  gallery: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  colors: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Premium Rayon" },
    { label: "Pattern", value: "Printed" },
    { label: "Pieces", value: "2 Piece Set" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Premium printed co-ord set designed with contemporary silhouettes and vibrant patterns.",
    "Crafted using export-quality fabrics for superior comfort and durability.",
    "Ideal for international fashion brands, retailers, and private label collections."
  ]
},

{
  id: 32,

  category: "co-ords",

  slug: "solid-coord-set",

  name: "Solid Co-ord Set",

  categoryName: "Co-ord Sets",

  image: "/drees/coordsets1/2.png",

  gallery: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  colors: [
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Linen Blend" },
    { label: "Pattern", value: "Solid" },
    { label: "Pieces", value: "2 Piece Set" },
    { label: "Fit", value: "Relaxed Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Elegant solid co-ord set offering clean styling with premium tailoring.",
    "Developed for modern lifestyle collections and export markets.",
    "Finished with international quality standards and superior craftsmanship."
  ]
},

{
  id: 33,

  category: "co-ords",

  slug: "floral-coord-set",

  name: "Floral Co-ord Set",

  categoryName: "Co-ord Sets",

  image: "/drees/coordsets1/3.png",

  gallery: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  colors: [
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Cotton" },
    { label: "Pattern", value: "Floral Print" },
    { label: "Pieces", value: "2 Piece Set" },
    { label: "Fit", value: "Comfort Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Premium floral co-ord set featuring elegant prints and breathable fabrics.",
    "Designed for boutique collections and premium fashion retailers.",
    "Manufactured with export-quality stitching and finishing."
  ]
},

{
  id: 34,

  category: "co-ords",

  slug: "linen-coord-set",

  name: "Linen Co-ord Set",

  categoryName: "Co-ord Sets",

  image: "/drees/coordsets1/4.png",

  gallery: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  colors: [
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Premium Linen" },
    { label: "Pattern", value: "Solid" },
    { label: "Pieces", value: "2 Piece Set" },
    { label: "Fit", value: "Relaxed Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Luxury linen co-ord set crafted for premium resort and lifestyle collections.",
    "Offers breathable comfort with elegant export-quality tailoring.",
    "Suitable for international fashion brands and wholesalers."
  ]
},

{
  id: 35,

  category: "co-ords",

  slug: "designer-coord-set",

  name: "Designer Co-ord Set",

  categoryName: "Co-ord Sets",

  image: "/drees/coordsets1/5.png",

  gallery: [
    "/drees/coordsets1/1.png",
    "/drees/coordsets1/2.png",
    "/drees/coordsets1/3.png",
    "/drees/coordsets1/4.png",
    "/drees/coordsets1/5.png",
  ],

  colors: [
    "/drees/coordsets1/5.png",
    "/drees/coordsets1/1.png",
  ],

  sizes: ["XS","S","M","L","XL"],

  moq: "100 Pieces",

  specifications: [
    { label: "Fabric", value: "Premium Rayon" },
    { label: "Pattern", value: "Designer Print" },
    { label: "Pieces", value: "2 Piece Set" },
    { label: "Fit", value: "Regular Fit" },
    { label: "Country", value: "India" }
  ],

  about: [
    "Designer co-ord set developed for premium international fashion collections.",
    "Combines modern styling with exceptional export-quality craftsmanship.",
    "Perfect for luxury boutiques, retailers, and private label brands."
  ]
},

  // ====================================================
  // ROMPERS & JUMPSUITS
  // ====================================================

  {
    id: 36,

    category: "rompers",

    slug: "printed-romper",

    name: "Printed Romper",

    categoryName: "Rompers & Jumpsuits",

    image: "/drees/rompersjumpsuits/1.png",

    gallery: [
      "/drees/rompersjumpsuits/1.png",
      "/drees/rompersjumpsuits/2.png",
      "/drees/rompersjumpsuits/3.png",
      "/drees/rompersjumpsuits/4.png",
    ],

    colors:[
      "/drees/rompersjumpsuits/1.png",
      "/drees/rompersjumpsuits/2.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Rayon"
      },
      {
        label:"Pattern",
        value:"Printed"
      },
      {
        label:"Sleeve",
        value:"Half Sleeve"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium printed romper designed for modern fashion collections.",
      "Comfortable silhouette with export-quality finishing.",
      "Perfect for casual and resort wear."
    ]
  },

  {
    id:37,

    category:"rompers",

    slug:"linen-jumpsuit",

    name:"Linen Jumpsuit",

    categoryName:"Rompers & Jumpsuits",

    image:"/drees/rompersjumpsuits/2.png",

    gallery:[
      "/drees/rompersjumpsuits/2.png",
      "/drees/rompersjumpsuits/3.png",
      "/drees/rompersjumpsuits/4.png",
      "/drees/rompersjumpsuits/5.png",
    ],

    colors:[
      "/drees/rompersjumpsuits/2.png",
      "/drees/rompersjumpsuits/3.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Linen"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Relaxed"
      },
      {
        label:"Length",
        value:"Full Length"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium linen jumpsuit with elegant tailoring and modern styling.",
      "Ideal for premium boutiques and export fashion collections.",
      "Crafted with superior quality standards."
    ]
  },

  {
    id:38,

    category:"rompers",

    slug:"belted-jumpsuit",

    name:"Belted Jumpsuit",

    categoryName:"Rompers & Jumpsuits",

    image:"/drees/rompersjumpsuits/3.png",

    gallery:[
      "/drees/rompersjumpsuits/3.png",
      "/drees/rompersjumpsuits/4.png",
      "/drees/rompersjumpsuits/5.png",
      "/drees/rompersjumpsuits/6.png",
    ],

    colors:[
      "/drees/rompersjumpsuits/3.png",
      "/drees/rompersjumpsuits/4.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Viscose"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Slim Fit"
      },
      {
        label:"Style",
        value:"Belted"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Elegant belted jumpsuit developed for premium international collections.",
      "Contemporary styling with luxurious export-quality finishing.",
      "Ideal for modern fashion brands."
    ]
  },

  {
    id:39,

    category:"rompers",

    slug:"designer-romper",

    name:"Designer Romper",

    categoryName:"Rompers & Jumpsuits",

    image:"/drees/rompersjumpsuits/4.png",

    gallery:[
      "/drees/rompersjumpsuits/4.png",
      "/drees/rompersjumpsuits/5.png",
      "/drees/rompersjumpsuits/6.png",
      "/drees/rompersjumpsuits/7.png",
    ],

    colors:[
      "/drees/rompersjumpsuits/4.png",
      "/drees/rompersjumpsuits/5.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Premium Rayon"
      },
      {
        label:"Pattern",
        value:"Designer Print"
      },
      {
        label:"Fit",
        value:"Regular"
      },
      {
        label:"Sleeve",
        value:"Sleeveless"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Premium designer romper with sophisticated styling.",
      "Manufactured using export-quality fabrics and finishing.",
      "Perfect for luxury retail collections."
    ]
  },

  {
    id:40,

    category:"rompers",

    slug:"fashion-jumpsuit",

    name:"Fashion Jumpsuit",

    categoryName:"Rompers & Jumpsuits",

    image:"/drees/rompersjumpsuits/5.png",

    gallery:[
      "/drees/rompersjumpsuits/5.png",
      "/drees/rompersjumpsuits/6.png",
      "/drees/rompersjumpsuits/7.png",
      "/drees/rompersjumpsuits/8.png",
    ],

    colors:[
      "/drees/rompersjumpsuits/5.png",
      "/drees/rompersjumpsuits/6.png",
    ],

    sizes:["XS","S","M","L","XL"],

    moq:"100 Pieces",

    specifications:[
      {
        label:"Fabric",
        value:"Cotton Blend"
      },
      {
        label:"Pattern",
        value:"Solid"
      },
      {
        label:"Fit",
        value:"Comfort Fit"
      },
      {
        label:"Length",
        value:"Full Length"
      },
      {
        label:"Country",
        value:"India"
      }
    ],

    about:[
      "Modern fashion jumpsuit designed for global apparel collections.",
      "Exceptional comfort with premium export-quality workmanship.",
      "Suitable for boutiques, retailers, and private label manufacturing."
    ]
  }

];