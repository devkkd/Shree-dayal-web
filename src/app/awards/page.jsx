"use client";

import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const certificates = [
  {
    id: 1,
    logo: "/awards/1.png",
    title: "SEDEX SMETA Audited",
    paragraphs: [
      "Sedex (Supplier Ethical Data Exchange) is one of the world's largest platforms for sharing ethical supply chain information. A SMETA (Sedex Members Ethical Trade Audit) is one of the most widely recognized ethical audit methodologies used globally by brands, retailers, and buyers.",
      "The audit evaluates four key pillars: Labour Standards, Health & Safety, Environment, and Business Ethics. Being SMETA Audited demonstrates that our manufacturing facility operates responsibly while ensuring worker welfare, legal compliance, and ethical business practices.",
    ],
  },
  {
    id: 2,
    logo: "/awards/2.png",
    title: "GOTS Certified",
    paragraphs: [
      "The Global Organic Textile Standard (GOTS) is recognized as the world's leading processing standard for textiles made from certified organic fibres. It defines strict environmental and social criteria throughout the entire textile supply chain.",
      "Our GOTS certification reflects our commitment to responsible sourcing, environmentally conscious manufacturing, and internationally accepted sustainability practices, giving buyers confidence in every certified product we manufacture.",
    ],
  },
];
const awards = [
  "/award/1.png",
  "/award/2.png",
  "/award/3.png",
  "/award/4.png",
  "/award/5.png",
  "/award/6.png",
  "/award/7.png",
];

export default function AwardsPage() {
  return (
    <section className={plusJakarta.className}>
      <div className="awards-page">
        <div className="container">
          {/* HERO */}
          <div className="hero-top">
            <span
              style={{
                display: "block",
                color: "#649933",
                fontSize: "17px",
                fontWeight: 600,
                marginBottom: "30px",
              }}
            >
              Awards
            </span>

            <div className="hero">
              <div className="hero-left">
                <h1>
                  Recognition Built on
                  <br />
                  Quality, Compliance &
                  <br />
                  Trust
                </h1>
              </div>

              <div className="hero-right">
                <p>
                  At Shree Dayal Fashions LLP, excellence extends beyond
                  manufacturing. Our commitment to quality, ethical business
                  practices, workplace safety, and responsible production has
                  earned recognition from globally respected compliance
                  organizations.
                </p>

                <p>
                  Every certification reflects our dedication to maintaining
                  international standards while building long-term trust with
                  buyers across the world.
                </p>
              </div>
            </div>
          </div>

          {/* SECOND ROW */}
          <div className="intro-row">
            <div className="intro-left">
              <h2>
                Certified Manufacturing
                <br />
                Standards
              </h2>
            </div>

            <div className="intro-right">
              <p>
                Every certification represents our continuous commitment to
                responsible manufacturing, ethical sourcing, workplace safety,
                quality assurance, and environmental responsibility throughout
                our production process.
              </p>
            </div>
          </div>
          {/* ================= Awards ================= */}

<div className="awards-section">

<div className="award-heading">

  <span className="award-subtitle">
    AWARDS & RECOGNITION
  </span>

  <h2 className="award-title">
    Industry Awards & Achievements
  </h2>

  <p className="award-description">
    Every award reflects our unwavering commitment to exceptional
    craftsmanship, innovation, quality manufacturing and industry
    excellence earned through years of dedication.
  </p>

</div>

 <div className="award-slider">

  <div className="award-track">
    {[...awards, ...awards].map((img, index) => (
      <div className="award-card" key={index}>
        <Image
          src={img}
          alt={`Award ${index + 1}`}
          width={220}
          height={260}
          className="award-image"
        />
      </div>
    ))}
  </div>

</div>

</div>

          <div className="certificate-wrapper">
            <div className="certificate-grid">
              {/* ================= SEDEX ================= */}
              <div className="certificate-item">
                <Image
                  src="/awards/1.png"
                  alt="SEDEX SMETA"
                  width={340}
                  height={90}
                  style={{
                    width: "auto",
                    height: "80px",
                    objectFit: "contain",
                    marginBottom: "36px",
                  }}
                />

                <h3
                  style={{
                    margin: "0 0 18px",
                    fontSize: "20px",
                    fontWeight: 600,
                    lineHeight: "1.35",
                    color: "#111",
                  }}
                >
                  SEDEX SMETA Audited
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "15px",
                    lineHeight: "1.85",
                    color: "#444",
                    maxWidth: "480px",
                  }}
                >
                  SMETA (Sedex Members Ethical Trade Audit) is one of the
                  world's most widely recognized ethical audit methodologies,
                  helping businesses demonstrate their commitment to responsible
                  and ethical manufacturing practices.
                </p>
              </div>

              {/* ================= GOTS ================= */}
              <div className="certificate-item">
                <Image
                  src="/awards/2.png"
                  alt="GOTS"
                  width={120}
                  height={90}
                  style={{
                    width: "auto",
                    height: "80px",
                    objectFit: "contain",
                    marginBottom: "36px",
                  }}
                />

                <h3
                  style={{
                    margin: "0 0 18px",
                    fontSize: "20px",
                    fontWeight: 600,
                    lineHeight: "1.35",
                    color: "#111",
                  }}
                >
                  GOTS Certified
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "15px",
                    lineHeight: "1.85",
                    color: "#444",
                    maxWidth: "480px",
                  }}
                >
                  Global Organic Textile Standard (GOTS) certification reflects
                  our commitment to responsible textile manufacturing and
                  environmentally conscious production practices.
                </p>
              </div>
            </div>

            <div className="bottom-border"></div>
            
          </div>
        </div>

        <style jsx>{`
          .awards-page {
            background: #fffefb;
            padding: 80px 0;
          }

          .container {
            max-width: 1400px;
            margin: auto;
            padding: 0 32px;
          }

          /* ================= HERO ================= */
          .hero-top {
            margin-bottom: 60px;
          }

          .hero {
            display: grid;
            grid-template-columns: 360px 1fr;
            gap: 100px;
            align-items: start;
          }

          .hero-left h1 {
            margin: 0;
            font-size: 32px;
            line-height: 1.68;
            font-weight: 600;
            color: #111;
          }

          .hero-right {
            max-width: 790px;
          }

          .hero-right p {
            margin: 0 0 22px;
            font-size: 15px;
            line-height: 1.9;
            color: #4a4a4a;
          }

          .hero-right p:last-child {
            margin-bottom: 0;
          }

          /* ================= SECOND ROW ================= */
          .intro-row {
            display: grid;
            grid-template-columns: 360px 1fr;
            gap: 100px;
            align-items: start;
            margin-bottom: 90px;
          }

          .intro-left h2 {
            margin: 0;
            font-size: 30px;
            line-height: 1.55;
            font-weight: 520;
            color: #111;
          }

          .intro-right {
            max-width: 790px;
          }

          .intro-right p {
            margin: 0;
            font-size: 15px;
            line-height: 1.9;
            color: #4a4a4a;
          }

          /* ================= CERTIFICATES ================= */
          .certificate-wrapper {
            margin-top: 80px;
          }

          .certificate-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 90px;
            row-gap: 50px;
            align-items: start;
          }

          .certificate-item {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding: 0;
          }

          .bottom-border {
            width: 100%;
            margin-top: 90px;
            border-bottom: 1px solid #d9d9d9;
          }
            .award-slider{
  width:100%;
  overflow:hidden;
  position:relative;
  margin-top:50px;
}

.award-track{
  display:flex;
  align-items:center;
  gap:30px;
  width:max-content;
  animation:awardScroll 35s linear infinite;
}

.award-slider:hover .award-track{
  animation-play-state:paused;
}

.award-card{
  flex:0 0 auto;
}

.award-image{
  width:170px;
  height:220px;
  object-fit:contain;
  display:block;
}
  .awards-section{
  margin:90px 0;
}

.award-heading{
  text-align:center;
  max-width:850px;
  margin:0 auto 50px;
}

.award-subtitle{
  display:inline-block;
  font-size:14px;
  font-weight:700;
  letter-spacing:5px;
  color:#649933;
  text-transform:uppercase;
  margin-bottom:18px;
}

.award-title{
  margin:0;
  font-size:28px;
  font-weight:500;
  line-height:1.2;
  color:#111;
}

.award-description{
  margin:22px auto 0;
  max-width:760px;
  font-size:15px;
  line-height:1.9;
  color:#555;
}
@keyframes awardScroll{

  from{
    transform:translateX(0);
  }

  to{
    transform:translateX(-50%);
  }

}
  @media(max-width:992px){

.award-track{
gap:22px;
}

.award-image{
width:150px;
height:200px;
}

}

@media(max-width:768px){

.award-track{
gap:18px;
animation-duration:22s;
}

.award-image{
width:115px;
height:150px;
}

}

@media(max-width:480px){

.award-track{
gap:14px;
}

.award-image{
width:95px;
height:130px;
}

}
          /* ================= RESPONSIVE ================= */
          @media (max-width: 992px) {
            .certificate-grid {
              grid-template-columns: 1fr;
              row-gap: 60px;
            }
          }

          @media (max-width: 768px) {
            .certificate-wrapper {
              margin-top: 60px;
            }

            .certificate-grid {
              row-gap: 50px;
            }

            .bottom-border {
              margin-top: 60px;
            }
          }

          @media (max-width: 480px) {
            .bottom-border {
              margin-top: 40px;
            }
          }

          /* ================= 1200 ================= */
          @media (max-width: 1200px) {
            .container {
              padding: 0 24px;
            }

            .hero,
            .intro-row {
              grid-template-columns: 320px 1fr;
              gap: 70px;
            }
          }

          /* ================= 992 ================= */
          @media (max-width: 992px) {
            .hero,
            .intro-row {
              grid-template-columns: 1fr;
              gap: 30px;
            }

            .hero-right,
            .intro-right {
              max-width: 100%;
            }
          }

          /* ================= 768 ================= */
          @media (max-width: 768px) {
            .awards-page {
              padding: 60px 0;
            }

            .container {
              padding: 0 18px;
            }

            .hero-top,
            .intro-row {
              margin-bottom: 60px;
            }

            .hero-left h1 {
              font-size: 34px;
            }

            .intro-left h2 {
              font-size: 30px;
            }

            .hero-right p,
            .intro-right p {
              font-size: 14px;
              line-height: 1.8;
            }
          }

          /* ================= 480 ================= */
          @media (max-width: 480px) {
            .container {
              padding: 0 16px;
            }

            .hero-left h1 {
              font-size: 28px;
            }

            .intro-left h2 {
              font-size: 26px;
            }

            .hero-right p,
            .intro-right p {
              font-size: 13px;
              line-height: 1.8;
            }
          }
        `}</style>
      </div>
    </section>
  );
}