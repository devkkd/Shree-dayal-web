"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { categories, products } from "../products";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function ProductListing() {
  const { category } = useParams();

  const categoryInfo = categories.find(
    (item) => item.slug === category
  );

  const filteredProducts = products.filter(
    (item) => item.category === category
  );

  const [addedProducts, setAddedProducts] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("enquiryProducts")) || [];
    setAddedProducts(items);
  }, []);

  const handleToggleEnquiry = (product) => {
    let items =
      JSON.parse(localStorage.getItem("enquiryProducts")) || [];

    const exists = items.find((item) => item.id === product.id);

    if (exists) {
      items = items.filter((item) => item.id !== product.id);
    } else {
      items.push(product);
    }

    localStorage.setItem(
      "enquiryProducts",
      JSON.stringify(items)
    );

    window.dispatchEvent(new Event("enquiryUpdated"));

    setAddedProducts(items);
  };

  if (!categoryInfo) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          fontWeight: "600",
        }}
      >
        Category Not Found
      </div>
    );
  }

  return (
    <section className={`products-section ${plusJakarta.className}`}>
      <div className="container">

        <div className="topbar">

          <div>
            <h2>{categoryInfo.title}</h2>
          </div>

          <div className="top-description">
            <p>{categoryInfo.description}</p>
          </div>

        </div>

        <div className="grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((item) => (
                              <div className="card" key={item.id}>

                <Link href={`/ourProduct/${item.category}/${item.slug}`}>
                  <div className="image-box">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="image"
                      sizes="(max-width:768px) 50vw, 20vw"
                    />
                  </div>
                </Link>

                <div className="content">

                  <h3>{item.name}</h3>

                  <p className="category">
                    {categoryInfo.title}
                  </p>

                  <button
                    onClick={() => handleToggleEnquiry(item)}
                    style={
                      addedProducts.some((p) => p.id === item.id)
                        ? {
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            width: "160px",
                            height: "42px",
                            marginTop: "16px",
                            background: "#E6FFCF",
                            color: "#000",
                            border: "none",
                            borderRadius: "999px",
                            cursor: "pointer",
                            fontSize: "13px",
                            fontWeight: "600",
                            whiteSpace: "nowrap",
                            transition: "0.3s",
                          }
                        : {
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "42px",
                            padding: "0 22px",
                            background: "#649933",
                            color: "#fff",
                            border: "none",
                            borderRadius: "999px",
                            cursor: "pointer",
                            fontSize: "13px",
                            fontWeight: "600",
                            marginTop: "16px",
                            whiteSpace: "nowrap",
                            transition: "0.3s",
                          }
                    }
                  >
                    {addedProducts.some((p) => p.id === item.id) ? (
                      <>
                        REMOVE

                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="black"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="M19 6l-1 14H6L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                        </svg>
                      </>
                    ) : (
                      "Add To Enquiry →"
                    )}
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "80px 0",
              }}
            >
              <h2>No Products Found</h2>
              <p>Please check back later.</p>
            </div>

          )}

        </div>

      </div>

      <style jsx>{`
              .products-section{
          background:#FFFEFB;
          padding:80px 0;
        }

        .container{
          max-width:1400px;
          margin:auto;
          padding:0 32px;
        }

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:flex-end;
          margin-bottom:50px;
          gap:20px;
        }

        .topbar h2{
          font-size:30px;
          font-weight:600;
          color:#0E0E0E;
          margin-bottom:8px;
        }

        .top-description{
          max-width:620px;
        }

        .top-description p{
          font-family:"Plus Jakarta Sans",sans-serif;
          font-size:14px;
          font-weight:300;
          line-height:1.8;
          color:#3A3A3A;
          text-align:left;
        }

        .grid{
          display:grid;
          grid-template-columns:repeat(6,minmax(0,1fr));
          gap:32px 18px;
        }

        .card{
          display:flex;
          flex-direction:column;
        }

        .image-box{
          position:relative;
          width:100%;
          aspect-ratio:.72;
          overflow:hidden;
          background:#f3f3f3;
        }

        .image{
          object-fit:cover;
          transition:.35s;
        }

        .card:hover .image{
          transform:scale(1.05);
        }

        .content{
          padding-top:18px;
        }

        .content h3{
          font-size:16px;
          font-weight:500;
          color:#0E0E0E;
          margin-bottom:6px;
          line-height:1.4;
        }

        .category{
          font-size:13px;
          color:#666;
          margin-bottom:8px;
        }

        @media(max-width:1400px){

          .grid{
            grid-template-columns:repeat(4,1fr);
          }

        }

        @media(max-width:1200px){

          .grid{
            grid-template-columns:repeat(4,1fr);
          }

        }

        @media(max-width:900px){

          .topbar{
            flex-direction:column;
            align-items:flex-start;
          }

          .grid{
            grid-template-columns:repeat(2,1fr);
          }

          .top-description{
            max-width:100%;
          }

          .top-description p{
            font-size:14px;
            line-height:1.7;
          }

        }

        @media(max-width:600px){

          .products-section{
            padding:60px 0;
          }

          .container{
            padding:0 20px;
          }

          .topbar h2{
            font-size:28px;
          }

          .grid{
            grid-template-columns:repeat(2,1fr);
            gap:24px 14px;
          }

          .content h3{
            font-size:14px;
          }

        }

      `}</style>
    </section>
  );
}