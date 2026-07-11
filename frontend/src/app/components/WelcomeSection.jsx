"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { motion } from "framer-motion";
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

function AnimatedText({ children, className, baseDelay = 0 }) {
  const words = children.split(" ");

  return (
    <p className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
   initial={{ color: "#8F8F8F" }}
animate={{ color: "#151515" }}
          transition={{
            duration: 0.35,
           delay: baseDelay + i * 0.05,
          }}
          style={{
            display: "inline-block",
            marginRight: "6px",
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
export default function WelcomeSection() {
  return (
    <section className={`welcome-section ${plusJakarta.className}`} style={{ background: "#FFFEFB" }}>
      <div className="container">

        <h2 className="heading">
          Welcome to Shree Dayal Fashions LLP
        </h2>

        <div className="content-wrap">

     <div className="primary-wrapper">
  <AnimatedText
    className="primary-text"
    baseDelay={0}
  >
    Your trusted sourcing partner for premium women’s readymade garments,
    manufactured at the heart of India’s fashion capital, Jaipur.
    Since our establishment in 1993, we have built a reputation as a leading
    manufacturer, wholesaler, and exporter of ladies fashion wear, serving
    wholesale importers, distributors, and retail buyers across the globe from
    our 50,000 sq ft state of the art factory in Sitapura’s RIICO Industrial Area.
  </AnimatedText>
</div>

<div className="secondary-wrapper">
  <AnimatedText
    className="secondary-text"
    baseDelay={5}
  >
    With a monthly production capacity of 60,000 pieces per month and over three
    decades of manufacturing excellence under the leadership of our Chairman,
    Mr. Sitaram Sharma, we combine the timeless craft traditions of Jaipur with
    modern production technology to deliver export-quality garments at
    competitive wholesale prices.
  </AnimatedText>
</div>

        </div>
      </div>

      <style jsx>{`
        .welcome-section {
          padding: 80px 20px;
          background: #FFFEFB;
        }

        .container {
          max-width: 1180px;
          margin: 0 auto;
          text-align: center;
        }

        .heading {
          font-size: 32px;
          font-weight: 600;
          line-height: 1.2;
          color: #649933;
           margin-bottom: 30px;
        }

        .content-wrap {
          max-width: 1080px;
          margin: 0 auto;
        }

        .primary-text {
          font-size: 18px;
          line-height: 1.75;
          font-weight: 600;
          color: #0e0e0e;
          margin-bottom: 42px;
          display:block;
        }

        .secondary-text {
          font-size: 18px;
          line-height: 1.75;
          font-weight: 500;
          color: #bcc1ae;
          display:block;
        }
          .primary-wrapper{
  margin-bottom:60px;
}

.secondary-wrapper{
  margin-bottom:0;
}

        /* Laptop */
        @media (max-width: 1200px) {
          .heading {
            font-size: 38px;
          }

          .primary-text,
          .secondary-text {
            font-size: 18px;
          }
        }

        /* Tablet */
        @media (max-width: 991px) {
          .welcome-section {
            padding: 70px 24px;
          }

          .heading {
            font-size: 32px;
            margin-bottom: 30px;
          }

          .primary-text,
          .secondary-text {
            font-size: 17px;
            line-height: 1.7;
          }

          
        }

        /* Mobile */
        @media (max-width: 768px) {
          .welcome-section {
            padding: 60px 20px;
          }

          .heading {
            font-size: 28px;
            margin-bottom: 24px;
          }

          .primary-text {
            font-size: 15px;
            line-height: 1.8;
            margin-bottom: 28px;
          }

          .secondary-text {
            font-size: 15px;
            line-height: 1.8;
          }
            .primary-wrapper{
  margin-bottom:40px;
}
  .primary-text,
.secondary-text{
  text-align:justify;
  text-align-last:center;
}
  .primary-text,
.secondary-text{
  text-align:justify;
}
        }

        /* Small Mobile */
        @media (max-width: 480px) {
          .heading {
            font-size: 24px;
          }

          .primary-text,
          .secondary-text {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}