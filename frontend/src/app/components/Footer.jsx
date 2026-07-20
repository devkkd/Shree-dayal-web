"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn,FaPinterest  } from "react-icons/fa";
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const collections = [
  { label: "Dresses", href: "/ourProduct/dresses" },
  { label: "Blouses", href: "/ourProduct/shirts" },
  { label: "Skirts", href: "/ourProduct/skirts" },
  { label: "Trousers", href: "/ourProduct/trousers" },
  { label: "Kaftan", href: "/ourProduct/kaftans" },
  { label: "Shorts", href: "/ourProduct/shorts" },
  { label: "Shirts", href: "/ourProduct/shirts" },
  { label: "Cover-Ups", href: "/ourProduct/kaftans" },
  { label: "Co-ord Sets", href: "/ourProduct/co-ords" },
  { label: "Rompers", href: "/ourProduct/rompers" },
  { label: "Jump Suits", href: "/ourProduct/rompers" },
  // { label: "Ponchos", href: "/ourProduct" },
];

export default function Footer() {
  return (
    <footer className={`footer ${plusJakarta.className}`}>
      
      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-grid">

            <div>
              <p className="small-title">STAY CONNECTED</p>

              <h2 className="newsletter-heading ">
                Trade Updates & Collection
                <br />
                Launches
              </h2>
            </div>

            <div className="newsletter-right">
              <p className="newsletter-text">
                Receive early access to new collections, export-ready
                catalogs, fair participation details, and production
                insights. Designed for buyers, retailers, and sourcing
                partners delivered once a month.
              </p>

              <div className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                />

                <button>
                  Subscribe Now →
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Footer Main */}
      <section className="footer-main">
        <div className="container">

          <div className="footer-grid">

            {/* Logo Column */}
            <div className="brand-col">

              <Image
                src="/headerlogo.png"
                alt="Shree Dayal"
                width={240}
                height={80}
                className="footer-logo"
              />

              <h4>Shree Dayal Fashions LLP</h4>

              <p>
                YOUR TRUSTED SOURCING PARTNER FOR PREMIUM
                WOMEN'S READYMADE GARMENTS,
                MANUFACTURED AT THE HEART OF INDIA'S
                FASHION CAPITAL,<br/>
                <span> JAIPUR. SINCE 1993.</span>
              </p>

            </div>

        {/* ================= Desktop ================= */}

<div className="desktop-footer-column">

  <h5>OUR COLLECTION</h5>

  <ul>
    {collections.map((item) => (
      <li key={item.label}>
        <Link href={item.href}>{item.label}</Link>
      </li>
    ))}
  </ul>

</div>

<div className="desktop-footer-column">

  <h5>QUICK LINKS</h5>

  <ul>
    <li><Link href="/about">About Us</Link></li>
    <li><Link href="/process">Our Process</Link></li>
    <li><Link href="/techniques">Our Craft Techniques</Link></li>
    <li><Link href="#">Request a Quote</Link></li>
    <li><Link href="/contact">Contact Us</Link></li>
    <li><Link href="/faq">FAQ's</Link></li>
    <li><Link href="#">Terms of Service</Link></li>
    <li><Link href="#">Privacy Policy</Link></li>
  </ul>

</div>

<div className="desktop-footer-column">

  <h5>FOLLOW US</h5>

  <div className="social-links">

    <a href="https://www.instagram.com/shreedayalfashionsllp" className="social-row">
      <FaInstagram />
      <span>Instagram</span>
    </a>

    <a href="https://www.facebook.com/profile.php?id=61592208837358" className="social-row">
      <FaFacebookF />
      <span>Facebook</span>
    </a>

    <a href="https://www.youtube.com/@shreedayalfashionsllp" className="social-row">
      <FaYoutube />
      <span>YouTube</span>
    </a>
    <a
  href="https://www.pinterest.com/shreedayalfashions"
  target="_blank"
  rel="noopener noreferrer"
  className="social-row"
>
  <FaPinterest  />
  <span>Pinterest </span>
</a>
    

  </div>

</div>

<div className="desktop-footer-column">

  <h5>CONTACT</h5>

  <p className="address">
    Shree Dayal Fashions LLP
    <br />
    G1/94, Tonk Road,
    <br />
     RIICO Sitapura Industrial Area,
    <br />
    Jaipur, Rajasthan 302022
  </p>

  <p className="contact">
    Call :+91-9314634747
  </p>

  <p className="contact">
    Email :
    info@shreedayalfashionsllp.com
  </p>

</div>

{/* ================= Mobile ================= */}

<div className="mobile-footer">

  {/* COLLECTION */}

  <details>

    <summary>OUR COLLECTION</summary>

    <ul>
      {collections.map((item) => (
        <li key={item.label}>
          <Link href={item.href}>{item.label}</Link>
        </li>
      ))}
    </ul>

  </details>

  {/* QUICK */}

  <details>

    <summary>QUICK LINKS</summary>

    <ul>

      <li><Link href="/about">About Us</Link></li>

      <li><Link href="/process">Our Process</Link></li>

      <li><Link href="/techniques">Our Craft Techniques</Link></li>

      <li><Link href="/enquiry">Request a Quote</Link></li>

      <li><Link href="/contact">Contact Us</Link></li>

      <li><Link href="/faq">FAQ's</Link></li>

      {/* <li><Link href="#">Terms of Service</Link></li>

      <li><Link href="#">Privacy Policy</Link></li> */}

    </ul>

  </details>

  {/* SOCIAL */}

  <details>

    <summary>FOLLOW US</summary>

    <div className="social-links">

      <a href="#" className="social-row">

        <FaInstagram />

        <span>Instagram</span>

      </a>

      <a href="#" className="social-row">

        <FaFacebookF />

        <span>Facebook</span>

      </a>

      <a href="#" className="social-row">

        <FaYoutube />

        <span>YouTube</span>

      </a>
      <a
  href="https://www.linkedin.com/company/YOUR-LINKEDIN-PAGE"
  target="_blank"
  rel="noopener noreferrer"
  className="social-row"
>
  <FaLinkedinIn />
  <span>LinkedIn</span>
</a>

    </div>

  </details>

  {/* CONTACT */}

  <details>

    <summary>CONTACT</summary>

    <p className="address">

      Shree Dayal Fashions LLP

      <br />

      G1/94, Tonk Road ,RIICO

      <br />

      Sitapura Industrial Area

      <br />

      Jaipur Rajasthan 302022

    </p>

    <p className="contact">

      Call :+91 9314634747

    </p>

    <p className="contact">

      Email :

      info@shreedayalfashionsllp.com

    </p>

  </details>

</div>

          </div>

        </div>
      </section>

      <div className="divider" />

      {/* Bottom */}
      <section className="footer-bottom-a">
        <div className="container bottom-row">

          <p>
            © 2026 Shree Dayal Fashions LLP.
            All Rights Reserved.
          </p>

          <p className="font-bold">
  Certifications Fair Trade  • SEDEX
</p>

<p>
  Crafted by :{" "}
  <a
    href="https://www.kontentkraftdigital.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="kkd-link"
  >
    <strong>Kontent Kraft Digital</strong>
  </a>
</p>

        </div>
        {/* Footer Banner Image */}

      </section>  
      <div className="footer-banner">
  <Image
    src="/footerlogo.png"
    alt="Footer Banner"
    width={1540}
    height={200}
    className="footer-banner-img"
  />
</div>
          <style jsx>{`
        .footer{
          background:#FFFEFB;
          color:#111;
          
        }

        .container{
          max-width:1400px;
          margin:auto;
          padding:0 32px;
        }

        .divider{
          height:1px;
          background:#e5e5df;
        }

        /* Newsletter */

        .newsletter{
           padding-top:70px;
  padding-bottom:60px;
        }

        .newsletter-grid{
          display:grid;
          grid-template-columns:420px 1fr;
          gap:130px;
          align-items:start;
        }

        .small-title{
          font-size:13px;
          letter-spacing:.08em;
          margin-bottom:24px;
        }

        .newsletter-heading{
          font-size:30px;
           white-space: nowrap;
          line-height:1.15;
          font-weight:700;
        }

        .newsletter-text{
          line-height:1.8;
          font-size: 14px;
          margin-bottom:28px;
        }

        .newsletter-form{
          display:flex;
          gap:40px;
          
          align-items:center;
        }

        .newsletter-form input{
          flex:1;
          height:48px;
          border:1px solid #d8d8d2;
          border-radius:999px;
          padding:0 24px;
          outline:none;
          font-size:14px;
        }

        .newsletter-form button{
          height:48px;
          padding:0 34px;
          border:none;
          border-radius:999px;
          background:#649933;
          color:#fff;
          cursor:pointer;
          font-weight:600;
        }

        /* Footer */

        .footer-main{
          padding-top:80px;
  padding-bottom:20px;
        }

        .footer-grid{
          display:grid;
          grid-template-columns:
          320px
          1fr
          1fr
          1fr
          320px;
          gap:40px;
          align-items:start;
        }

        .footer-logo{
          width:240px;
          height:auto;
          margin-bottom:20px;
        }

.brand-col h4{
  font-size: 14px;
  font-weight: 700;
  margin-top: 22px;
}
        

        .brand-col p{
          font-size:11px;
          line-height:1.8;
          color:#0E0E0E;
        }

        .brand-col span{
          color:black;
          font-weight:700;
        }

        h5{
          font-size:12px;
          font-weight:700;
          margin-bottom:5px;
        }

        ul{
          list-style:none;
          padding:0;
          margin:0;
        }

        li{
          margin-bottom:2px;
        }
         

        li a{
          text-decoration:none;
          color: black;
          font-size:8px;
        }

        li a:hover{
          color:#649933;
        }
         .footer-grid ul:not(.social-links) li,
.footer-grid ul:not(.social-links) li a{
  font-size:13px;
}
.social-links{
  display:flex;
  flex-direction:column;
  gap:8px;
}

.social-row{
  display:flex !important;
  flex-direction:row !important;
  align-items:center !important;
  gap:6px !important;
  text-decoration:none;
  color:black;
  width:max-content;
   font-size:13px !important;
}

.social-row svg{
  width:14px;
  height:14px;
  flex-shrink:0;
}

.social-row span{
  display:inline-block;
}

        .address,
        .contact{
          font-size:13px;
          line-height:1.8;
          color: black;
        }

        .contact{
          margin-top:16px;
        }

        /* Bottom */

        .footer-bottom-a{
  padding:20px 0;
 
}

        .bottom-row{
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:20px;
          flex-wrap:wrap;
        }

        .bottom-row p{
          font-size:12px;
       
          color:black;
        }
.footer-banner{
  width:100%;
  overflow:hidden;
  border-top:1px solid #d9d9d9;
  padding-top:40px;
}

.footer-banner-img{
  width:100%;
  height:180px;
  object-fit:cover;
  display:block;
}
  .desktop-footer-column{
display:block;
}

.mobile-footer{
display:none;
}
.kkd-link{
  color:#111;
  font-weight:700;
  text-decoration:none;
  transition:all .3s ease;
}

.kkd-link:hover{
  color:#649933;
  text-decoration:underline;
}

        /* ── 1280px ── */
        @media (max-width:1280px){
          .newsletter-grid{
            gap:60px;
          }
          .footer-grid{
            grid-template-columns:240px 1fr 1fr 1fr 240px;
            gap:28px;
          }
        }

        /* ── Tablet 1024px ── */
        @media (max-width:1024px){

          .newsletter-grid{
            grid-template-columns:1fr;
            gap:40px;
          }

          .newsletter-heading{
            white-space:normal;
          }

          .footer-grid{
            grid-template-columns:1fr 1fr;
          }

          .brand-col{
            grid-column:1/-1;
          }
        }

        /* ── Mobile 768px ── */
        @media (max-width:768px){

          .container{
            padding:0 20px;
          }

          .newsletter{
            padding:50px 0;
          }

          .newsletter-heading{
            font-size:34px;
          }

          .newsletter-form{
            flex-direction:column;
          }

 .newsletter-form input{
    height:55px !important;
    min-height:55px;
    width:100%;
    box-sizing:border-box;
  }
          .newsletter-form button{
            width:100%;
             height:55px !important;
    min-height:55px;
          }

          .footer-grid{
            grid-template-columns:1fr;
            gap:32px;
          }

          .footer-logo{
            width:180px;
          }

          .bottom-row{
            flex-direction:column;
            align-items:flex-start;
          }
            .footer-banner-img{
    height:90px;
  }
.desktop-footer-column{
display:none;
}

.mobile-footer{
display:block;
width:100%;
}

.mobile-footer details{
  border-bottom:1px solid #e5e5e5;
  padding:18px 0;
}

.mobile-footer details:last-child{
  border-bottom:none;
  padding-bottom:0;
  margin-bottom:0;
}

.mobile-footer summary{

list-style:none;

cursor:pointer;

font-size:14px;

font-weight:700;

display:flex;

justify-content:space-between;

align-items:center;

}

.mobile-footer summary::-webkit-details-marker{

display:none;

}

.mobile-footer summary::after{

content:"+";

font-size:20px;

font-weight:600;

transition:.3s;

}

.mobile-footer details[open] summary::after{

content:"−";

}

.mobile-footer ul{

margin-top:18px;

padding-left:0;

}

.mobile-footer li{

margin-bottom:12px;

}

.mobile-footer .social-links{

margin-top:18px;

display:flex;

flex-direction:column;

gap:14px;

}

.mobile-footer .address{

margin-top:18px;

}

.mobile-footer .contact{
  margin-top:10px;
  margin-bottom:0;
}

.mobile-footer details:last-child .contact:last-child{
  margin-bottom:0 !important;
}

.mobile-footer details:last-child .address{
  margin-bottom:10px;
}
        }

        /* ── Mobile 480px ── */
        @media (max-width:480px){
          .newsletter-heading{
            font-size:26px;
          }
          .container{
            padding:0 16px;
          }
          .footer-banner-img{
            height:60px;
          }
        }
      `}</style>
    </footer>
  );
}