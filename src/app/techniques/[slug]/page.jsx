import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const craftDetails = [

  {
    slug: "shiffily-work",

    title: "Shiffily Work",

    heroImage: "/crafts/12.png",

    gallery: [
      "/crafts/12.png",
      "/crafts/12.png",
      "/crafts/12.png",
      "/crafts/12.png",
      "/crafts/12.png",
      "/crafts/12.png",
    ],

    shortDescription:
      "Elegant Schiffli embroidery with delicate cutwork, adding timeless charm and refined craftsmanship to every garment.",

    description:
      "Schiffli embroidery is one of the finest embroidery techniques used in premium fashion garments. Crafted using precision embroidery machines, it creates delicate cutwork patterns, floral motifs, and intricate detailing that enhance the elegance of every fabric. At Shree Dayal Fashions LLP, our Schiffli collection combines traditional craftsmanship with modern production technology, ensuring export-quality garments suitable for global markets.",

    features: [
      "Premium Export Quality",
      "Elegant Cutwork Patterns",
      "Soft & Comfortable Finish",
      "Durable Stitching",
      "Available In Cotton, Rayon & Linen",
      "Suitable For Premium Women's Wear",
    ],

    applications: [
      "Maxi Dresses",
      "Midi Dresses",
      "Tops",
      "Kaftans",
      "Shirts",
      "Co-ord Sets",
    ],

    process: [
      "Fabric Selection",
      "Schiffli Embroidery",
      "Cutwork Finishing",
      "Quality Inspection",
      "Final Stitching",
      "Packing & Export",
    ],
  },
{
  slug: "stone-wash",

  title: "Stone Wash",

  heroImage: "/crafts/13.png",

  gallery: [
    "/crafts/13.png",
    "/crafts/13.png",
    "/crafts/13.png",
    "/crafts/13.png",
    "/crafts/13.png",
    "/crafts/13.png",
  ],

  shortDescription:
    "A special washing process that gives fabrics a soft feel, faded finish, and a naturally stylish vintage look.",

  description:
    "Stone wash is a premium garment finishing technique that gives fabric a soft hand feel and fashionable vintage appearance while maintaining durability and comfort.",

  features: [
    "Vintage Finish",
    "Soft Feel",
    "Premium Quality",
    "Export Standard",
    "Long Lasting",
    "Eco Friendly Finish",
  ],

  applications: [
    "Dresses",
    "Shirts",
    "Co-ord Sets",
    "Tops",
    "Tunics",
    "Kaftans",
  ],

  process: [
    "Garment Stitching",
    "Stone Washing",
    "Softening",
    "Quality Check",
    "Ironing",
    "Packing",
  ],
},

{
  slug: "procion-technique-print",

  title: "Procion Technique Print",

  heroImage: "/crafts/14.png",

  gallery: [
    "/crafts/14.png",
    "/crafts/14.png",
    "/crafts/14.png",
    "/crafts/14.png",
    "/crafts/14.png",
    "/crafts/14.png",
  ],

  shortDescription:
    "High-quality dye printing delivering vibrant colours and premium finish.",

  description:
    "Procion dye printing is known for vibrant colours, excellent wash fastness and luxurious appearance on premium garments.",

  features: [
    "Bright Colours",
    "Premium Dye",
    "Wash Fast",
    "Export Quality",
    "Soft Finish",
    "Eco Friendly",
  ],

  applications: [
    "Dresses",
    "Kaftans",
    "Shirts",
    "Tops",
    "Tunics",
    "Co-ords",
  ],

  process: [
    "Fabric Prep",
    "Printing",
    "Steaming",
    "Washing",
    "Quality Check",
    "Packing",
  ],
},

{
  slug: "patch-work",

  title: "Patch Work",

  heroImage: "/crafts/16.png",

  gallery: [
    "/crafts/16.png",
    "/crafts/16.png",
    "/crafts/16.png",
    "/crafts/16.png",
    "/crafts/16.png",
    "/crafts/16.png",
  ],

  shortDescription:
    "Creative handcrafted patchwork adding texture and uniqueness.",

  description:
    "Patch work combines multiple fabrics together creating artistic garments with handcrafted detailing.",

  features: [
    "Handcrafted",
    "Premium Finish",
    "Creative Design",
    "Unique Look",
    "Export Quality",
    "Luxury Feel",
  ],

  applications: [
    "Jackets",
    "Dresses",
    "Tops",
    "Shirts",
    "Kaftans",
    "Co-ords",
  ],

  process: [
    "Fabric Selection",
    "Patch Cutting",
    "Hand Stitching",
    "Finishing",
    "Quality Check",
    "Packing",
  ],
},

{
  slug: "ombre-technique",

  title: "Ombre Technique",

  heroImage: "/crafts/15.png",

  gallery: [
    "/crafts/15.png",
    "/crafts/15.png",
    "/crafts/15.png",
    "/crafts/15.png",
    "/crafts/15.png",
    "/crafts/15.png",
  ],

  shortDescription:
    "Beautiful gradient dyeing technique with seamless colour transition.",

  description:
    "Ombre dyeing creates elegant colour transitions that make garments look modern and premium.",

  features: [
    "Gradient Finish",
    "Premium Dye",
    "Luxury Look",
    "Soft Feel",
    "Export Quality",
    "Unique Pattern",
  ],

  applications: [
    "Dresses",
    "Kaftans",
    "Shirts",
    "Tunics",
    "Beachwear",
    "Co-ords",
  ],

  process: [
    "Fabric Prep",
    "Gradient Dye",
    "Drying",
    "Ironing",
    "Inspection",
    "Packing",
  ],
},
{
  slug: "machine-embroidery",

  title: "Machine Embroidery",

  heroImage: "/crafts/17.png",

  gallery: [
    "/crafts/17.png",
    "/crafts/17.png",
    "/crafts/17.png",
    "/crafts/17.png",
    "/crafts/17.png",
    "/crafts/17.png",
  ],

  shortDescription:
    "Precision embroidery with intricate detailing and premium craftsmanship.",

  description:
    "Machine embroidery combines advanced technology with precision stitching to create clean, elegant, and durable embroidery suitable for premium fashion garments and export-quality production.",

  features: [
    "Precision Stitching",
    "Export Quality",
    "High Durability",
    "Premium Finish",
    "Custom Designs",
    "Luxury Appearance",
  ],

  applications: [
    "Dresses",
    "Tops",
    "Shirts",
    "Co-ord Sets",
    "Kaftans",
    "Tunics",
  ],

  process: [
    "Design Digitizing",
    "Fabric Setup",
    "Machine Embroidery",
    "Thread Trimming",
    "Quality Check",
    "Packing",
  ],
},

{
  slug: "hand-work",

  title: "Hand Work",

  heroImage: "/crafts/18.png",

  gallery: [
    "/crafts/18.png",
    "/crafts/18.png",
    "/crafts/18.png",
    "/crafts/18.png",
    "/crafts/18.png",
    "/crafts/18.png",
  ],

  shortDescription:
    "Beautiful handcrafted embellishments created by skilled artisans.",

  description:
    "Our handcrafted work showcases the rich heritage of Indian craftsmanship with detailed embellishments that make every garment unique and luxurious.",

  features: [
    "100% Handmade",
    "Premium Finish",
    "Luxury Look",
    "Fine Detailing",
    "Skilled Artisans",
    "Export Standard",
  ],

  applications: [
    "Luxury Dresses",
    "Kaftans",
    "Tunics",
    "Shirts",
    "Premium Tops",
    "Ethnic Wear",
  ],

  process: [
    "Design Planning",
    "Hand Embroidery",
    "Finishing",
    "Quality Check",
    "Ironing",
    "Packing",
  ],
},

{
  slug: "hand-painting",

  title: "Hand Painting",

  heroImage: "/crafts/19.png",

  gallery: [
    "/crafts/19.png",
    "/crafts/19.png",
    "/crafts/19.png",
    "/crafts/19.png",
    "/crafts/19.png",
    "/crafts/19.png",
  ],

  shortDescription:
    "Hand-painted garments featuring artistic patterns and vibrant colours.",

  description:
    "Every garment is individually hand painted by experienced artists, ensuring unique artwork with premium export quality and exceptional craftsmanship.",

  features: [
    "Artist Crafted",
    "Unique Design",
    "Premium Colours",
    "Luxury Finish",
    "Eco Friendly",
    "Export Quality",
  ],

  applications: [
    "Kaftans",
    "Dresses",
    "Tunics",
    "Shirts",
    "Beachwear",
    "Co-ords",
  ],

  process: [
    "Fabric Preparation",
    "Hand Painting",
    "Colour Fixing",
    "Drying",
    "Inspection",
    "Packing",
  ],
},

{
  slug: "hand-embroidery",

  title: "Hand Embroidery",

  heroImage: "/crafts/20.png",

  gallery: [
    "/crafts/20.png",
    "/crafts/20.png",
    "/crafts/20.png",
    "/crafts/20.png",
    "/crafts/20.png",
    "/crafts/20.png",
  ],

  shortDescription:
    "Intricate embroidery handcrafted with traditional artisan techniques.",

  description:
    "Hand embroidery adds timeless elegance through carefully stitched decorative patterns, making each garment exclusive and luxurious.",

  features: [
    "Traditional Craft",
    "Premium Finish",
    "Luxury Detailing",
    "Fine Stitching",
    "Artisan Made",
    "Export Quality",
  ],

  applications: [
    "Luxury Dresses",
    "Premium Tops",
    "Kaftans",
    "Tunics",
    "Shirts",
    "Ethnic Wear",
  ],

  process: [
    "Artwork",
    "Hand Stitching",
    "Finishing",
    "Inspection",
    "Ironing",
    "Packing",
  ],
},

{
  slug: "discharge-print",

  title: "Discharge Print",

  heroImage: "/crafts/22.png",

  gallery: [
    "/crafts/22.png",
    "/crafts/22.png",
    "/crafts/22.png",
    "/crafts/22.png",
    "/crafts/22.png",
    "/crafts/22.png",
  ],

  shortDescription:
    "Premium discharge printing with soft touch and vibrant appearance.",

  description:
    "Discharge printing removes fabric dye to create exceptionally soft prints with excellent durability and premium colour definition.",

  features: [
    "Soft Touch",
    "Premium Finish",
    "Long Lasting",
    "Eco Friendly",
    "Export Quality",
    "Wash Resistant",
  ],

  applications: [
    "Shirts",
    "Tops",
    "Kaftans",
    "Dresses",
    "Tunics",
    "Co-ords",
  ],

  process: [
    "Printing",
    "Colour Removal",
    "Heat Treatment",
    "Inspection",
    "Finishing",
    "Packing",
  ],
},

{
  slug: "cord-embroidery",

  title: "Cord Embroidery",

  heroImage: "/crafts/21.png",

  gallery: [
    "/crafts/21.png",
    "/crafts/21.png",
    "/crafts/21.png",
    "/crafts/21.png",
    "/crafts/21.png",
    "/crafts/21.png",
  ],

  shortDescription:
    "Raised embroidery using decorative cords for luxurious texture.",

  description:
    "Cord embroidery creates bold raised patterns using decorative cords, delivering premium texture and luxurious handcrafted appeal.",

  features: [
    "Raised Texture",
    "Luxury Finish",
    "Premium Look",
    "Handcrafted Appeal",
    "Export Quality",
    "Fine Detailing",
  ],

  applications: [
    "Luxury Dresses",
    "Jackets",
    "Premium Tops",
    "Kaftans",
    "Tunics",
    "Designer Wear",
  ],

  process: [
    "Design Layout",
    "Cord Placement",
    "Embroidery",
    "Finishing",
    "Inspection",
    "Packing",
  ],
},
];

/* Reusable inline-style button so every CTA button on the page
   renders identically and is fully responsive via clamp() */
function Btn({ href, children, variant = "solid" }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "clamp(10px, 1.8vw, 15px) clamp(20px, 3.5vw, 38px)",
    borderRadius: "999px",
    fontSize: "clamp(13px, 1.5vw, 15px)",
    fontWeight: 600,
    whiteSpace: "nowrap",
    textDecoration: "none",
    transition: "all .3s ease",
    lineHeight: 1.2,
  };

  const variants = {
    solid: {
      ...base,
      background: "#ffffff",
      color: "#649933",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    },
    outline: {
      ...base,
      background: "transparent",
      color: "#ffffff",
      border: "2px solid #ffffff",
    },
    outlineGreen: {
      ...base,
      background: "transparent",
      color: "#649933",
      border: "2px solid #649933",
    },
  };

  return (
    <Link href={href} style={variants[variant]} className="site-btn">
      {children}
    </Link>
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const craft = craftDetails.find((item) => item.slug === slug);

  if (!craft) {
    notFound();
  }

  return (
    <section className="craft-page">
      <style>{`
        .craft-page {
          background: #FFFEFB;
          padding: 80px 0 80px;
        }

        .craft-page .container{
  width:100%;
  max-width:1400px;
  margin-inline:auto;
  padding-inline:clamp(20px,4vw,48px);
}
    .section-title{
  font-size: clamp(18px,3vw,26px);
  font-weight:400;
  color:#0E0E0E;
  margin:0;
  padding:0;
}
.section-subtitle{
  margin-bottom: clamp(20px,3vw,30px);
}
  .section-gap{
  padding-top: clamp(55px,6vw,80px);
}

.section-gap:first-child{
  padding-top:0;
}

        @media (max-width: 768px) {
          .craft-page {
            padding: 48px 0 48px;
          }
          .craft-page .container {
            padding: 0 20px;
          }
        }

        .site-btn:hover { transform: scale(1.045); }
        .site-btn:active { transform: scale(0.97); }
  .feature-box {
  display: flex;
  align-items: center;
  justify-content: flex-start;

  width: 100%;
  min-height: 44px;

  gap: 10px;
  padding-left: 2px;

  text-align: left;
}
          .craft-page{
    padding:40px 0;
  }

  .craft-page .container{
    padding-inline:18px;
  }

  .section-gap{
    padding-top:50px;
  }

      `}</style>

      <div className="container">

        {/* About - centered */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-[900px] text-center">
    <p
  className="uppercase tracking-[3px] sm:tracking-[4px] text-[#649933] text-xs sm:text-sm font-semibold"
  style={{ marginBottom: "10px" }}
>
  Craft Technique
</p>
        <h2
  className="section-title tracking-tight"
  style={{ marginBottom: "28px" }}
>
              About {craft.title}
            </h2>
            <p className="text-[15px] sm:text-[17px] leading-7 sm:leading-8 text-[#5A5A5A]">
              {craft.description}
            </p>
          </div>
        </div>

        {/* Features - left aligned, compact */}
        <div className="section-gap">
       <h2
  className="section-title"
  style={{ marginBottom: "28px" }}
>
  Key Features
</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {craft.features.map((item, index) => (
              <div
                key={index}
               className="group bg-white rounded-2xl py-5 px-4 sm:py-6 sm:px-5 border border-[#EDEDED] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_rgba(100,153,51,0.15)] hover:border-[#649933]/30 hover:-translate-y-1 transition-all duration-300 ease-out"
              >
                <div className="feature-box">
                  <div
                    className="shrink-0 flex items-center justify-center rounded-full text-white font-bold group-hover:scale-110 transition-transform duration-300"
                    style={{
  width: "clamp(24px, 3vw, 30px)",
  height: "clamp(24px, 3vw, 30px)",
  background: "#649933",
  boxShadow: "0 5px 12px rgba(100,153,51,0.30)",
  fontSize: "clamp(11px, 1.2vw, 14px)",
}}
                  >
                    ✓
                  </div>
                  <h3 className="text-sm sm:text-base  text-[#111] leading-snug">
                    {item}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications */}
        <div className="section-gap">
        <h2
  className="section-title"
  style={{ marginBottom: "28px" }}
>
  Applications
</h2>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            {craft.applications.map((item, index) => (
             <span
  key={index}
  className="
    inline-flex
    items-center
    justify-center

    min-w-[170px]
    sm:min-w-[190px]

    h-[52px]
    sm:h-[56px]

    px-6

    rounded-full
    bg-white
    border
    border-[#E8E8E8]

    shadow-sm
    hover:shadow-lg

    text-center
    text-[13px]
    sm:text-[14px]
    font-medium
    text-[#111]

    transition-all
    duration-300

    hover:bg-[#649933]
    hover:text-white
    hover:border-[#649933]
  "
>
  {item}
</span>
            ))}
          </div>
        </div>

        {/* Manufacturing Process - compact, 2 cols mobile / 3 cols desktop */}
        <div className="section-gap">
       <h2
  className="section-title"
  style={{ marginBottom: "28px" }}
>
  Manufacturing Process
</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
  {craft.process.map((step, index) => (
    <div
      key={index}
      className="
        group
        bg-white
        rounded-2xl
        py-5
        px-4
        sm:py-6
        sm:px-5
        border
        border-[#EDEDED]
        shadow-[0_2px_10px_rgba(0,0,0,0.04)]
        hover:shadow-[0_12px_28px_rgba(100,153,51,0.15)]
        hover:border-[#649933]/30
        hover:-translate-y-1
        transition-all
        duration-300
        ease-out
      "
    >
      <div className="feature-box">

        <div
          className="shrink-0 flex items-center justify-center rounded-full text-white font-bold group-hover:scale-110 transition-transform duration-300"
          style={{
            width: "28px",
            height: "28px",
            background: "#649933",
            boxShadow: "0 5px 12px rgba(100,153,51,.30)",
            fontSize: "12px",
          }}
        >
          {index + 1}
        </div>

        <h3 className="text-sm sm:text-base text-[#111] leading-snug">
          {step}
        </h3>

      </div>
    </div>
  ))}
</div>
        </div>

        {/* Gallery */}
        <div className="section-gap">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-0 mb-6 sm:mb-10">
            <div>
              <p className="uppercase tracking-[3px] sm:tracking-[4px] text-[#649933] text-xs sm:text-sm font-semibold mb-2">
                Gallery
              </p>
     <h2
  className="section-title"
  style={{ marginBottom: "28px" }}
>
  {craft.title} Gallery
</h2>
            </div>

            
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {craft.gallery.map((img, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[4/5] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
              >
                <Image
                  src={img}
                  alt={`${craft.title}-${index}`}
                  fill
                  sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA - Wholesale (thin) */}
        <div className="section-gap">
          <div
            style={{
              borderRadius: "clamp(20px, 3vw, 32px)",
              background: "linear-gradient(135deg, #6FA83A 0%, #5A8A2A 100%)",
              boxShadow: "0 16px 36px rgba(100,153,51,0.22)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                maxWidth: "700px",
                margin: "0 auto",
                textAlign: "center",
                padding: "clamp(28px, 5vw, 52px) clamp(18px, 4vw, 36px)",
              }}
            >
              <p
                style={{
                  textTransform: "uppercase",
                  letterSpacing: "3px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "clamp(11px, 1.3vw, 13px)",
                  fontWeight: 600,
                  marginBottom: "10px",
                }}
              >
                Wholesale Manufacturing
              </p>

              <h2
                style={{
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "clamp(22px, 3.6vw, 34px)",
                  lineHeight: 1.25,
                  marginBottom: "12px",
                }}
              >
                Looking For This Technique
                <br className="hidden sm:block" />
                {" "}In Bulk Quantity?
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  lineHeight: 1.6,
                  maxWidth: "500px",
                  margin: "0 auto",
                }}
              >
                Contact our team for custom manufacturing, private labeling,
                OEM production, and worldwide export services.
              </p>

              <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(18px, 3vw, 28px)" }}>
                <Btn href="/contact" variant="solid">
                  Send Wholesale Enquiry →
                </Btn>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Techniques */}
        <div className="section-gap">
          <div className="flex items-center justify-between mb-6 sm:mb-10 gap-4">
   <h2
  className="section-title"
  style={{ marginBottom: "28px" }}
>
  Explore More Techniques
</h2>

            <Link
              href="/techniques"
              className="inline-flex items-center gap-1 text-[#649933] font-semibold text-sm sm:text-base whitespace-nowrap hover:gap-2 transition-all duration-300"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
            {craftDetails
              .filter((item) => item.slug !== craft.slug)
              .slice(0, 4)
              .map((item) => (
                <Link key={item.slug} href={`/techniques/${item.slug}`} className="group block">
                 <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
  <Image
    src={item.heroImage}
    alt={item.title}
    fill
    sizes="(max-width:1023px) 50vw,25vw"
    className="object-cover transition duration-700 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
</div>

{/* Image aur text ke beech gap */}
<div className="pt-5 sm:pt-6">

  <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-[#111] group-hover:text-[#649933] transition-colors duration-300">
    {item.title}
  </h3>

  <p className="hidden sm:block mt-3 text-[#666] text-sm lg:text-base leading-7 line-clamp-2">
    {item.shortDescription}
  </p>

</div>
                </Link>
              ))}
          </div>
        </div>

        {/* CTA - Interested In (thin) */}
        <div className="section-gap">
          <div
            style={{
              borderRadius: "clamp(20px, 3vw, 30px)",
              background: "linear-gradient(135deg, #6FA83A 0%, #5A8A2A 100%)",
              boxShadow: "0 16px 36px rgba(100,153,51,0.22)",
              padding: "clamp(28px, 5vw, 52px) clamp(18px, 4vw, 36px)",
              textAlign: "center",
            }}
          >
            <p
              style={{
                textTransform: "uppercase",
                letterSpacing: "3px",
                color: "rgba(255,255,255,0.7)",
                fontSize: "clamp(11px, 1.3vw, 13px)",
                fontWeight: 600,
              }}
            >
              Manufacturing Excellence
            </p>

            <h2
              style={{
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "clamp(22px, 4vw, 38px)",
                lineHeight: 1.25,
                marginTop: "10px",
              }}
            >
              Interested In
              <br />
              {craft.title}?
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,0.85)",
                fontSize: "clamp(13px, 1.5vw, 15px)",
                lineHeight: 1.6,
                maxWidth: "560px",
                margin: "12px auto 0",
              }}
            >
              Our experienced manufacturing team can produce this craft
              technique in bulk quantities for your brand, boutique,
              wholesale business or export requirements.
            </p>

            <div
              style={{
                marginTop: "clamp(18px, 3vw, 28px)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "14px",
              }}
            >
              <Btn href="/contact" variant="solid">
                Send Enquiry →
              </Btn>
              <Btn href="/techniques" variant="outline">
                View All Techniques
              </Btn>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}