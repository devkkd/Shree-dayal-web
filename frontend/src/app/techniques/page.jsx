"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const techniques = [
   {
    id: 1,
    slug: "placement-prints",
    image: "/techniques/14.png",
    title: "Placement Prints",
    paragraphs: [
      [
        "Placement Prints are strategically positioned designs printed on specific areas of a garment to create bold and visually striking fashion statements.",
        "Unlike all-over prints, each artwork is carefully aligned to complement the garment's silhouette and enhance its overall appearance.",
        "This technique allows greater creativity and uniqueness in premium apparel collections."
      ],
      [
        "Our placement prints are developed using advanced printing technology that ensures vibrant colours, sharp detailing, and excellent durability.",
        "Ideal for dresses, tops, shirts, kaftans, and designer collections, they meet the high-quality standards expected by international fashion brands."
      ]
    ]
  },
  {
    id: 2,
    slug: "shiffily-work",
    image: "/crafts/12.png",
    title: "Schiffli Work, Machine Embroidery & Cord Embroidery",
    paragraphs: [
      [
        "We specialize in premium embroidery solutions including Schiffli Work, Machine Embroidery, and Cord Embroidery, delivering intricate surface embellishments with exceptional precision and consistency.",
        "Using advanced embroidery technology and skilled craftsmanship, we create floral motifs, geometric patterns, lace effects, decorative borders, and dimensional embroidery for premium garments.",
        "Each technique enhances the fabric with rich texture, elegant detailing, and superior visual appeal suitable for international fashion collections."
      ],
      [
        "Our embroidery is developed on cotton, rayon, viscose, linen, blends, and fashion fabrics for dresses, kurtis, tops, kaftans, and occasion wear.",
        "Every garment undergoes strict quality inspection to ensure flawless stitching, clean finishing, durability, and export-quality standards."
      ]
    ]
  },

  {
    id: 3,
    slug: "stone-wash",
    image: "/techniques/8.png",
    title: "Stone Wash",
    paragraphs: [
      [
        "Stone Wash is a specialized garment finishing process that creates a naturally faded appearance while giving fabrics exceptional softness and comfort.",
        "The treatment enhances texture, improves hand feel, and produces a timeless vintage look without affecting fabric strength.",
        "This process is widely preferred for premium casualwear and contemporary fashion collections."
      ],
      [
        "Using controlled washing techniques, we achieve consistent colour variation and premium finishing across every garment.",
        "Our stone-washed garments are ideal for dresses, shirts, jackets, trousers, and resort wear designed for global fashion brands."
      ]
    ]
  },

  {
    id: 4,
    slug: "tie-and-die",
    image: "/techniques/10.png",
    title: "Tie and Die",
    paragraphs: [
      [
        "Tie and Dye is a traditional resist-dyeing technique that creates vibrant, handcrafted patterns with unique colour variations.",
        "Every garment is individually tied and dyed, making each design naturally distinctive and visually appealing.",
        "The technique beautifully combines artistic craftsmanship with contemporary fashion trends."
      ],
      [
        "Our Tie and Dye collections include ombre effects, spiral patterns, stripes, abstract designs, and custom developments for export buyers.",
        "Using premium dyes and controlled processing, we ensure excellent colour fastness, softness, and long-lasting quality."
      ]
    ]
  },

  {
    id: 5,
    slug: "patch-work",
    image: "/technique/new-2.jpeg",
    title: "Patch Work",
    paragraphs: [
      [
        "Patch Work combines carefully selected fabric panels to create garments with unique textures, colours, and artistic patterns.",
        "Every patch is precisely stitched to ensure durability while achieving an elegant handcrafted appearance.",
        "The technique adds creativity, individuality, and premium craftsmanship to every garment."
      ],
      [
        "Our Patch Work designs are widely used for dresses, jackets, tops, kaftans, and boutique collections.",
        "Combining traditional craftsmanship with modern production, we deliver export-quality garments appreciated by international buyers."
      ]
    ]
  },

  {
    id: 6,
    slug: "embellishment-beading-work",
    image: "/technique/new-1.jpeg",
    title: "Embellishment / Beading Work",
    paragraphs: [
      [
        "Our Embellishment and Beading Work adds luxurious detailing through beads, sequins, pearls, crystals, stones, and decorative trims.",
        "Each embellishment is carefully applied to enhance texture, brilliance, and elegance while maintaining durability and comfort.",
        "The intricate craftsmanship creates premium garments suitable for designer and occasion wear."
      ],
      [
        "These embellishments are extensively used for dresses, evening wear, kaftans, tops, and festive collections.",
        "Every piece undergoes strict quality checks to ensure secure attachment, flawless finishing, and export-quality standards."
      ]
    ]
  },

  {
    id: 7,
    slug: "hand-painting",
    image: "/techniques/16.png",
    title: "Hand Painting",
    paragraphs: [
      [
        "Hand Painting transforms garments into wearable works of art through individually painted floral, abstract, ethnic, and contemporary designs.",
        "Every piece is carefully painted by skilled artisans, making each garment unique and exclusive.",
        "The artistic process adds creativity, elegance, and individuality to premium fashion collections."
      ],
      [
        "Using high-quality textile colours, we ensure vibrant shades, excellent durability, and superior wash performance.",
        "Our hand-painted garments are ideal for boutique fashion, resort wear, designer labels, and luxury export collections."
      ]
    ]
  },

  {
    id: 8,
    slug: "hand-embroidery",
    image: "/techniques/7.png",
    title: "Hand Embroidery",
    paragraphs: [
      [
        "Hand Embroidery showcases the skill of experienced artisans through intricate needlework, decorative stitches, and detailed surface embellishments.",
        "Each garment is individually embroidered to create elegant floral, traditional, and contemporary motifs.",
        "The handcrafted finish adds luxury, exclusivity, and timeless appeal."
      ],
      [
        "Our hand embroidery is widely used for dresses, kurtis, tops, kaftans, and occasion wear.",
        "Every garment is inspected to ensure premium craftsmanship, durability, and export-quality finishing."
      ]
    ]
  },

  {
    id: 9,
    slug: "printing-techniques",
    image: "/techniques/9.png",
    title: "Printing Techniques",
    paragraphs: [
      [
        "We offer a wide range of premium fabric printing techniques including Pigment Printing, Reactive Printing, Digital Printing, Screen Printing, Foil Printing, Glitter Printing, and specialty fashion prints.",
        "Our advanced printing capabilities deliver vibrant colours, sharp detailing, excellent wash fastness, and superior fabric performance.",
        "Every design is developed with precision to meet the latest international fashion trends."
      ],
      [
        "Our printing solutions are suitable for cotton, rayon, viscose, linen, polyester blends, and various fashion fabrics.",
        "We also develop customized prints for global brands, ensuring consistent quality and export-grade finishing."
      ]
    ]
  },

 
];

const faqs = [
  {
    question: "Q1. What type of printing techniques do you offer?",
    answer: "We offer Handblock Printing, Screen Printing, Digital Printing, Tie & Dye, Solid Dyeing, Embroidery and various customized surface ornamentation techniques."
  },
  {
    question: "Q2. Can you develop custom prints for our brand?",
    answer: "Yes. We regularly develop exclusive artworks, digital prints, embroidery designs and customized collections according to buyer requirements."
  },
  {
    question: "Q3. What fabrics are suitable for these techniques?",
    answer: "Cotton, Rayon, Linen, Modal, Viscose, Satin, Crepe and numerous fashion fabrics can be developed depending upon the technique."
  },
  {
    question: "Q4. Do you support bulk production?",
    answer: "Yes. Our manufacturing facility is designed to handle both medium and large export production quantities with consistent quality."
  },
  {
    question: "Q5. Can international buyers request samples?",
    answer: "Absolutely. Sample development is one of our core strengths before commencing bulk production."
  }
];

export default function CraftTechniques() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`craft-page ${plusJakarta.className}`}>
      <div className="container">
        {/* ================= HERO ================= */}
        <div className="hero">
          <div className="hero-left">
            <span className="eyebrow">Our Craft Techniques</span>
            <h1>Heritage Woven Into<br />Every Thread</h1>
          </div>

          <div className="hero-right">
            <p>
              <strong>Timeless Craftsmanship, Honored for Centuries</strong>
            </p>
            <p>
              <strong>At Shree Dayal Fashions LLP,</strong> every garment that
              leaves our Jaipur facility carries with it over thirty years of
              manufacturing experience and centuries of Indian textile wisdom.
            </p>
            <p>
              Our production process is built on a foundation of time honoured
              craft techniques elevated by modern machinery, stringent quality
              control, and a dedicated workforce that takes pride in every stitch.
            </p>
            <p>
              From the first sketch on our CAD pattern system to the final
              needle-detector clearance before dispatch, each piece reflects the
              skill and commitment of our <strong>50,000 sq ft</strong>
              manufacturing operation.
            </p>
          </div>
        </div>

        <div className="divider"></div>

        {/* ================= TECHNIQUES ================= */}
        <div className="technique-list">
          {techniques.map((item) => (
            <div className="technique-card" key={item.id}>
              {/* IMAGE */}
              <div className="technique-image" style={{ position: "relative" }}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 40vw, 480px"
                  className="image"
                />              </div>

              {/* CONTENT */}
              <div className="technique-content">
                <h2>{item.title}</h2>

                {/* Mobile: plain text, 2-line clamp */}
                <p className="technique-desc-mobile">
                  {item.paragraphs[0].join(" ")}
                </p>

                {/* Desktop: full paragraphs with spans/br */}
                <div className="technique-desc-desktop">
                  {item.paragraphs.map((paragraph, index) => (
                    <p key={index}>
                      {paragraph.map((line, i) => (
                        <span key={i}>
                          {line}
                          {i !== paragraph.length - 1 && line !== "" && <br />}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>

               <Link
  href={`/techniques/${item.slug}`}
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "fit-content",
    minWidth: "185px",
    height: "44px",
    padding: "0 28px",
    marginTop: "12px",
    backgroundColor: "#649933",
    color: "#FFFFFF",
    border: "1px solid #649933",
    borderRadius: "999px",
    textDecoration: "none",
    fontFamily: "inherit",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "1",
    letterSpacing: "0.3px",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
    userSelect: "none",
  }}
>
  SEE FULL DETAILS →
</Link>
              </div>
            </div>
          ))}
        </div>

        {/* ================= FAQ ================= */}
        <div className="faq-wrapper">
            
          <div className="faq-left">
            
            <h2>Frequently Asked<br />Questions</h2>


          </div>

          <div className="faq-right">
            <h2
  style={{
    margin: "0 0 10px",
    padding: 0,
    color: "#111111",
    fontSize: "22px",
    fontWeight: 500,
    lineHeight: "1.2",
    fontFamily: "inherit",
    letterSpacing: "-0.5px",
    textAlign: "left",
  }}
>
  General
</h2>
            {faqs.map((item, index) => (
              <div className="faq-item" key={index}>
                <button
                  className="faq-question"
                  onClick={() => setOpen(open === index ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <span className="icon">{open === index ? "−" : "+"}</span>
                </button>

                <div className={`faq-answer ${open === index ? "show" : ""}`}>
                  <p>{item.answer}</p>
                </div>
                
              </div>
              
            ))}
            <Link
  href="/ourProduct"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "fit-content",
    minWidth: "185px",
    height: "44px",
    padding: "0 28px",
    marginTop: "40px",
    backgroundColor: "#649933",
    color: "#FFFFFF",
    border: "1px solid #649933",
    borderRadius: "999px",
    textDecoration: "none",
    fontFamily: "inherit",
    fontSize: "12px",
    fontWeight: 500,
    lineHeight: "1",
    letterSpacing: "0.3px",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
    userSelect: "none",
  }}
>
              SEE ALL FAQ →
            </Link>
          </div>
        </div>

       
      </div>

      <style jsx>{`
        .craft-page {
          background: #FFFEFB;
          padding: 80px 0 80px;
        }

        .container {
          max-width: 1400px;
          margin: auto;
          padding: 0 32px;
        }

        /* ================= HERO ================= */
        .hero {
          display: grid;
          grid-template-columns: 430px 1fr;
          column-gap: 90px;
          align-items: start;
          margin-bottom: 50px;
        }

        .hero-left {
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .eyebrow {
          display: block;
          color: #649933;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 18px;
          letter-spacing: 0.3px;
        }

        .hero-left h1 {
          margin: 0;
          font-size: 35px;
          font-weight: 600;
          line-height: 1.6;
          color: #111;
          letter-spacing: -0.5px;
        }

        .hero-right {
          max-width: 820px;
          margin-top: 48px;
        }

        .hero-right p {
          margin: 0 0 26px;
          font-size: 14px;
          line-height: 1.65;
          color: #333;
          font-weight: 400;
        }

        .hero-right strong {
          font-weight: 700;
          color: #111;
        }

        .divider {
          width: 100%;
          height: 1px;
          background: #DDDDDD;
          margin-bottom: 70px;
        }

        /* ================= TECHNIQUES ================= */
        .technique-list {
          display: flex;
          flex-direction: column;
          gap: 55px;
          margin-bottom: 70px;
        }

        .technique-card{
  display:grid;
  grid-template-columns:480px minmax(0,1fr);
  column-gap:40px;
  align-items:start;
  width:100%;
  box-sizing:border-box;
}

        .technique-image {
          position: relative;
          width: 100%;
          max-width: 620px;
          height: 290px;
          overflow: hidden;
          border-radius: 10px;
          background: #f4f4f4;
        }

        .image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .technique-content {
        width:100%;
        max-width: 1120px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .technique-content h2 {
          margin: 0 0 24px;
          font-size: 28px;
          font-weight: 700;
          color: #111;
          line-height: 1.3;
        }

        .technique-content p {
          margin: 0 0 18px;
          font-size: 14px;
          line-height: 1.75;
          color: #444;
        }

        .technique-content p:last-of-type {
          margin-bottom: 24px;
        }

        /* Mobile description — hidden on desktop */
        .technique-desc-mobile {
          display: none;
        }

        /* Desktop description — shown on desktop */
        .technique-desc-desktop {
          display: block;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 44px;
          padding: 0 28px;
          background: #649933;
          color: #fff;
          border-radius: 999px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          transition: background 0.3s ease;
        }

        .cta-button:hover {
          background: #558a2a;
        }

        /* ================= FAQ ================= */
        .faq-wrapper{
  display:grid;
  grid-template-columns:330px 1fr;
  gap:90px;
  align-items:start;
  margin-top:90px;
  padding-top:55px;
  border-top:1px solid #D8D8D8;
}

        .faq-left {
          position: static;
          top: 120px;
        }

        .faq-left h2 {
          margin: 0;
          font-size: 35px;
          line-height: 1.18;
          font-weight: 500;
          color: #111;
          margin-bottom: 34px;
        }

        .faq-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 46px;
          padding: 0 28px;
          background: #649933;
          color: #fff;
          border-radius: 999px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          transition: background 0.3s ease;
        }

        .faq-cta:hover {
          background: #558a2a;
        }

        .faq-right {
          width: 100%;
        }

        .faq-item {
          border-bottom: 1px solid #E2E2E2;
        }

        .faq-question {
          width: 100%;
          background: none;
          border: none;
          padding: 26px 0;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          font-family: inherit;
          text-align: left;
          transition: all 0.3s ease;
        }

        .faq-question:hover {
          color: #649933;
        }

        .faq-question span:first-child {
          font-size: 18px;
          font-weight: 500;
          color: #111;
          line-height: 1.6;
        }

        .icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #DDDDDD;
          border-radius: 50%;
          font-size: 24px;
          font-weight: 300;
          color: #111;
          transition: all 0.3s ease;
        }

        .faq-question:hover .icon {
          background: #649933;
          color: #fff;
          border-color: #649933;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease;
        }

        .faq-answer.show {
          max-height: 300px;
        }

        .faq-answer p {
          padding: 0 0 26px;
          margin: 0;
          font-size: 15px;
          line-height: 1.9;
          color: #555;
          max-width: 760px;
        }

        

        /* ================= 1200px ================= */
        @media (max-width: 1200px) {
          .container {
            padding: 0 24px;
          }

          .hero {
            grid-template-columns: 300px 1fr;
            gap: 50px;
          }

          .hero-left h1 {
            font-size: 32px;
          }

          .technique-card {
            grid-template-columns: 340px 1fr;
            gap: 40px;
          }

          .technique-image {
            height: 280px;
          }

          .technique-content h2 {
            font-size: 26px;
          }

          .faq-wrapper {
            grid-template-columns: 280px 1fr;
            gap: 60px;
          }

          .faq-left h2 {
            font-size: 38px;
          }
        }

        /* ================= 992px ================= */
        @media (max-width: 992px) {
          .container {
            padding: 0 22px;
          }

          .hero {
            grid-template-columns: 1fr;
            gap: 28px;
            margin-bottom: 50px;
          }

          .hero-right {
            max-width: 100%;
          }

          .hero-left h1 {
            font-size: 30px;
          }

          .divider {
            margin-bottom: 50px;
          }

          .technique-list {
            gap: 50px;
          }

          .technique-card {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .technique-image {
            height: 280px;
            width: 100%;
          }

          .technique-content h2 {
            font-size: 24px;
            margin-bottom: 20px;
          }

          .technique-content p {
            font-size: 14px;
            margin-bottom: 16px;
          }

          .faq-wrapper {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .faq-left {
            position: static;
          }

          .faq-left h2 {
            font-size: 34px;
            margin-bottom: 28px;
          }
        }

        /* ================= 768px ================= */
        @media (max-width: 768px) {
          .craft-page {
            background: #FFFEFB;
            padding: 60px 0 60px;
          }

          .container {
            padding: 0 16px;
            overflow-x: hidden;
          }

          .hero-left h1 {
            font-size: 28px;
            line-height: 1.4;
            letter-spacing: -0.5px;
          }

          .eyebrow {
            font-size: 14px;
            margin-bottom: 14px;
          }

          .hero-right p {
            font-size: 13px;
            line-height: 1.6;
            margin-bottom: 18px;
          }

          /* ── 2-column grid, equal image heights per row ── */
          .technique-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px 14px;
            margin-bottom: 50px;
          }

          /* Card is a flex column. Images all have same aspect-ratio
             so they're automatically the same height across a row.
             Title is clamped to 2 lines, desc to 2 lines — so the
             text block height is also consistent. */
          .technique-card {
            display: flex;
            flex-direction: column;
          }

          .technique-image {
            width: 100%;
            height: auto;
            aspect-ratio: 3 / 4;
            border-radius: 10px;
            flex-shrink: 0;
          }

          .technique-content {
            padding-top: 10px;
            display: flex;
            flex-direction: column;
            gap: 5px;
          }

          .technique-content h2 {
            font-size: 13px;
            font-weight: 600;
            margin: 0;
            line-height: 1.35;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          /* Mobile: plain text 2-line clamp — works perfectly */
          .technique-desc-mobile {
            display: -webkit-box !important;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            font-size: 11px;
            line-height: 1.5;
            color: #666;
            margin: 0 !important;
            align-self: start;
          }

          /* Desktop desc hidden on mobile */
          .technique-desc-desktop {
            display: none;
          }

          /* Hide the CTA button — compact card view */
          .technique-content a {
            display: none !important;
          }

          .faq-wrapper {
            margin-top: 70px;
            margin-bottom: 70px;
            gap: 35px;
          }

          .faq-left h2 {
            font-size: 28px;
            margin-bottom: 24px;
          }

          .faq-question {
            padding: 20px 0;
          }

          .faq-question span:first-child {
            font-size: 16px;
          }

          .icon {
            width: 34px;
            height: 34px;
            font-size: 20px;
          }

          .faq-answer.show {
            max-height: 400px;
          }

          .faq-answer p {
            font-size: 13px;
            line-height: 1.8;
          }
        }

        /* ================= 480px ================= */
        @media (max-width: 480px) {
          .container {
            padding: 0 14px;
          }

          .craft-page {
            padding: 50px 0 50px;
          }

          .hero {
            gap: 20px;
            margin-bottom: 40px;
          }

          .hero-left h1 {
            font-size: 24px;
            line-height: 1.3;
            margin-bottom: 16px;
          }

          .eyebrow {
            font-size: 12px;
            margin-bottom: 12px;
          }

          .hero-right {
            margin-top: 0;
          }

          .hero-right p {
            font-size: 12px;
            line-height: 1.55;
            margin-bottom: 14px;
          }

          .divider {
            margin-bottom: 40px;
          }

          /* Keep 2-col, tighter gap */
          .technique-list {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px 10px;
            margin-bottom: 40px;
          }

          .technique-image {
            aspect-ratio: 3 / 4;
            height: auto;
          }

          .technique-content h2 {
            font-size: 12px;
            margin-bottom: 6px;
          }

          .technique-content p {
            display: none;
          }

          .technique-desc-mobile {
            display: -webkit-box !important;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            font-size: 10px;
            line-height: 1.45;
            color: #666;
            margin: 0 !important;
          }

          .technique-desc-desktop {
            display: none;
          }

          .faq-wrapper {
            margin-top: 50px;
            margin-bottom: 50px;
            gap: 28px;
          }

          .faq-left h2 {
            font-size: 22px;
            margin-bottom: 20px;
            line-height: 1.25;
          }

          .faq-cta {
            height: 40px;
            padding: 0 20px;
            font-size: 10px;
          }

          .faq-question {
            padding: 18px 0;
          }

          .faq-question span:first-child {
            font-size: 14px;
            line-height: 1.4;
          }

          .icon {
            width: 30px;
            height: 30px;
            font-size: 18px;
          }

          .faq-answer.show {
            max-height: 500px;
          }

          .faq-answer p {
            font-size: 12px;
            line-height: 1.65;
            padding-bottom: 18px;
          }

          .bottom-divider {
            margin-top: 20px;
          }
        }
      `}</style>
    </section>
  );
}