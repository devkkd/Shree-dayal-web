"use client";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const craftData = [
  {
    id: 1,
    image: "/home/8.png",
    title: "Digital Print",
    description:
      "Our digital printing unit delivers photographic-quality, full-colour prints directly onto fabric with extraordinary detail and precision...",
    productsLink: "/products?craft=digital-print",
    detailsLink: "/craft/digital-print",
  },
  {
    id: 2,
    image: "/home/9.png",
    title: "Print",
    description:
      "Our screen printing process uses fine mesh screens one per colour to push reactive dyes or pigment inks precisely onto fabric...",
    productsLink: "/products?craft=print",
    detailsLink: "/craft/print",
  },
  {
    id: 3,
    image: "/home/10.png",
    title: "Solid",
    description:
      "Plain-dyed solid garments form a core part of our export range, offering the clean, versatile foundation that buyers across every market...",
    productsLink: "/products?craft=solid",
    detailsLink: "/craft/solid",
  },
  {
    id: 4,
    image: "/home/11.png",
    title: "Embroidery",
    description:
      "Embroidery is one of the most expressive elements of Indian garment craft, and we offer the full spectrum from delicate hand embroidery...",
    productsLink: "/products?craft=embroidery",
    detailsLink: "/craft/embroidery",
  },
  {
    id: 5,
    image: "/home/12.png",
    title: "Machine Embroidery",
    description:
      "Computerized machine embroidery represents the perfect marriage of traditional design sensibility and modern precision.",
    productsLink: "/products?craft=machine-embroidery",
    detailsLink: "/craft/machine-embroidery",
  },
  {
    id: 6,
    image: "/home/13.png",
    title: "Tie & Dye",
    description:
      "Tie & Dye is one of Rajasthan's most iconic textile traditions, producing the distinctive multi-colour burst and gradient patterns beloved...",
    productsLink: "/products?craft=tie-dye",
    detailsLink: "/craft/tie-dye",
  },
];

export default function CraftTechniques() {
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
          {craftData.map((craft) => (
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
  href={craft.productsLink}
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    height: "40px",
    padding: "0 20px",

    background: "#0E0E0E",
    color: "#FFFFFF",

    borderRadius: "999px",
    textDecoration: "none",

    fontSize: "11px",
    fontWeight: "500",
    lineHeight: "1",
    whiteSpace: "nowrap",

    transition: "all 0.3s ease",
  }}
>
  See All Products →
</Link>
<Link
  href={craft.detailsLink}
  style={{
    color: "#0E0E0E",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "400",
  }}
>
  See Full Details →
</Link>                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── FOOTER CTA ── */}
        <div className="ct-footer">
          <Link
  href="/craft"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "64px",
    padding: "0 34px",
    background: "#649933",
    color: "#FFFFFF",
    borderRadius: "999px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "500",
    whiteSpace: "nowrap",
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

          @media (max-width: 640px) {
            .ct-section {
              padding: 40px 16px 64px;
            }
            .ct-h1 {
              font-size: 24px;
            }
            .ct-h2 {
              font-size: 15px;
            }
            .ct-body {
              font-size: 13px;
            }
            .ct-grid {
              grid-template-columns: 1fr;
              gap: 36px;
            }
            .ct-img-wrap {
              aspect-ratio: 16 / 9;
            }
           
            .ct-card-actions {
              gap: 12px;
            }
          }
        `}</style>
      </section>
    </>
  );
}