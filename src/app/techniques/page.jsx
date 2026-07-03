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
    image: "/techniques/1.png",
    title: "Handblock",
    paragraphs: [
      [
        "Handblock printing is one of India's oldest and most celebrated textile arts, and Jaipur is its spiritual home.",
        "Each design is transferred onto hand-carved wooden blocks by master craftsmen, then dipped into natural or AZO-",
        "free dyes and hand-stamped onto fabric repeat by repeat, building rich layered patterns with warmth and character",
        "that no machine can replicate."
      ],
      [
        "Our handblock range also encompasses Dabu, a traditional Rajasthani mud-resist technique where a paste of clay,",
        "lime, and gum is block-applied, the fabric dusted in sawdust to set the resist, then immersed in natural dye baths to",
        "create bold negative-space patterns of extraordinary depth and organic beauty.",
        "",
        "Every Handblock and Dabu-printed garment carries the beautiful, slight irregularities that are the signature of authentic",
        "handcraft — a quality that premium international buyers prize above all."
      ]
    ]
  },
  {
    id: 2,
    image: "/techniques/2.png",
    title: "Print",
    paragraphs: [
      [
        "Our screen printing process uses fine mesh screens one per colour to push reactive dyes or pigment inks precisely",
        "onto fabric, producing crisp, highly saturated designs with excellent consistency across large production runs."
      ],
      [
        "Ideal for bold geometric patterns, florals, and graphic motifs, screen printing delivers vivid, reproducible results at",
        "scale. All inks are tested for OEKO-TEX compliance and are widely used across our kaftans, dresses, and tops",
        "collections where colour vibrancy and batch-to-batch consistency are essential."
      ]
    ]
  },
  {
    id: 3,
    image: "/techniques/3.png",
    title: "Solid",
    paragraphs: [
      [
        "Plain-dyed solid garments form a core part of our export range, offering the clean, versatile foundation that buyers",
        "across every market require.",
        "We work with reactive, pigment, and vat dyes across our full fabric range including cotton, rayon, poly georgette,",
        "crepe, and knits to achieve rich, even, wash-fast colour in a complete commercial palette."
      ],
      [
        "Solids are ideal for buyers building co-ordinated collections, seeking embellishment base garments, or supplying",
        "customers who prefer understated, timeless fashion. Our dyeing partners and in-house quality checks ensure",
        "consistent colour standards across every bulk order."
      ]
    ]
  },
  {
    id: 4,
    image: "/techniques/4.png",
    title: "Digital Print",
    paragraphs: [
      [
        "Our digital printing unit delivers photographic-quality, full-colour prints directly onto fabric with extraordinary detail",
        "and precision.",
        "Ideal for complex multi-colour designs, custom artwork, and small to medium production runs requiring fast",
        "turnaround."
      ],
      [
        "We handle silk, georgette, crepe, and polyester fabrics with sublimation and reactive dyes that are wash-fast, light-",
        "fast, and export-market safe."
      ]
    ]
  },
  {
    id: 5,
    image: "/techniques/5.png",
    title: "Embroidery",
    paragraphs: [
      [
        "Embroidery is one of the most expressive elements of Indian garment craft, and we offer the full spectrum from",
        "delicate hand embroidery to precision machine embroidery to meet the diverse needs of international buyers."
      ],
      [
        "Our hand embroidery includes the celebrated Chikan tradition, executed entirely by hand in fine thread on sheer fabrics",
        "using over thirty distinct stitches, producing embroidery of exceptional refinement prized in boutique markets across",
        "the Middle East, UK, USA, and South Asian diaspora communities."
      ],
      [
        "Our computerised multi-head embroidery machines complement this by producing complex geometric patterns,",
        "floral motifs, brand logos, and decorative borders with precision and repeatability across bulk production runs."
      ],
      [
        "We also offer beadwork, sequin application, and Adda work for garments requiring premium hand-applied",
        "embellishment. Whether your collection calls for a subtle tonal detail or a bold statement piece, our embroidery team",
        "delivers quality at every level."
      ]
    ]
  },
  {
    id: 6,
    image: "/techniques/6.png",
    title: "Tie & Dye",
    paragraphs: [
      [
        "Tie & Dye is one of Rajasthan's most iconic textile traditions, producing the distinctive multi-colour burst and gradient",
        "patterns beloved in global resort, bohemian, and artisan fashion markets."
      ],
      [
        "Fabric is gathered, folded, pleated, or bound with thread in precise patterns before being immersed in dye baths the",
        "tied areas resist the dye, creating the characteristic halo effects, circles, stripes, and abstract patterns that make every",
        "piece uniquely individual."
      ],
      [
        "We offer a broad palette of tie & dye combinations across our dresses, kaftans, blouses, and beach cover-up ranges,",
        "using skin-safe, wash-fast dyes suitable for export to all major international markets."
      ]
    ]
  }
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
              <div className="technique-image">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="image"
                />
              </div>

              {/* CONTENT */}
              <div className="technique-content">
                <h2>{item.title}</h2>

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
  SEE ALL PRODUCTS →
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
          letter-spacing: -2px;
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
            padding: 0 18px;
          }

          .hero-left h1 {
            font-size: 28px;
            line-height: 1.4;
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

          .technique-card {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .technique-image {
            width: 100%;
            height: 250px;
          }

          .technique-content h2 {
            font-size: 22px;
            margin-bottom: 18px;
          }

          .technique-content p {
            font-size: 13px;
            line-height: 1.7;
            margin-bottom: 14px;
          }

          .cta-button {
            height: 40px;
            padding: 0 24px;
            font-size: 11px;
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
            padding: 0 16px;
          }

        .craft-page {
  background: #FFFEFB;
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

          .technique-list {
            gap: 40px;
            margin-bottom: 50px;
          }

          .technique-card {
            gap: 16px;
          }

          .technique-image {
            width: 100%;
            height: 220px;
          }

          .technique-content h2 {
            font-size: 20px;
            margin-bottom: 14px;
          }

          .technique-content p {
            font-size: 12px;
            line-height: 1.65;
            margin-bottom: 12px;
          }

          .cta-button {
            height: 38px;
            padding: 0 20px;
            font-size: 10px;
            margin-top: 8px;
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