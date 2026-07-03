"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function HeroSection() {
  return (
    <section className={`hero ${plusJakarta.className}`}>
      <div className="hero-wrapper">

        {/* Background Image */}
        <Image
          src="/home/1.png"
          alt="Shree Dayal Fashion"
          fill
          priority
          className="hero-image"
        />

        {/* Content */}
        <div className="hero-content">

          <h1>
            Crafting Elegance for
            <br />
            the World
          </h1>

          <p>
            Premium Women’s Fashion from Jaipur, India
          </p>

       <Link
  href="/collections"
  style={{
    background: "#0E0E0E",
    color: "#fff",
    width: "150px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "999px",
    textDecoration: "none",
    fontSize: "12px",   // text size
    fontWeight: "500",  // weight
    letterSpacing: "0.3px"
  }}
>
  SHOP NOW →
</Link>

        </div>

        {/* Left Arrow */}
        <button className="arrow left-arrow">
          <ChevronLeft size={22} />
        </button>

        {/* Right Arrow */}
        <button className="arrow right-arrow">
          <ChevronRight size={22} />
        </button>

      </div>

      <style jsx>{`
        .hero {
          width: 100%;
          background: #fff;
        }

        .hero-wrapper {
          position: relative;
          width: 100%;
          height: 650px;
          overflow: hidden;
        }

        .hero-image {
          object-fit: cover;
          object-position: center;
        }

        .hero-content {
          position: absolute;
          left: 9%;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          max-width: 520px;
         white-space: nowrap;
        }

        .hero-content h1 {
          font-size: 35px;
          line-height: 1.55;
          font-weight: 700;
          color: #0E0E0E;
          margin-bottom: 28px;
        }

        .hero-content p {
          font-size: 18px;
          font-weight: 600;
          color: #0E0E0E;
          margin-bottom: 36px;
          line-height: 1.5;
        }

  
        .arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: none;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 3;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .left-arrow {
          left: 32px;
             color: #0E0E0E;
        }

        .right-arrow {
          right: 32px;
             color: #0E0E0E;
        }

        /* Laptop */
        @media (max-width: 1200px) {
          .hero-wrapper {
            height: 560px;
          }

          .hero-content h1 {
            font-size: 42px;
          }

          .hero-content p {
            font-size: 18px;
          }
        }

        /* Tablet */
        @media (max-width: 991px) {
          .hero-wrapper {
            height: 500px;
          }

          .hero-content {
            left: 7%;
            max-width: 420px;
          }

          .hero-content h1 {
            font-size: 40px;
          }

          .hero-content p {
            font-size: 16px;
          }

          .arrow {
            width: 40px;
            height: 40px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .hero-wrapper {
            height: 430px;
          }

          .hero-content {
            left: 24px;
            right: 24px;
            max-width: 100%;
          }

          .hero-content h1 {
            font-size: 28px;
            margin-bottom: 16px;
          }

          .hero-content p {
            font-size: 13px;
            margin-bottom: 22px;
          }

          .hero-btn {
            height: 48px;
            padding: 0 26px;
            font-size: 13px;
          }

          .arrow {
            width: 36px;
            height: 36px;
          }

          .left-arrow {
            left: 12px;
          }

          .right-arrow {
            right: 12px;
          }
        }

        /* Small Mobile */
        @media (max-width: 480px) {
          .hero-wrapper {
            height: 380px;
          }

          .hero-content h1 {
            font-size: 26px;
          }

          .hero-content p {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}