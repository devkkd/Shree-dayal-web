import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const craftDetails = [

  {
    slug: "shiffily-work",

    title: "Schiffli Work , Machine Embroidery & Cord Embroidery",

   heroImage: "/techniques/14.png",

    gallery: [
      "/schiffli/1.png",
   "/schiffli/2.png",
   "/schiffli/3.png",
   "/schiffli/4.png",
   "/schiffli/5.png",
   "/schiffli/6.png",
   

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

 heroImage: "/techniques/8.png",

  gallery: [
    "/stonewash/1.png",
    "/stonewash/2.png",
    "/stonewash/3.png",
    "/stonewash/4.png",
    "/stonewash/5.png",
  ],

  shortDescription:
    "A premium garment washing technique that delivers exceptional softness, a naturally faded appearance, and a timeless vintage finish.",

  description:
    "Stone Wash is a specialized garment finishing process that enhances fabrics with a naturally worn-in appearance while maintaining their strength and durability. Using controlled washing techniques, garments achieve a soft hand feel, subtle colour variations, and a relaxed vintage look that is highly valued in modern fashion. At Shree Dayal Fashions LLP, our advanced stone washing process ensures consistent quality, superior comfort, and export-grade finishing suitable for premium international apparel collections.",

  features: [
    "Soft & Comfortable Finish",
    "Vintage Washed Appearance",
    "Premium Garment Finish",
    "Excellent Colour Consistency",
    "Export Quality Production",
    "Long-Lasting Durability",
  ],

  applications: [
    "Dresses",
    "Shirts",
    "Tops",
    "Kaftans",
    "Co-ord Sets",
    "Casual Fashion Wear",
  ],

  process: [
    "Garment Preparation",
    "Stone Washing Process",
    "Softening Treatment",
    "Quality Inspection",
    "Finishing & Ironing",
    "Packing & Dispatch",
  ],
},

{
  slug: "tie-and-die",

  title: "Tie and Die",

  heroImage: "/techniques/10.png",

  gallery: [
    "/tieanddye/1.png",
    "/tieanddye/2.png",
    "/tieanddye/3.png",
    "/tieanddye/4.png",
  ],

  shortDescription:
    "A timeless handcrafted dyeing technique that creates vibrant patterns, artistic colour variations, and uniquely designed fashion garments.",

  description:
    "Tie and Dye is a traditional resist-dyeing technique that produces beautiful handcrafted patterns through a unique process of tying, folding, and dyeing fabric. Every garment develops its own distinctive colour variations, making each piece truly one of a kind. At Shree Dayal Fashions LLP, we combine traditional craftsmanship with premium dyeing processes to create vibrant, long-lasting designs that meet international quality standards. Our Tie and Dye collections are widely appreciated for their artistic appeal, rich colours, and premium finishing across contemporary and resort fashion collections.",

  features: [
    "Unique Handcrafted Patterns",
    "Vibrant & Long-Lasting Colours",
    "Premium Dyeing Process",
    "Excellent Colour Fastness",
    "Soft & Comfortable Finish",
    "Export Quality Production",
  ],

  applications: [
    "Dresses",
    "Kaftans",
    "Tops",
    "Shirts",
    "Co-ord Sets",
    "Resort Wear",
  ],

  process: [
    "Fabric Preparation",
    "Folding & Tying",
    "Hand Dyeing",
    "Colour Fixation",
    "Quality Inspection",
    "Packing & Dispatch",
  ],
},

{
  slug: "patch-work",

  title: "Patch Work",

  heroImage: "/techniques/11.png",

  gallery: [
    "/patch/1.png",
    "/patch/2.png",
    "/patch/3.png",
    "/patch/4.png",
  ],

  shortDescription:
    "Creative patchwork craftsmanship combining fabrics, textures, and patterns to create distinctive premium fashion garments.",

  description:
    "Patch Work is a timeless craftsmanship technique that combines different fabrics, colours, textures, and patterns into a single garment to create unique fashion pieces. At Shree Dayal Fashions LLP, our skilled artisans carefully cut, arrange, and stitch every fabric panel with precision to achieve flawless alignment and premium finishing. This technique adds depth, creativity, and individuality to dresses, jackets, tops, kaftans, and contemporary fashion collections while maintaining the durability and quality required for international markets.",

  features: [
    "Creative Fabric Combinations",
    "Handcrafted Premium Finish",
    "Unique Designer Patterns",
    "Precision Panel Stitching",
    "Export Quality Production",
    "Contemporary Fashion Appeal",
  ],

  applications: [
    "Dresses",
    "Jackets",
    "Tops",
    "Kaftans",
    "Shirts",
    "Co-ord Sets",
  ],

  process: [
    "Fabric Selection",
    "Pattern Cutting",
    "Panel Arrangement",
    "Precision Stitching",
    "Quality Inspection",
    "Packing & Dispatch",
  ],
},

{
  slug: "embellishment-beading-work",

  title: "Embellishment / Beading Work",

  heroImage: "/techniques/new-1.png",

  gallery: [
    "/embellishmentbeadwork/1.png",
    "/embellishmentbeadwork/2.png",
    "/embellishmentbeadwork/3.png",
    "/embellishmentbeadwork/4.png",
    "/embellishmentbeadwork/5.png",
    "/embellishmentbeadwork/6.png",
    "/embellishmentbeadwork/7.png",
  ],

  shortDescription:
    "Premium embellishment and beading techniques that enhance garments with luxurious surface detailing, handcrafted elegance, and sophisticated finishes.",

  description:
    "Embellishment and Beading Work is a premium surface ornamentation technique that transforms garments into statement fashion pieces through the careful application of beads, sequins, pearls, crystals, stones, and decorative trims. At Shree Dayal Fashions LLP, our skilled artisans combine traditional craftsmanship with modern production techniques to create elegant embellishments that offer exceptional durability, flawless finishing, and luxurious appeal. Every garment is meticulously inspected to ensure secure attachment, precise detailing, and export-quality standards demanded by leading international fashion brands.",

  features: [
    "Premium Bead & Sequin Work",
    "Luxury Surface Embellishments",
    "Handcrafted Designer Detailing",
    "Secure & Durable Stitching",
    "Custom Design Development",
    "Export Quality Manufacturing",
  ],

  applications: [
    "Evening Dresses",
    "Luxury Kaftans",
    "Designer Tops",
    "Occasion Wear",
    "Co-ord Sets",
    "Premium Fashion Collections",
  ],

  process: [
    "Artwork Development",
    "Material Selection",
    "Bead & Embellishment Placement",
    "Hand & Machine Attachment",
    "Quality Inspection",
    "Finishing & Packing",
  ],
},
{
  slug: "machine-embroidery",

  title: "Machine Embroidery",

  heroImage: "/crafts/17.png",

  gallery: [
    "/technique/24.png",
    "/technique/25.png",
    "/technique/26.png",
    "/technique/27.png",
    "/technique/28.png",
    "/technique/29.png",
    "/technique/30.png",
    "/technique/31.png",
    "/technique/32.png",
    "/technique/33.png",
    "/technique/34.png",
    "/technique/35.png",
    "/technique/36.png",
    "/technique/37.png",
    "/technique/38.png",
    "/technique/39.png",
    "/technique/40.png",
    "/technique/41.png",
    "/technique/42.png",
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
  slug: "hand-painting",

  title: "Hand Painting",

  heroImage: "/techniques/16.png",

  gallery: [
    "/handpainted/1.png",
    "/handpainted/2.png",
    "/handpainted/3.png",
    "/handpainted/4.png",
    "/handpainted/5.png",
    "/handpainted/6.png",
    "/handpainted/7.png",
    "/handpainted/8.png",
  ],

  shortDescription:
    "Exclusive hand-painted garments crafted by skilled artists, featuring vibrant colours, artistic designs, and premium handcrafted detailing.",

  description:
    "Hand Painting is a unique artisanal technique where every garment is individually painted by experienced artists using premium textile colours. Each piece is carefully designed with floral motifs, abstract artwork, traditional patterns, or contemporary illustrations, making every garment one of a kind. At Shree Dayal Fashions LLP, we combine artistic creativity with high-quality fabrics to produce exclusive hand-painted garments that offer exceptional colour vibrancy, durability, and luxurious appeal for international fashion brands and designer collections.",

  features: [
    "100% Handcrafted Artwork",
    "Premium Textile Colours",
    "Unique Artistic Designs",
    "Excellent Colour Durability",
    "Luxury Designer Finish",
    "Export Quality Manufacturing",
  ],

  applications: [
    "Designer Dresses",
    "Kaftans",
    "Premium Tops",
    "Shirts",
    "Resort Wear",
    "Co-ord Sets",
  ],

  process: [
    "Artwork Development",
    "Fabric Preparation",
    "Hand Painting",
    "Colour Fixation",
    "Quality Inspection",
    "Packing & Dispatch",
  ],
},

{
  slug: "hand-embroidery",

  title: "Hand Embroidery",

 heroImage: "/techniques/7.png",

  gallery: [
    "/handembroideries/1.png",
    "/handembroideries/2.png",
    "/handembroideries/3.png",
    "/handembroideries/4.png",
    "/handembroideries/5.png",
  ],

  shortDescription:
    "Exquisite handcrafted embroidery created by skilled artisans, adding timeless elegance and luxurious detailing to premium garments.",

  description:
    "Hand Embroidery is one of the finest expressions of traditional craftsmanship, where every stitch is carefully created by skilled artisans to produce intricate patterns, floral motifs, and decorative embellishments. At Shree Dayal Fashions LLP, we combine generations of embroidery expertise with premium fabrics to create garments that reflect elegance, exclusivity, and superior craftsmanship. Each embroidered piece undergoes meticulous quality inspection to ensure flawless finishing and export-quality standards for international fashion brands.",

  features: [
    "Skilled Artisan Craftsmanship",
    "Intricate Hand-Stitched Detailing",
    "Premium Luxury Finish",
    "Custom Embroidery Designs",
    "Export Quality Production",
    "Exceptional Durability",
  ],

  applications: [
    "Luxury Dresses",
    "Designer Tops",
    "Kaftans",
    "Tunics",
    "Shirts",
    "Premium Occasion Wear",
  ],

  process: [
    "Artwork Development",
    "Design Marking",
    "Hand Embroidery",
    "Thread Finishing",
    "Quality Inspection",
    "Packing & Dispatch",
  ],
},

{
  slug: "printing-techniques",

  title: "Printing Techniques",

  heroImage: "/techniques/9.png",

  gallery: [
     "/technique/4.png",
    "/technique/5.png",
     "/technique/6.png",
     "/technique/7.png",
  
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
  slug: "placement-prints",

  title: "Placement Prints",

  heroImage: "/techniques/14.png",

  gallery: [
    "/placement/1.png",
    "/placement/2.png",
    "/placement/3.png",
    "/placement/5.png",
  ],

  shortDescription:
    "Strategically positioned prints that enhance garment aesthetics with bold, premium, and fashion-forward designs.",

  description:
    "Placement Printing is a specialized printing technique where artwork is precisely positioned on specific areas of a garment instead of being repeated across the entire fabric. This technique creates eye-catching designs that complement the garment's silhouette while maintaining excellent print clarity, vibrant colours, and premium finishing. At Shree Dayal Fashions LLP, we develop customized placement prints for dresses, tops, kaftans, shirts, and contemporary fashion collections that meet international quality standards.",

  features: [
    "High-Definition Print Quality",
    "Accurate Artwork Placement",
    "Vibrant & Long-Lasting Colours",
    "Premium Fabric Finish",
    "Custom Design Development",
    "Export Quality Production",
  ],

  applications: [
    "Dresses",
    "Tops",
    "Shirts",
    "Kaftans",
    "Co-ord Sets",
    "Designer Collections",
  ],

  process: [
    "Artwork Development",
    "Placement Design",
    "Screen / Digital Printing",
    "Colour Fixation",
    "Quality Inspection",
    "Packing & Dispatch",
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
  src={
    {
      "placement-prints": "/techniques/14.png",
      "shiffily-work": "/crafts/12.png",
      "stone-wash": "/techniques/8.png",
      "tie-and-die": "/techniques/10.png",
      "patch-work": "/techniques/11.png",
      "embellishment-beading-work": "/techniques/12.png",
      "hand-painting": "/techniques/16.png",
      "hand-embroidery": "/techniques/7.png",
      "printing-techniques": "/techniques/9.png",
    }[item.slug]
  }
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