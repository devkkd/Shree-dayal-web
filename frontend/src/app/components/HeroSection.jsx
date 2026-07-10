"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const banners = [
  {
    desktop: "/home/hero1.png",
    mobile: "/home/hero6.png",
  },
  {
    desktop: "/home/hero2.png",
    mobile: "/home/hero5.png",
  },
  {
    desktop: "/home/hero3.png",
    mobile: "/home/hero7.png",
  },
  {
    desktop: "/home/hero9.png",
    mobile: "/home/hero10.png",
  },
];
export default function HeroSection() {
  const [current, setCurrent] = useState(0);
const [isMobile, setIsMobile] = useState(false);
  const nextSlide = () => {
  setCurrent((prev) => (prev + 1) % banners.length);
};
const prevSlide = () => {
  setCurrent((prev) =>
    prev === 0 ? banners.length - 1 : prev - 1
  );
};
useEffect(() => {
  const checkScreen = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  checkScreen();
  window.addEventListener("resize", checkScreen);

  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, 5000);

  return () => {
    clearInterval(interval);
    window.removeEventListener("resize", checkScreen);
  };
}, []);
  return (
    <section className={`hero ${plusJakarta.className}`}>
      <div className="hero-wrapper">

        {/* Background Image */}
<Image
  src={isMobile ? banners[current].mobile : banners[current].desktop}
  alt="Banner"
  fill
  priority
  sizes="100vw"
  className="hero-image"
/>
        {/* Content */}
        <div className="hero-content">
{/* 
          <h1>
            Crafting Elegance for
            <br />
            the World
          </h1>

          <p>
            Premium Women’s Fashion from Jaipur, India
          </p> */}

       {/* <Link
  href="/ourProduct"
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
  ENQUIRE NOW →
</Link> */}

        </div>

        {/* Left Arrow */}
      <button
className="arrow left-arrow"
onClick={prevSlide}
>
          <ChevronLeft size={22} />
        </button>

        {/* Right Arrow */}
        <button
className="arrow right-arrow"
onClick={nextSlide}
>
          <ChevronRight size={22} />
        </button>
        <div className="dots">
  {banners.map((_, index) => (
    <span
      key={index}
      className={current === index ? "dot active" : "dot"}
      onClick={() => setCurrent(index)}
    />
  ))}
</div>

      </div>

      <style jsx>{`
        .hero {
          width: 100%;
          background: #fff;
        }

        .hero-wrapper {
          position: relative;
          width: 100%;
          height:650px;
          overflow: hidden;
        }

       .hero-image{
object-fit:cover;
object-position:center;
animation:fade .6s ease;
}

@keyframes fade{

from{
opacity:0;
}

to{
opacity:1;
}

}
  
.hero-wrapper{
position:relative;
overflow:hidden;
}
.hero-content{
z-index:2;
}
.arrow{
z-index:3;
}
.dots{
z-index:3;
}



       .hero-content {
  position: absolute;
  left: 50%;
  bottom: 70px;
  transform: translateX(-50%);
  z-index: 2;
  width: 100%;
  max-width: 900px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

    .hero-content h1 {
  font-size: 35px;
  line-height: 1.55;
  font-weight: 700;
  color: #0E0E0E;
  margin-bottom: 18px;
}
.hero-content p {
  font-size: 18px;
  font-weight: 600;
  color: #0E0E0E;
  margin-bottom: 24px;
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

 .dots {
  position: absolute;
  bottom: 10px; /* 25px se kam kar do */
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 5;
}

.dot{
width:10px;
height:10px;
border-radius:50%;
background:white;
opacity:.4;
cursor:pointer;
transition:.3s;
}

.active{
width:28px;
border-radius:20px;
opacity:1;
}
        /* Laptop */
        @media (max-width: 1200px) {
          .hero-wrapper {
            height: 650px;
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
            height: 650px;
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
    height: 650px;
  }

  .hero-content {
    left: 50%;
    right: auto;
    bottom: 35px;
    transform: translateX(-50%);
    width: calc(100% - 32px);
    text-align: center;
    align-items: center;
    white-space: normal;
  }

  .hero-content h1 {
    font-size: 28px;
    margin-bottom: 12px;
    line-height: 1.35;
  }

  .hero-content p {
    font-size: 14px;
    margin-bottom: 18px;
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
    height: 550px;
  }

  .hero-content {
    bottom: 28px;
  }

  .hero-content h1 {
    font-size: 24px;
  }

  .hero-content p {
    font-size: 13px;
  }
}
      `}</style>
    </section>
  );
}