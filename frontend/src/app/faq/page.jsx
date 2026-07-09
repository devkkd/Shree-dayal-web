"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const faqData = {
  general: [
    {
      question: "Q1. What type of products does Shree Dayal Fashions LLP manufacture?",
      answer:
        "Shree Dayal Fashions LLP specialises in women's readymade garments including dresses (kaftan dresses, half-sleeve dresses), ladies tops (full-sleeve jeans tops), salwar kameez, women's shorts, and blouses. We also manufacture kids readymade garments. Our full product range is available in our Digital Catalogue.",
    },
    {
      question: "Q2. Is Shree Dayal Fashions LLP an exporter?",
      answer:
        "Yes. We are registered exporters of readymade garments and supply to wholesale buyers, importers, distributors, and retailers across international markets. We handle export documentation and comply with standard international trade requirements.",
    },
    {
      question: "Q3. Where are you located?",
      answer:
        "Our manufacturing facility is located at G-1/94, Rico Industrial Area, Sitapura, Jaipur - 302022, Rajasthan, India, one of India's most important textile and garment manufacturing zones.",
    },
  ],

  ordering: [
    {
      question: "Q4. What is your Minimum Order Quantity (MOQ)?",
      answer:
        "MOQ varies by product and style. Please submit a Price Quote Request specifying your required products and quantities, and our team will advise your MOQ, pricing, and lead times.",
    },
    {
      question: "Q5. Do you display prices on the website?",
      answer:
        "No. As a B2B wholesale and export business, prices are provided upon verified enquiry only and are based on order volume, product specifications, and destination country. Please use our Request a Price Quote form.",
    },
    {
      question: "Q6. What payment methods do you accept?",
      answer:
        "We accept Net Banking, Cheque, and Demand Draft. For export orders, payment terms (advance, LC, etc.) are discussed and agreed upon during the quotation process.",
    },
  ],

  production: [
    {
      question:
        "Q7. Can you manufacture custom designs or private label garments?",
      answer:
        "Yes. We offer custom production services including specific colour ways, print designs, cut & stitch modifications, size grading, and private label / branding on garments for large orders. Please mention your customisation requirements in your enquiry.",
    },
    {
      question: "Q8. What is the typical lead time for an order?",
      answer:
        "Lead times depend on order size, product complexity, and seasonal production schedules. Standard lead times are discussed and confirmed during the quotation process. We recommend enquiring at least 6–8 weeks in advance for large export orders.",
    },
    {
      question: "Q9. Do you provide samples before a full order?",
      answer:
        "Sample availability and cost are discussed on a case-by-case basis. Please contact us to discuss your sampling requirements.",
    },
  ],

  shipping: [
    {
      question: "Q10. Which countries do you export to?",
      answer:
        "We export to buyers worldwide. Our products have been supplied to markets across South Asia, the Middle East, Europe, North America, and Southeast Asia. If you have a specific destination in mind, please mention it in your enquiry.",
    },
    {
      question: "Q11. What shipping terms do you offer?",
      answer:
        "We offer FOB (Free On Board) Jaipur/India as standard. CIF and other Incoterms can be discussed depending on order size and buyer requirements. We coordinate with reliable freight partners for timely shipment.",
    },
    {
      question: "Q12. Do you assist with customs documentation?",
      answer:
        "Yes. We provide all standard export documentation including commercial invoices, packing lists, certificates of origin, and other documents required for customs clearance in the importing country.",
    },
  ],

  contact: [
    {
      question: "Q13. How do I get started?",
      answer:
        "Simply browse our product collection, then submit a Price Quote Request with the products you are interested in and your required quantity. Our export team will contact you within 24–48 business hours. You can also download our Digital Catalogue to review our full range offline.",
    },
    {
      question: "Q14. Can I visit your factory?",
      answer:
        "Factory visits can be arranged by appointment for serious buyers. Please contact Mr. Mukesh Sharma in advance to schedule a visit.",
    },
  ],
};

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [openIndex, setOpenIndex] = useState(0);

  const currentFaq = faqData[activeTab];

  return (
    <section className={plusJakarta.className}>
      <div
        className="faq-page"
        style={{
          background: "#FFFEFB",
          minHeight: "10vh",
          paddingTop: "60px",
          paddingBottom: "30px",
          width: "100%",
        }}
      >
        <div className="container">
          <div className="top-border"></div>

          {/* ================= HERO ================= */}
          <div className="hero">
            <div className="hero-left">
              <span
                style={{
                  display: "block",
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#649933",
                  marginBottom: "40px",
                }}
              >
                FAQ'S
              </span>

              <h1>
                Frequently Asked
                <br />
                Questions
              </h1>

              {/* ================= SIDEBAR IN BOX ================= */}
              <div className="faq-sidebar-box">
                <button
                  className={activeTab === "general" ? "active" : ""}
                  onClick={() => {
                    setActiveTab("general");
                    setOpenIndex(0);
                  }}
                >
                  General
                </button>

                <button
                  className={activeTab === "ordering" ? "active" : ""}
                  onClick={() => {
                    setActiveTab("ordering");
                    setOpenIndex(0);
                  }}
                >
                  Ordering & Pricing
                </button>

                <button
                  className={activeTab === "production" ? "active" : ""}
                  onClick={() => {
                    setActiveTab("production");
                    setOpenIndex(0);
                  }}
                >
                  Production & Customisation
                </button>

                <button
                  className={activeTab === "shipping" ? "active" : ""}
                  onClick={() => {
                    setActiveTab("shipping");
                    setOpenIndex(0);
                  }}
                >
                  Shipping & Export
                </button>

                <button
                  className={activeTab === "contact" ? "active" : ""}
                  onClick={() => {
                    setActiveTab("contact");
                    setOpenIndex(0);
                  }}
                >
                  Contact & Communication
                </button>
              </div>
            </div>

            {/* ================= CONTENT ================= */}
            <div className="hero-right">
              <div className="faq-content">
                <h2>
                  {activeTab === "general" && "General"}
                  {activeTab === "ordering" && "Ordering & Pricing"}
                  {activeTab === "production" && "Production & Customisation"}
                  {activeTab === "shipping" && "Shipping & Export"}
                  {activeTab === "contact" && "Contact & Communication"}
                </h2>

                {currentFaq.map((item, index) => (
                  <div key={index} className="faq-item">
                    <button
                      className="faq-question"
                      onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    >
                      <span>{item.question}</span>

                      <div
                        className={`faq-icon ${openIndex === index ? "open" : ""}`}
                      >
                        ▼
                      </div>
                    </button>

                    {openIndex === index && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bottom-border"></div>

          <style jsx>{`
            .faq-page {
              width: 100%;
            }

            .container {
              max-width: 1400px;
              margin: auto;
              padding: 0 32px;
            }

            /* ================= HERO ================= */
            .hero {
              display: grid;
              grid-template-columns: 260px 1fr;
              gap: 70px;
              align-items: start;
            }

            .hero-left h1 {
              margin: 0 0 40px;
              font-size: 30px;
              font-weight: 600;
              line-height: 1.25;
              color: #111;
            }

            /* ================= SIDEBAR BOX ================= */
            .faq-sidebar-box {
              display: flex;
              flex-direction: column;
              gap: 12px;
              padding: 20px;
              background: #FFFEFB;
            
            }

            .faq-sidebar-box button {
              width: 100%;
              height: 42px;
              padding: 0 18px;
              background: #FFFEFB;
              border: 1px solid #d8d8d8;
              border-radius: 14px;
              font-size: 12px;
              font-weight: 600;
              text-align: left;
              cursor: pointer;
              transition: 0.3s;
              color: #111;
            }

            .faq-sidebar-box button.active {
              background: #649933;
              color: #fff;
              border-color: #649933;
            }

            /* ================= CONTENT ================= */
            .faq-content h2 {
              margin: 0 0 34px;
              font-size: 22px;
              font-weight: 600;
              line-height: 1.3;
              color: #111;
            }

            /* ================= FAQ ITEMS ================= */
            .faq-item {
              border-top: 1px solid #d9d9d9;
            }

            .faq-item:last-child {
              border-bottom: 1px solid #d9d9d9;
            }

            .faq-question {
              width: 100%;
              padding: 26px 0;
              display: flex;
              justify-content: space-between;
              align-items: center;
              background: none;
              border: none;
              cursor: pointer;
              text-align: left;
            }

            .faq-question span {
              font-size: 17px;
              font-weight: 600;
              line-height: 1.5;
              color: #0E0E0E;
              padding-right: 20px;
            }

            .faq-icon {
              font-size: 14px;
              color: #0E0E0E;
              transition: 0.3s;
              flex-shrink: 0;
            }

            .faq-icon.open {
              transform: rotate(180deg);
            }

            .faq-answer {
              padding: 0 0 28px;
              max-width: 900px;
              animation: fade 0.25s ease;
            }

            .faq-answer p {
              margin: 0;
              font-size: 15px;
              line-height: 1.9;
              color: #555;
              font-weight: 400;
            }

            @keyframes fade {
              from {
                opacity: 0;
                transform: translateY(-8px);
              }

              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            

            /* ================= 1200 ================= */
            @media (max-width: 1200px) {
              .container {
                padding: 0 24px;
              }

              .hero {
                grid-template-columns: 220px 1fr;
                gap: 50px;
              }
            }

            /* ================= 992 ================= */
            @media (max-width: 992px) {
              .hero {
                grid-template-columns: 1fr;
                gap: 40px;
              }

              .hero-left h1 {
                margin-bottom: 30px;
              }

              .faq-sidebar-box {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 14px;
                padding: 20px;
              }

              .faq-sidebar-box button {
                height: 48px;
                font-size: 14px;
              }

              .faq-content h2 {
                font-size: 28px;
                margin-bottom: 26px;
              }
            }

            /* ================= 768 ================= */
            @media (max-width: 768px) {
              .faq-page {
                padding: 60px 0 70px;
              }

              .container {
                padding: 0 18px;
              }

              .top-border {
                margin-bottom: 50px;
              }

              .hero-left h1 {
                font-size: 40px;
                line-height: 1.3;
              }

              .faq-sidebar-box {
                grid-template-columns: 1fr;
                gap: 10px;
                padding: 16px;
              }

              .faq-sidebar-box button {
                height: 46px;
                font-size: 14px;
              }

              .faq-content h2 {
                font-size: 24px;
              }

              .faq-question {
                padding: 22px 0;
              }

              .faq-question span {
                font-size: 16px;
                line-height: 1.5;
              }

              .faq-answer {
                padding-bottom: 24px;
              }

              .faq-answer p {
                font-size: 14px;
                line-height: 1.8;
              }

              .bottom-border {
                margin-top: 60px;
              }
            }

            /* ================= 480 ================= */
            @media (max-width: 480px) {
              .container {
                padding: 0 16px;
              }

              .hero-left h1 {
                font-size: 32px;
                margin-bottom: 24px;
              }

              .hero-left span {
                font-size: 15px !important;
                margin-bottom: 20px !important;
              }

              .faq-sidebar-box {
                grid-template-columns: 1fr;
                gap: 10px;
                padding: 14px;
              }

              .faq-sidebar-box button {
                height: 46px;
                padding: 0 16px;
                font-size: 13px;
                border-radius: 12px;
              }

              .faq-content h2 {
                font-size: 22px;
                margin-bottom: 20px;
              }

              .faq-question {
                padding: 18px 0;
              }

              .faq-question span {
                font-size: 15px;
                padding-right: 12px;
              }

              .faq-icon {
                font-size: 13px;
              }

              .faq-answer p {
                font-size: 13px;
                line-height: 1.75;
              }

              .bottom-border {
                margin-top: 40px;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}