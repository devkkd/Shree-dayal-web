"use client";

import { useState } from "react";
import Image from "next/image";


const pastExhibitions = [
  {
    id: 1,
    image: "/ex/1.png",
    location: "Bharat Tex 2025 • New Delhi",
  },
  {
    id: 2,
    image: "/ex/2.png",
    location: "Sourceing At Magic  • Las Vagas ,USA",
  },
  {
    id: 3,
    image: "/ex/3.png",
    location: "Jaipur Textile Expo • Jaipur",
  },
  {
    id: 4,
    image: "/ex/4.png",
    location: "Surat Textile Expo • Surat",
  },
  {
    id: 5,
    image: "/ex/5.png",
    location: "Apparel Sourcing Week • Bengaluru",
  },
  {
    id: 6,
    image: "/ex/6.png",
    location: "Garment Technology Expo • Mumbai",
  },
  {
    id: 7,
    image: "/ex/7.png",
    location: "India Fashion Forum • Mumbai",
  },
  {
    id: 8,
    image: "/ex/8.png",
    location: "Textile Fair India • Ahmedabad",
  },
  {
    id: 9,
    image: "/ex/9.png",
    location: "Fashion Connect Expo • Noida",
  },
  {
    id: 10,
    image: "/ex/10.png",
    location: "International Textile Exhibition • Delhi NCR",
  },
];

export default function ExhibitionsPage() {
  const [activeTab, setActiveTab] = useState("upcoming"); // "upcoming" | "past"

  return (
    <section className="exhibitions-page">
      <style>{`
        .exhibitions-page {
          background: #FFFEFB;
          padding: 80px 0 80px;
        }

        .exhibitions-page .container {
          width: 100%;
          max-width: 1400px;
          margin-inline: auto;
          padding-inline: clamp(20px, 4vw, 48px);
        }

        .exhibitions-page .eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          text-transform: uppercase;
          letter-spacing: 4px;
          color: #649933;
          font-size: clamp(12px, 1.4vw, 14px);
          font-weight: 600;
          margin-bottom: 18px;
        }

        .exhibitions-page .eyebrow::before,
        .exhibitions-page .eyebrow::after {
          content: "";
          width: clamp(30px, 5vw, 60px);
          height: 1px;
          background: #649933;
          opacity: 0.5;
        }

        .exhibitions-page .hero-title {
          text-align: center;
          font-family: "Playfair Display", Georgia, "Times New Roman", serif;
          font-weight: 700;
          font-size: clamp(30px, 5.5vw, 56px);
          line-height: 1.15;
          color: #0E0E0E;
          margin: 0 0 20px;
        }

        .exhibitions-page .hero-title em {
          font-style: italic;
          font-weight: 500;
          color: #649933;
        }

        .exhibitions-page .hero-sub {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 50px;
          color: #5A5A5A;
          font-size: clamp(14px, 1.6vw, 17px);
          line-height: 1.8;
        }

        .exhibitions-page .tabs {
          display: flex;
          justify-content: center;
          gap: clamp(28px, 6vw, 64px);
          border-bottom: 1px solid #EDEDED;
        }

        .exhibitions-page .tab-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0 4px 16px;
          font-size: clamp(13px, 1.5vw, 16px);
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #9A9A9A;
          position: relative;
          transition: color .3s ease;
        }

        .exhibitions-page .tab-btn.active {
          color: #0E0E0E;
        }

        .exhibitions-page .tab-btn.active::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 2px;
          background: #649933;
        }

        .exhibitions-page .tab-panel {
          padding-top: clamp(50px, 7vw, 80px);
        }

        /* Coming soon */
        .exhibitions-page .coming-soon {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: clamp(60px, 10vw, 120px) 20px;
          border: 1px dashed #E0E0E0;
          border-radius: clamp(20px, 3vw, 32px);
          background: #ffffff;
        }

        .exhibitions-page .coming-soon .badge {
          width: clamp(56px, 6vw, 72px);
          height: clamp(56px, 6vw, 72px);
          border-radius: 999px;
          background: #649933;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(22px, 3vw, 28px);
          margin-bottom: 22px;
          box-shadow: 0 10px 24px rgba(100,153,51,0.28);
        }

        .exhibitions-page .coming-soon h3 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(22px, 3vw, 32px);
          color: #0E0E0E;
          margin: 0 0 10px;
        }

        .exhibitions-page .coming-soon p {
          color: #5A5A5A;
          font-size: clamp(13px, 1.5vw, 16px);
          max-width: 460px;
          line-height: 1.7;
        }

        /* Past exhibitions grid */
        .exhibitions-page .past-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(16px, 2.5vw, 28px);
        }

        @media (min-width: 640px) {
          .exhibitions-page .past-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .exhibitions-page .past-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .exhibitions-page .past-card {
          position: relative;
          border-radius: clamp(16px, 2vw, 24px);
          overflow: hidden;
          aspect-ratio: 4 / 5;
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }

        .exhibitions-page .past-card img {
          object-fit: cover;
          transition: transform .7s ease;
        }

        .exhibitions-page .past-card:hover img {
          transform: scale(1.08);
        }

        .exhibitions-page .past-card .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0) 70%);
        }

        .exhibitions-page .past-card .location {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #fff;
          font-size: clamp(11px, 1.2vw, 13px);
          font-weight: 600;
          letter-spacing: .3px;
        }

        .exhibitions-page .past-card .location svg {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .exhibitions-page {
            padding: 48px 0 48px;
          }
          .exhibitions-page .container {
            padding-inline: 20px;
          }
        }
.upcoming-banner{
  position: relative;
  width: 100%;
  max-width: 500px;
  aspect-ratio: 2 / 3;
  margin: 0 auto;
  overflow: hidden;

  background: #f5f5f5;
  box-shadow: 0 12px 40px rgba(0,0,0,.08);
}

.banner-image{
  object-fit: contain;
}

@media(max-width:768px){

  .upcoming-banner{
    max-width: 320px;
    
  }

}
      `}</style>

      <div className="container">
        {/* Hero */}
        <p className="eyebrow">Exhibitions</p>
        <h1 className="hero-title">
          <em>Where</em> Art Becomes Eternal
        </h1>
        <p className="hero-sub">
          Curated exhibitions at the intersection of fine jewellery, sculpture,
          and contemporary vision. Each show a singular encounter with beauty.
        </p>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
            onClick={() => setActiveTab("upcoming")}
          >
            Upcoming Exhibitions
          </button>
          <button
            className={`tab-btn ${activeTab === "past" ? "active" : ""}`}
            onClick={() => setActiveTab("past")}
          >
            Past Exhibitions
          </button>
        </div>

        {/* Panels */}
        <div className="tab-panel">
         {activeTab === "upcoming" && (
  <div className="upcoming-banner">
    <Image
      src="/fair.png"
      alt="Upcoming Exhibition"
      fill
      priority
      className="banner-image"
      sizes="100vw"
    />
  </div>
)}

          {activeTab === "past" && (
            <div className="past-grid">
              {pastExhibitions.map((item) => (
                <div key={item.id} className="past-card">
                  <Image
                    src={item.image}
                    alt={`Exhibition ${item.id} - ${item.location}`}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                  />
                  <div className="overlay" />
                  <div className="location">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    {item.location}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}