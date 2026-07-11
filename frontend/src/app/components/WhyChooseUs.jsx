"use client";

import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const features = [
  {
    image: "/home/2.png",
    title: "Established Exporter Since 1993",
    description:
      "Over 30 years of manufacturing and export experience",
  },
  {
    image: "/home/3.png",
    title: "Large-Scale Production Facility",
    description:
      "50,000 sq ft factory with 300+ machines and 60,000 pcs/month capacity",
  },
  {
    image: "/home/4.png",
    title: "Complete In-House Operations",
    description:
      "Designing, sampling, cutting, stitching, finishing, inspection and packaging all under one roof",
  },
  {
    image: "/home/5.png",
    title: "Diverse Product Range",
    description:
      "Dresses, Kaftans, Blouses, Skirts, Trousers, Garment Sets, Shorts, Beach Cover-Ups, Rompers, Jump Suits, Ponchos and more",
  },
  {
    image: "/home/6.png",
    title: "Rich Fabric Selection",
    description:
      "Cotton, Rayon blends, Poly Chiffon, Georgette, Crepes, Satin, Knits and more",
  },
  {
    image: "/home/7.png",
    title: "Expert Craft Techniques",
    description:
      "Handblock, Digital Print, Screen Print, Embroidery, Tie & Dye, Kantha Work, Batik and more",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={`why-section ${plusJakarta.className}`} style={{ background: "#FFFEFB" }}>
      <div className="container">

        <h2 className="heading">
          Why Choose Us?
        </h2>

        <div className="grid">
          {features.map((item, index) => (
            <div className="card" key={index}>

              <div className="icon-wrap">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={58}
                  height={58}
                  loading="lazy"
                  className="feature-icon"
                />
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        .why-section {
          padding: 80px 20px;
          background: #FFFEFB;
        }

        .container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .heading {
          text-align: center;
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
          color: #0E0E0E;
          margin-bottom: 50px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .card {
          text-align: center;
          padding: 45px 35px;
          min-height: 290px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
        }

        /* Vertical Divider Lines */

        .card:nth-child(1),
        .card:nth-child(2),
        .card:nth-child(4),
        .card:nth-child(5) {
          border-right: 1px solid #B7D89A;
        }

        /* Horizontal Divider Line */

        .card:nth-child(-n+3) {
          border-bottom: 1px solid #B7D89A;
        }

        .icon-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: 28px;
          width: 58px;
          height: 58px;
          background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 8px;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .feature-icon {
          width: 58px;
          height: 58px;
          object-fit: contain;
          transition: opacity 0.3s ease;
        }

        h3 {
          font-size: 15px !important;
 
          font-weight: 600;
          color: #0E0E0E;
          line-height: 1.4;
          margin-bottom: 14px;
          max-width: 320px;
        }

        p {
          font-size: 13px;
          line-height: 1.8;
          color: #3A3A3A;
          max-width: 340px;
          margin: 0 auto;
        }

        /* Large Tablet */

        @media (max-width: 1024px) {

          .heading {
            font-size: 30px;
            margin-bottom: 50px;
          }

          .grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .card {
            border-right: none !important;
            border-bottom: 1px solid #B7D89A !important;
          }

          .card:nth-child(odd) {
            border-right: 1px solid #B7D89A !important;
          }
        }

        /* Mobile */

        @media (max-width: 768px) {

          .why-section {
            padding: 70px 0;
          }

          .container {
            padding: 0 20px;
          }

          .heading {
            font-size: 34px;
            margin-bottom: 40px;
          }

        .grid {
  grid-template-columns: repeat(2, 1fr);
}
.x{

}
          .card {
            min-height: auto;
            padding: 40px 20px;
            border-right: none !important;
            border-bottom: 1px solid #B7D89A !important;
          }
            .card:nth-child(odd),
  .card:nth-child(even){
    border-right:none !important;
  }

          .feature-icon {
            width: 50px;
            height: 50px;
          }

          h3 {
            font-size: 20px;
          }

          p {
            font-size: 14px;
          }
            .card:nth-child(5),
.card:nth-child(6) {
  border-bottom: none !important;
}
        }
      `}</style>
    </section>

  );
}