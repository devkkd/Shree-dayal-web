"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fabrics = [
  {
    id: 1,
    image: "/febrics/1.png",
    title: "Cotton",
    description:
      "Naturally breathable, soft, and versatile, cotton remains one of the most preferred fabrics in global fashion. We source premium cotton fabrics suitable for dresses, tops, shirts, co-ords, and everyday wear collections.",

    listTitle: "Our cotton range includes:",
    items: [
      "Cambric",
      "Poplin",
      "Voile",
      "Slub Cotton",
      "Cotton Satin",
      "Cotton Twill",
      "Dobby Cotton",
      "Double Gauze",
    ],

    footer:
      "Ideal for lightweight, comfortable garments designed for all-season wear.",
  },

  {
    id: 2,
    image: "/febrics/2.png",
    title: "Rayon & Viscose",

    description:
      "Known for its fluid drape and luxurious hand feel, rayon is widely used in contemporary women's fashion. It offers the elegance of natural fibers while maintaining exceptional comfort.",

    listTitle: "Our collection includes:",

    items: [
      "Rayon Flex",
      "Rayon Slub",
      "Viscose Crepe",
      "Viscose Twill",
      "Rayon Moss",
      "Rayon Satin",
    ],

    footer:
      "Perfect for dresses, tunics, co-ords, jumpsuits, and resort wear collections.",
  },

  {
    id: 3,
    image: "/febrics/3.png",
    title: "Linen & Linen Blends",

    description:
      "Linen brings sophistication and breathability to modern fashion. Its naturally textured surface and premium appearance make it a preferred choice for luxury apparel.",

    listTitle: "Available options include:",

    items: [
      "Pure Linen",
      "Linen Cotton",
      "Linen Viscose",
      "Textured Linen Blends",
    ],

    footer:
      "Widely used for premium shirts, dresses, co-ords, and summer collections.",
  },

  {
    id: 4,
    image: "/febrics/4.png",
    title: "Modal & Sustainable Fabrics",

    description:
      "As global brands increasingly embrace responsible sourcing, we offer environmentally conscious fabric alternatives that combine sustainability with premium performance.",

    listTitle: "Our sustainable portfolio includes:",

    items: [
      "Modal",
      "Lenzing™ Modal",
      "Eco Viscose",
      "Sustainable Cotton Blends",
      "Recycled Fiber Fabrics",
    ],

    footer:
      "Designed for brands seeking eco-friendly collections without compromising quality or comfort.",
  },

  {
    id: 5,
    image: "/febrics/5.png",
    title: "Crepe & Fashion Fabrics",

    description:
      "For elevated silhouettes and contemporary fashion statements, we work with a variety of lightweight and textured fashion fabrics.",

    listTitle: "Our selection includes:",

    items: [
      "Poly Crepe",
      "Viscose Crepe",
      "Moss Crepe",
      "Bubble Crepe",
      "Georgette",
      "Chiffon",
    ],

    footer:
      "Ideal for occasion wear, contemporary fashion, and trend-driven collections.",
  },

  {
    id: 6,
    image: "/febrics/6.png",
    title: "Satin & Premium Finishes",

    description:
      "Luxurious shine and exceptional drape make satin fabrics a preferred choice for premium fashion collections.",

    listTitle: "Available varieties include:",

    items: [
      "Viscose Satin",
      "Micro Satin",
      "Cotton Satin",
      "Modal Satin",
      "Poly Satin",
    ],

    footer:
      "Suitable for premium dresses, blouses, occasion wear, and evening fashion.",
  },
];

export default function FabricsPage() {
  return (
    <section className={`fabric-page ${plusJakarta.className}`}>
      <div className="container">
                {/* ================= HERO ================= */}

        <div className="hero">

          <div className="hero-left">

            <span className="eyebrow">
              Fabrics
            </span>

            <h1>
              Crafted From the
              <br />
              Finest Fabrics,
              <br />
              Designed for Global
              <br />
              Fashion
            </h1>

          </div>

          <div className="hero-right">

           <p>
  <strong>At Shree Dayal Fashions LLP</strong>, our expertise spans natural,
  blended, and sustainable textiles, enabling us to cater to diverse fashion
  segments, from contemporary women's wear and resort collections to premium
  casualwear and occasion garments.
</p>

            <p>
              Our expertise spans natural, blended, and sustainable textiles,
              enabling us to cater to diverse fashion segments, from
              contemporary women's wear and resort collections to premium
              casualwear and occasion garments.
            </p>

            <p>
              Every fabric undergoes rigorous quality inspection for
              colorfastness, shrinkage control, texture consistency, and
              construction integrity before entering our production process.
            </p>

          </div>

        </div>

        <div className="divider"></div>

        {/* ================= FABRIC LIST ================= */}

        <div className="fabric-list">
                      {fabrics.map((fabric) => (

            <div
              className="fabric-card"
              key={fabric.id}
            >

              <div className="fabric-image">

                <Image
                  src={fabric.image}
                  alt={fabric.title}
                  fill
                  className="image"
                />

              </div>

              <div className="fabric-content">

                <h2>
                  {fabric.title}
                </h2>

                <p className="desc">
                  {fabric.description}
                </p>

                <h4>
                  {fabric.listTitle}
                </h4>

                <ul>

                  {fabric.items.map((item, index) => (

                    <li key={index}>
                      {item}
                    </li>

                  ))}

                </ul>

                <p className="footer">
                  {fabric.footer}
                </p>

                <Link
  href="/ourProduct"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    maxWidth: "210px",
    minHeight: "46px",
    padding: "12px 28px",
    background: "#649933",
    color: "#fff",
    borderRadius: "999px",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "400",
    lineHeight: "1.2",
    whiteSpace: "nowrap",
    transition: "0.3s",
    boxSizing: "border-box",
  }}
>
  SEE ALL PRODUCTS →
</Link>

              </div>

            </div>

          ))}

        </div>
              </div>

      <style jsx>{`.fabric-page{
  background:#FFFEFB;
  padding:60px 0;
   
}

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

.hero{
  display:grid;
  grid-template-columns:430px 1fr;
  gap:70px;
  align-items:start;
  margin-bottom:60px;
}

.eyebrow{
  display:block;
  color:#649933;
  font-size:16px;
  font-weight:600;
  margin-bottom:18px;
}

.hero-left h1{
  font-size:30px;
  line-height:1.55;
  font-weight:600;
  color:#111;
  letter-spacing:-1px;
}

.hero-right{
  max-width:760px;
}

.hero-right p{
  font-size:14px;
  line-height:1.95;
  color:#333;
  margin-bottom:24px;
  font-weight:400;
}

.divider{
  width:100%;
  height:1px;
  background:#E2E2E2;
  margin-bottom:60px;
  
}

.fabric-list{
  display:flex;
  flex-direction:column;
  gap:72px;

  border-bottom:1px solid #D8D8D8;
  padding-bottom:60px;
}
  .fabric-card{
  display:grid;
  grid-template-columns:420px 1fr;
  gap:70px;
  align-items:start;
}

.fabric-image{
  position:relative;
  width:100%;
  max-width:420px;
  aspect-ratio:1.45;
  overflow:hidden;
  border-radius:10px;
  background:#f3f3f3;
}

.image{
  object-fit:cover;
}

.fabric-content h2{
  font-size:28px;
  font-weight:500;
  color:#111;
  margin-bottom:16px;
}

.desc{
  font-size:14px;
  line-height:1.85;
  color:#333;
  margin-bottom:20px;
}

.fabric-content h4{
  font-size:15px;
  font-weight:600;
  color:#111;
 
}

.fabric-content ul{
  list-style:none;
  padding:0;
  margin:0 0 20px;
}

.fabric-content li{
  font-size:14px;
  font-weight:600;
  line-height:1.8;
  color:#222;
}

.footer{
  font-size:14px;
  line-height:1.9;
  color:#444;
  
  margin-bottom:28px;
}


  /* ================= Laptop ================= */

@media (max-width:1200px){

  .hero{
    grid-template-columns:360px 1fr;
    gap:50px;
  }

  .hero-left h1{
    font-size:46px;
  }

 .fabric-card{
  grid-template-columns:360px 1fr;
  gap:50px;
}

}

/* ================= Tablet ================= */

@media (max-width:992px){

  .fabric-page{
    padding:70px 0;
  }

  .container{
    padding:0 24px;
  }

  .hero{
    grid-template-columns:1fr;
    gap:28px;
    margin-bottom:45px;
  }

  .hero-left h1{
    font-size:40px;
  }

  .hero-right{
    max-width:100%;
  }

  .divider{
    margin-bottom:45px;
  }

  .fabric-card{
    grid-template-columns:1fr;
    gap:28px;
  }

.fabric-image{
  max-width:600px;
}
}

/* ================= Mobile ================= */

@media (max-width:768px){

  .fabric-page{
    padding:60px 0;
  }

  .container{
    padding:0 18px;
  }

  .hero-left h1{
    font-size:32px;
    line-height:1.3;
  }

  .hero-right p{
    font-size:13px;
    line-height:1.85;
  }

  .fabric-list{
    gap:50px;
  }

  .fabric-content h2{
    font-size:26px;
  }

  .desc,
  .footer,
  .fabric-content li{
    font-size:13px;
    line-height:1.8;
  }

 

}

/* ================= Small Mobile ================= */

@media (max-width:480px){

  .container{
    padding:0 16px;
  }

  .hero-left h1{
    font-size:28px;
  }

  .fabric-content h2{
    font-size:22px;
  }

  .fabric-image{
    aspect-ratio:1.15;
  }

  

}
        `}</style>
    </section>
  );
}