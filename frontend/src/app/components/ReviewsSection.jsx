"use client";

import { Star } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const reviews = [
  {
    name: "John Deo",
    text: `"We have been consistently impressed with Shree Dayal Fashions LLP's craftsmanship, fabric quality, and attention to detail. Their collections beautifully balance traditional techniques with contemporary designs, making them highly appealing in international markets.

The team is professional, responsive, and committed to timely deliveries without compromising quality."`,
  },
  {
    name: "Sarah Williams",
    text: `"The product quality exceeded expectations. Every collection showcased excellent finishing, premium fabrics, and export-ready standards. Communication throughout the process was seamless and highly professional."`,
  },
  {
    name: "Michael Brown",
    text: `"Working with Shree Dayal Fashions has been a wonderful experience. Their manufacturing capabilities, flexibility, and commitment to deadlines make them a reliable sourcing partner."`,
  },
  {
    name: "Emma Wilson",
    text: `"Outstanding craftsmanship and excellent customer support. Their team understands international buyer requirements and consistently delivers quality products."`,
  },
  {
    name: "David Lee",
    text: `"Their designs, production quality, and attention to detail are truly impressive. We highly recommend them to buyers looking for dependable manufacturing partners."`,
  },
];

export default function ReviewsSection() {
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className={`reviews-section ${plusJakarta.className}`} style={{ background: "#FFFEFB" }}>
      <div className="container">

        <h2 className="heading">
          What Our Partners Say
        </h2>

        <p className="subheading">
          Trusted by importers and wholesale buyers across Europe,
          the Middle East, North America, and Southeast Asia.
        </p>

        <div className="google-rating">
          <span className="awesome">Awesome!</span>

          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={24}
                fill="#649933"
                color="#649933"
              />
            ))}
          </div>

        <span
  style={{
    fontSize: "28px",
    fontWeight: "500",
    letterSpacing: "-0.5px",
    whiteSpace: "nowrap",
  }}
>
  <span style={{ color: "#4285F4" }}>G</span>
  <span style={{ color: "#EA4335" }}>o</span>
  <span style={{ color: "#FBBC05" }}>o</span>
  <span style={{ color: "#4285F4" }}>g</span>
  <span style={{ color: "#34A853" }}>l</span>
  <span style={{ color: "#EA4335" }}>e</span>
</span>
        </div>

        <div className="slider">
          <div className="track">

            {duplicatedReviews.map((review, index) => (
              <div className="card" key={index}>

                <div className="card-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={22}
                      fill="#649933"
                      color="#649933"
                    />
                  ))}
                </div>

                <p className="review-text">
                  {review.text}
                </p>

                <h4>{review.name}</h4>

              </div>
            ))}

          </div>
        </div>

      </div>

      <style jsx>{`
        .reviews-section {
          background: #FFFEFB;
          padding: 90px 0;
          overflow: hidden;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 32px;
        }

        .heading {
          text-align: center;
          font-size: 35px;
          font-weight: 600;
          color: #0E0E0E;
          margin-bottom: 24px;
        }

        .subheading {
          text-align: center;
          font-size: 17px;
          color: #2d2d2d;
          margin-bottom: 34px;
          line-height: 1.7;
        }

        .google-rating {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-bottom: 60px;
        }

        .awesome {
          font-size: 20px;
          font-weight: 600;
          color: #0E0E0E;
        }

        .stars {
          display: flex;
          gap: 6px;
        }

        

        .slider {
          overflow: hidden;
          width: 100%;
        }

        .track {
          display: flex;
          gap: 18px;
          width: max-content;
          animation: scroll 30s linear infinite;
        }

        .slider:hover .track {
          animation-play-state: paused;
        }

        .card {
          width: 300px;
          min-height: 340px;
          background: #FFFEFB;
          border: 1px solid #D9DDD0;
          border-radius: 18px;
          padding: 28px;
          flex-shrink: 0;
        }

        .card-stars {
          display: flex;
          gap: 4px;
          margin-bottom: 24px;
        }

        .review-text {
          font-size: 13px;
          line-height: 1.85;
          color: #2F2F2F;
          margin-bottom: 24px;
          white-space: pre-line;
        }

        .card h4 {
          font-size: 14px;
          font-weight: 700;
          color: #0E0E0E;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 1024px) {
          .heading {
            font-size: 35px;
          }

          .card {
            width: 280px;
            min-height: 350px;
          }
        }

        @media (max-width: 768px) {
          .reviews-section {
            padding: 70px 0;
          }

          .container {
            padding: 0 20px;
          }

          .heading {
            font-size: 25px;
          }

          .subheading {
            font-size: 14px;
          }

          .google-rating {
            flex-wrap: wrap;
          }

          .card {
            width: 250px;
            min-height: 300px;
          }

          .awesome {
            font-size: 20px;
          }

          .google {
            font-size: 20px;
          }
        }
      `}</style>
    </section>
  );
}