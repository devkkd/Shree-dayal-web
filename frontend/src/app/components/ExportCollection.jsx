"use client";

import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const products = [
  { image: "/drees/dresses/1.png", title: "Dresses" },
  { image: "/drees/tops/3.png", title: "Blouses, Tops & Shirts" },
  { image: "/drees/skirts/4.png", title: "Skirts" },
  { image: "/drees/trousers/1.png", title: "Trousers" },
  { image: "/drees/kaftanandcoverups/1.png", title: "Kaftan & Cover Ups" },
  { image: "/drees/shorts/3.png", title: "Shorts" },

  { image: "/drees/coordsets1/2.png", title: "Co-ords Sets" },
  { image: "/drees/rompersjumpsuits/1.png", title: "Rompers & Jump Suits" },

];

export default function ExportCollection() {
  return (
    <section className={`collection-section ${plusJakarta.className}`} style={{ background: "#FFFEFB" }}>
      <div className="container">

        <h2 className="heading">
          Our Export Product Collection
        </h2>

        <p className="subheading">
          Designed for the World, Made in Jaipur
        </p>

        <div className="grid">
          {products.map((item, index) => (
            <div className="card" key={index}>
              <div className="image-wrapper" style={{ position: "relative", width: "100%", aspectRatio: "0.72", overflow: "hidden" }}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 992px) 33vw, 25vw"
                  className="product-image"
                />
              </div>

              <p className="product-name">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
      .collection-section {
  background: #FFFEFB;
  padding: 80px 0;
  font-family: ${plusJakarta.style.fontFamily};
}

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .heading {
          text-align: center;
          font-size: 35px;
          font-weight: 550;
          color: #649933;
          margin-bottom: 20px;
          line-height: 1.1;
        }

        .subheading {
          text-align: center;
          font-size: 16px;
          font-weight: 500;
          color: #0E0E0E;
          margin-bottom: 70px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 34px 18px;
        }

        .card {
          text-align: center;
        }

        .image-wrapper {
          background: #f0f0f0;
        }

        .product-image {
          object-fit: cover;
        }

        .product-name {
          margin-top: 16px;
          font-size: 14px;
          font-weight:300;
          color: #0E0E0E;
          text-align: center;
        }

        @media (max-width: 1200px) {
          .grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .heading {
            font-size: 44px;
          }
        }

        @media (max-width: 992px) {
          .grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px 16px;
          }

          .heading {
            font-size: 38px;
          }

          .subheading {
            font-size: 18px;
          }
        }

        @media (max-width: 768px) {
          .collection-section {
            padding: 60px 0;
          }

          .container {
            padding: 0 20px;
          }

          .grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px 14px;
          }

          .heading {
            font-size: 32px;
          }

          .subheading {
            font-size: 16px;
            margin-bottom: 40px;
          }

          .product-name {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .heading {
            font-size: 28px;
          }

          .subheading {
            font-size: 15px;
          }

          .product-name {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}