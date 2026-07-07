"use client";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useState, useEffect } from "react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const craftData = [
  {
    id: 1,
    slug: "shiffily-work",
    image: "/crafts/12.png",
    title: "Shiffily Work",
    description:
      "Elegant Schiffli embroidery with delicate cutwork, adding timeless charm and refined craftsmanship to every garment.",
  },
  {
    id: 2,
    slug: "stone-wash",
    image: "/crafts/13.png",
    title: "Stone Wash",
    description:
      "A special washing process that gives fabrics a soft feel, faded finish, and a naturally stylish vintage look.",
  },
  {
    id: 3,
    slug: "procion-technique-print",
    image: "/crafts/14.png",
    title: "Procion Technique Print",
    description:
      "High-quality Procion dye printing delivers vibrant colors, sharp patterns, and excellent color fastness for premium fabrics.",
  },
  {
    id: 4,
    slug: "patch-work",
    image: "/crafts/16.png",
    title: "Patch Work",
    description:
      "Artfully stitched fabric pieces create unique textures and handcrafted designs, adding depth and character to every garment.",
  },
  {
    id: 5,
    slug: "ombre-technique",
    image: "/crafts/15.png",
    title: "Ombre Technique",
    description:
      "A smooth color-gradient dyeing technique that blends shades seamlessly, creating a soft, elegant, and modern look.",
  },
  {
    id: 6,
    slug: "machine-embroidery",
    image: "/crafts/17.png",
    title: "Machine Embroidery",
    description:
      "Precision machine embroidery creates clean, intricate designs with consistent quality and a refined premium finish.",
  },
  {
    id: 7,
    slug: "hand-work",
    image: "/crafts/18.png",
    title: "Hand Work",
    description:
      "Skilled artisans create intricate handcrafted embellishments, adding timeless elegance and unique character to every garment.",
  },
  {
    id: 8,
    slug: "hand-painting",
    image: "/crafts/19.png",
    title: "Hand Painting",
    description:
      "Hand-painted artwork brings unique artistic details and vibrant craftsmanship, making every garment truly one of a kind.",
  },
  {
    id: 9,
    slug: "hand-embroidery",
    image: "/crafts/20.png",
    title: "Hand Embroidery",
    description:
      "Delicate hand embroidery showcases skilled craftsmanship, adding elegant details and a timeless artisanal touch to every garment.",
  },
  {
    id: 10,
    slug: "discharge-print",
    image: "/crafts/22.png",
    title: "Discharge Print",
    description:
      "A unique printing technique that removes fabric dye to create soft, vibrant designs with a smooth, natural finish.",
  },
  {
    id: 11,
    slug: "cord-embroidery",
    image: "/crafts/21.png",
    title: "Cord Embroidery",
    description:
      "Raised cord embroidery adds rich texture, elegant detailing, and a luxurious handcrafted finish to every garment.",
  },
];

export default function CraftTechniques() {
 const [isMobile, setIsMobile] = useState(false);
useEffect(() => {
  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 640);
  };

  checkMobile(); // Initial check

  window.addEventListener("resize", checkMobile);

  return () => window.removeEventListener("resize", checkMobile);
}, []);
  return (
    <>
    

      <section className="ct-section">
        {/* ── HEADER ── */}
        <div className="ct-header">
          <h1 className="ct-h1">Heritage Woven Into Every Thread</h1>
          <h2 className="ct-h2">Timeless Craftsmanship, Honored for Centuries</h2>
          <p className="ct-body">
            <strong>At Shree Dayal Fashions LLP , Every Garment That Leaves Our Jaipur</strong>{" "}
            Facility Carries With It Centuries Of Indian Textile Wisdom.
            <br />
            Our Manufacturing Process Is Built On A Foundation Of Time-honoured Craft Techniques, Elevated By Modern Precision And Quality Standards
            <br />
            To Meet The Demands Of Global Export Buyers.
          </p>
          <p className="ct-label">Our Craft Techniques</p>
        </div>

        {/* ── GRID ── */}
        <div className="ct-grid">
         {craftData.slice(0, 6).map((craft) => (
            <div key={craft.id} className="ct-card">
              <div className="ct-img-wrap">
                <Image
                  src={craft.image}
                  alt={craft.title}
                  fill
                  className="ct-img"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="ct-card-body">
                <h3 className="ct-card-title">{craft.title}</h3>
                <p className="ct-card-desc">{craft.description}</p>
                <div className="ct-card-actions">
       <Link
href={`/techniques/${craft.slug}`}
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    width: isMobile ? "100%" : "auto",

    height: isMobile ? 32 : 40,
    padding: isMobile ? "0 8px" : "0 20px",

    background: "#0E0E0E",
    color: "#FFFFFF",

    borderRadius: "999px",
    textDecoration: "none",

    fontSize: isMobile ? 9 : 11,
    fontWeight: 500,
    lineHeight: 1,

    whiteSpace: "nowrap",
    transition: "all .3s ease",
  }}
>
  {isMobile ? "See Full Details →" : "See Full Details →"}
</Link>
               </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── FOOTER CTA ── */}
        <div className="ct-footer">
    <Link
  href="/techniques"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    width: isMobile ? "210px" : "auto",
    height: isMobile ? "44px" : "64px",

    padding: isMobile ? "0 16px" : "0 34px",

    background: "#649933",
    color: "#FFFFFF",

    borderRadius: "999px",
    textDecoration: "none",

    fontSize: isMobile ? "11px" : "13px",
    fontWeight: "500",

    whiteSpace: "nowrap",
    transition: "all .3s ease",
  }}
>
  See Full Our Craft Techniques →
</Link>
        </div>

        <style jsx>{`
          .ct-section {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #fffefb;
            padding: 30px 20px 80px;
            width: 100%;
            box-sizing: border-box;
          }

          /* ── Header ── */
          .ct-header {
            text-align: center;
            margin-bottom: 48px;
          }

          .ct-h1 {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 32px;
            font-weight: 600;
            color: #0e0e0e;
            letter-spacing: -0.5px;
            margin: 0 0 14px;
            line-height: 2.15;
          }

          .ct-h2 {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 15px;
            font-weight: 600;
            color: #0e0e0e;
            margin: 0 0 18px;
            line-height: 1.3;
          }

          .ct-body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 13px;
            font-weight: 400;
            color: #0e0e0e;
            line-height: 1.8;
            margin: 0 auto 16px;
            text-align: center;
          }

          .ct-body strong {
            font-weight: 700;
          }

          .ct-label {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 13px;
            font-weight: 600;
            color: #0e0e0e;
            margin: 0;
            text-align: center;
          }

          /* ── Grid ── */
          .ct-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px 28px;
            margin-bottom: 52px;
            max-width: 1320px;
            margin-left: auto;
            margin-right: auto;
          }

          /* ── Card ── */
          .ct-card {
            display: flex;
            flex-direction: column;
            background: transparent;
          }

          .ct-img-wrap {
            position: relative;
            width: 100%;
            aspect-ratio: 4 / 2.5;
            overflow: hidden;
            border-radius: 16px;
            background: #e8e8e8;
          }

          .ct-img {
            object-fit: cover;
          }

          .ct-card-body {
            padding: 16px 0 0;
            flex: 1;
            display: flex;
            flex-direction: column;
          }

          .ct-card-title {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 18px;
            font-weight: 600;
            color: #0e0e0e;
            margin: 0 0 8px;
            letter-spacing: -0.2px;
          }

          .ct-card-desc {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 12px;
            font-weight: 400;
            color: #444;
            line-height: 1.65;
            margin: 0 0 18px;
            flex: 1;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          /* ── Card Actions ── */
          .ct-card-actions {
            display: flex;
            align-items: center;
            gap: 16px;
            flex-wrap: nowrap;
          }

         

         

          /* ── Footer CTA ── */
          .ct-footer {
            display: flex;
            justify-content: center;
            margin-top: 16px;
          }

         
          /* ── Responsive ── */
          @media (max-width: 1024px) {
            .ct-h1 {
              font-size: 30px;
            }
            .ct-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 32px 24px;
            }
          }

        /* ── Mobile ── */
@media (max-width: 640px) {
  .ct-section {
    padding: 28px 14px 50px;
  }

  /* Header */
  .ct-header {
    margin-bottom: 32px;
  }

  .ct-h1 {
    font-size: 24px;
    line-height: 1.35;
    margin-bottom: 10px;
    letter-spacing: -0.3px;
  }

  .ct-h2 {
    font-size: 15px;
    line-height: 1.4;
    margin-bottom: 12px;
  }

  .ct-body {
    font-size: 12px;
    line-height: 1.6;
    margin-bottom: 14px;
  }

  .ct-label {
    font-size: 12px;
  }

  /* Grid */
  .ct-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px 14px;
    margin-bottom: 40px;
  }

  /* Card */
  .ct-card {
    display: flex;
    flex-direction: column;
  }

  .ct-img-wrap {
    aspect-ratio: 4 / 5;
    border-radius: 12px;
  }

  .ct-card-body {
    padding: 10px 2px 0;
  }

  .ct-card-title {
    font-size: 15px;
    font-weight: 600;
    line-height: 1.35;
    margin-bottom: 6px;
  }

  .ct-card-desc {
    font-size: 11px;
    line-height: 1.45;
    color: #555;
    margin-bottom: 10px;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .ct-card-actions {
    gap: 8px;
  }

  /* Button */
  .ct-card-actions a {
    height: 34px !important;
    padding: 0 12px !important;
    font-size: 10px !important;
    width: 100%;
    justify-content: center;
  }

 /* Footer Button */
.ct-footer {
  margin-top: 14px;
  display: flex;
  justify-content: center;
}

.ct-footer a {
  width: fit-content;
  min-width: 210px;
  height: 44px !important;
  padding: 0 18px !important;
  font-size: 11px !important;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(100, 153, 51, 0.18);
}
}
        `}</style>
      </section>
    </>
  );
}