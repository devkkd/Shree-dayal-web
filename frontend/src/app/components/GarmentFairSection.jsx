"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function GarmentFairSection() {
  return (
    <section className={`fair-section ${plusJakarta.className}`} style={{ background: "#FFFEFB" }}>
      <div className="container">

        <div className="fair-grid">

          {/* Left Content */}
          <div className="fair-content">

            <h2>
              Showcasing Style at
              <br />
              Global Garment Fairs
            </h2>

            <p>
              We proudly present our latest collections at leading
              exhibitions and garment fairs, connecting with
              buyers, retailers, and fashion partners from around
              the world.
            </p>

            <p>
              Discover our newest designs, quality craftsmanship,
              and export-ready collections in person.
            </p>

           <Link
  href="/fairs"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "48px",
    padding: "0 36px",
    marginTop: "14px",
    background: "#649933",
    color: "#FFFFFF",
    borderRadius: "999px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "500",
     marginTop: "20px",
    whiteSpace: "nowrap",
    
  }}
>
  See Our Upcoming Fair →
</Link>

          </div>

          {/* Right Image */}
          <div className="image-wrapper" style={{ position: "relative", width: "100%", overflow: "hidden" }}>
            <Image
              src="/home/24.png"
              alt="Global Garment Fair"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 70vw"
              className="fair-image"
              priority
            />
          </div>

        </div>

      </div>

      <style jsx>{`
        .fair-section {
          background: #FFFEFB;
          padding: 90px 0;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .fair-grid {
          display: grid;
         grid-template-columns: 420px 1fr;
          gap: 50px;
          align-items: center;
        }

        .fair-content h2 {
          font-size: 28px;
          font-weight: 700;
          line-height: 1.45;
          color: #0E0E0E;
          margin-bottom: 22px;
        }

        .fair-content p {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.65;
          color: #3A3A3A;
         
        }

       

        .image-wrapper {
          position: relative;
          width: 100%;
          height: 500px;
          overflow: hidden;
          background: #f0f0f0;
        }

        .fair-image {
          object-fit: cover;
          transition: opacity 0.4s ease;
        }

        /* Large Tablet */
        @media (max-width: 1024px) {
          .fair-grid {
            grid-template-columns: 280px 1fr;
            gap: 35px;
          }

          .image-wrapper {
            height: 420px;
          }
        }

        /* Tablet */
        @media (max-width: 768px) {
          .fair-section {
            padding: 70px 0;
          }

          .container {
            padding: 0 20px;
          }

          .fair-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .fair-content {
            order: 2;
          }

          .image-wrapper {
            order: 1;
            height: 340px;
          }

          .fair-content h2 {
            font-size: 28px;
          }

          .fair-content p {
            font-size: 14px;
          }

          .fair-btn {
            width: 100%;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .image-wrapper {
            height: 260px;
          }

          .fair-content h2 {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
}