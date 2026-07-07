"use client";
import { useState, useEffect } from "react";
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
    slug: "shiffily-work",
    image: "/crafts/12.png",
    title: "Shiffily Work",
    paragraphs: [
      [
        "Schiffli work is one of the finest embroidery techniques, admired for its delicate cutwork patterns and elegant lace-like appearance.",
        "Using advanced Schiffli embroidery machines, intricate floral, geometric, and ornamental designs are stitched with exceptional precision.",
        "This technique creates lightweight garments with a luxurious handcrafted look while maintaining consistency across bulk production."
      ],
      [
        "Our Schiffli collection is developed on premium cotton, rayon, viscose, linen, and blended fabrics suitable for dresses, tops, kurtis, kaftans, and resort wear.",
        "Every design undergoes strict quality inspection to ensure clean embroidery, perfect cutwork, and export-quality finishing that meets international buyer expectations."
      ]
    ]
  },

  {
    id: 2,
    slug: "stone-wash",
    image: "/crafts/13.png",
    title: "Stone Wash",
    paragraphs: [
      [
        "Stone wash is a specialized garment finishing process that gives fabric a naturally faded appearance with exceptional softness.",
        "The treatment enhances comfort while creating a stylish vintage effect that remains popular across global fashion collections.",
        "Every garment achieves a relaxed texture without compromising durability or fabric strength."
      ],
      [
        "Our stone-washed garments are processed using carefully controlled washing techniques to ensure uniform colour variation and premium hand feel.",
        "Ideal for casual wear, resort collections, and contemporary fashion, this finish delivers a timeless look appreciated by international brands and retailers."
      ]
    ]
  },

  {
    id: 3,
    slug: "procion-technique-print",
    image: "/crafts/14.png",
    title: "Procion Technique Print",
    paragraphs: [
      [
        "Procion printing uses high-performance fibre reactive dyes that penetrate deep into the fabric, producing exceptionally vibrant colours and sharp designs.",
        "This advanced printing technique offers excellent wash fastness, colour consistency, and long-lasting performance on natural fabrics.",
        "The process is especially suitable for premium cotton and rayon garments requiring superior print quality."
      ],
      [
        "Our Procion printing facility creates fashion-forward patterns, florals, ethnic motifs, and custom artworks for export collections.",
        "Every production batch is carefully monitored to maintain colour accuracy and international quality standards demanded by leading global buyers."
      ]
    ]
  },

  {
    id: 4,
    slug: "patch-work",
    image: "/crafts/16.png",
    title: "Patch Work",
    paragraphs: [
      [
        "Patch work combines carefully selected fabric pieces into beautifully crafted garments featuring unique textures, colours, and artistic patterns.",
        "Each patch is precisely stitched to create visually striking designs while ensuring excellent durability and premium finishing.",
        "The handcrafted appearance makes every garment distinctive and fashionable."
      ],
      [
        "Our patch work collections are widely used for dresses, jackets, tops, kaftans, and boutique fashion pieces.",
        "Combining traditional craftsmanship with modern production techniques, we deliver export-quality garments that stand out for their creativity and refined detailing."
      ]
    ]
  },

  {
    id: 5,
    slug: "ombre-technique",
    image: "/crafts/15.png",
    title: "Ombre Technique",
    paragraphs: [
      [
        "The Ombre technique creates a smooth transition between shades, producing elegant colour gradients that add depth and sophistication to every garment.",
        "Using carefully controlled dyeing methods, colours blend seamlessly from light to dark, creating a soft and contemporary visual appeal.",
        "This technique is highly popular in resort wear, casual fashion, and premium women's collections."
      ],
      [
        "Our Ombre garments are crafted on cotton, rayon, georgette, chiffon, and other lightweight fabrics using high-quality, export-grade dyes.",
        "Each piece is carefully finished to ensure uniform colour blending, excellent wash fastness, and the premium quality expected by international buyers."
      ]
    ]
  },

  {
    id: 6,
    slug: "machine-embroidery",
    image: "/crafts/17.png",
    title: "Machine Embroidery",
    paragraphs: [
      [
        "Machine embroidery combines modern technology with creative craftsmanship to produce intricate patterns with outstanding precision and consistency.",
        "Advanced computerized embroidery machines create floral motifs, geometric designs, borders, and decorative embellishments with exceptional accuracy.",
        "The process ensures uniform quality across large production quantities while maintaining fine detailing."
      ],
      [
        "Suitable for dresses, kurtis, tops, kaftans, and contemporary fashion garments, our machine embroidery delivers premium finishes that meet global export standards.",
        "Every embroidered garment undergoes strict quality inspection to ensure flawless stitching, clean finishing, and long-lasting durability."
      ]
    ]
  },

  {
    id: 7,
    slug: "hand-work",
    image: "/crafts/18.png",
    title: "Hand Work",
    paragraphs: [
      [
        "Our hand work reflects the beauty of traditional Indian craftsmanship, where skilled artisans carefully create decorative embellishments by hand.",
        "Techniques such as beadwork, sequins, mirror work, thread work, and decorative stitching add unique texture and elegance to every garment.",
        "Each handcrafted piece carries its own artistic character and premium appeal."
      ],
      [
        "Hand work is widely used across luxury dresses, festive collections, designer kurtis, kaftans, and boutique fashion garments.",
        "Every embellishment is applied with precision, ensuring exceptional craftsmanship, durability, and the high-quality finish demanded by international fashion buyers."
      ]
    ]
  },

  {
    id: 8,
    slug: "hand-painting",
    image: "/crafts/19.png",
    title: "Hand Painting",
    paragraphs: [
      [
        "Hand painting transforms garments into wearable works of art through individually painted floral, abstract, and traditional motifs.",
        "Every design is carefully created by experienced artists, ensuring that no two garments are exactly alike.",
        "This artistic process adds exclusivity, creativity, and timeless elegance to premium fashion collections."
      ],
      [
        "We use premium-quality textile colours that provide vibrant shades, excellent durability, and long-lasting performance.",
        "Our hand-painted garments are especially popular in boutique fashion, resort wear, designer collections, and luxury export markets."
      ]
    ]
  },

  {
    id: 9,
    slug: "hand-embroidery",
    image: "/crafts/20.png",
    title: "Hand Embroidery",
    paragraphs: [
      [
        "Hand embroidery is a timeless craft that showcases the skill and precision of experienced artisans through intricate needlework and fine detailing.",
        "Every stitch is carefully executed by hand, creating elegant floral motifs, traditional patterns, and decorative embellishments with exceptional craftsmanship.",
        "The handcrafted finish gives each garment a unique identity and luxurious appeal."
      ],
      [
        "Our hand embroidery is widely used across premium dresses, kurtis, kaftans, tops, and occasion wear collections.",
        "Every embroidered garment undergoes detailed quality inspection to ensure flawless finishing, durability, and export-quality standards appreciated by buyers worldwide."
      ]
    ]
  },

  {
    id: 10,
    slug: "discharge-print",
    image: "/crafts/22.png",
    title: "Discharge Print",
    paragraphs: [
      [
        "Discharge printing is a specialized technique where the original fabric colour is selectively removed to create soft, vibrant patterns with exceptional clarity.",
        "Unlike surface printing, this process produces designs that become part of the fabric, resulting in a smooth texture and long-lasting finish.",
        "The technique is ideal for premium garments requiring rich contrast without compromising fabric softness."
      ],
      [
        "Our discharge prints are developed using export-grade chemicals and environmentally responsible processes that ensure excellent wash fastness and colour consistency.",
        "This technique is widely used for fashion dresses, tops, shirts, and contemporary collections designed for international markets."
      ]
    ]
  },

  {
    id: 11,
    slug: "cord-embroidery",
    image: "/crafts/21.png",
    title: "Cord Embroidery",
    paragraphs: [
      [
        "Cord embroidery enhances garments with raised decorative cords stitched into intricate floral, geometric, and ornamental patterns.",
        "The dimensional texture creates a rich handcrafted appearance, adding elegance and sophistication to premium fashion collections.",
        "This technique beautifully combines traditional craftsmanship with modern design aesthetics."
      ],
      [
        "Our cord embroidery is applied to dresses, kaftans, jackets, kurtis, and luxury garments requiring bold surface detailing.",
        "Every piece is carefully finished to ensure clean stitching, perfect cord placement, and the premium quality expected by global fashion brands and retailers."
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
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  checkMobile();
  window.addEventListener("resize", checkMobile);

  return () => window.removeEventListener("resize", checkMobile);
}, []);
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

               {(isMobile ? item.paragraphs.slice(0, 1) : item.paragraphs).map(
  (paragraph, index) => (
    <p key={index}>
      {paragraph.map((line, i) => (
        <span key={i}>
          {line}
          {i !== paragraph.length - 1 && line !== "" && <br />}
        </span>
      ))}
    </p>
  )
)}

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
            .technique-content p:not(:first-of-type){
  display:none;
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