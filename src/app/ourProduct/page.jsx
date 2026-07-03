"use client";

import { useState, useEffect } from "react";

import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const products = [
  {
    id: 1,
    slug: "floral-summer-dress",
    image: "/25.png",
    name: "Floral Summer Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
  {
    id: 2,
    slug: "printed-cotton-dress",
    image: "/25.png",
    name: "Printed Cotton Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
  {
    id: 3,
    slug: "rayon-printed-dress",
    image: "/25.png",
    name: "Rayon Printed Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
  {
    id: 4,
    slug: "designer-maxi-dress",
    image: "/25.png",
    name: "Designer Maxi Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
  {
    id: 5,
    slug: "casual-printed-dress",
    image: "/25.png",
    name: "Casual Printed Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
  {
    id: 6,
    slug: "boho-dress",
    image: "/25.png",
    name: "Boho Dress",
    category: "Women's Dresses",
    price: "£4.90 each | MOQ: 10 pieces",
  },
];

export default function ProductListing() {
    const [addedProducts, setAddedProducts] = useState([]);

useEffect(() => {
  const items = JSON.parse(localStorage.getItem("enquiryProducts")) || [];
  setAddedProducts(items);
}, []);
const handleToggleEnquiry = (product) => {
  let items = JSON.parse(localStorage.getItem("enquiryProducts")) || [];

  const exists = items.find((item) => item.id === product.id);

  if (exists) {
    // Remove
    items = items.filter((item) => item.id !== product.id);
  } else {
    // Add
    items.push(product);
  }

  localStorage.setItem("enquiryProducts", JSON.stringify(items));
  window.dispatchEvent(new Event("enquiryUpdated"));
  setAddedProducts(items);
};
  return (
    <section className={`products-section ${plusJakarta.className}`}>
      <div className="container">

        <div className="topbar">

          <div>
            <h2> Dresses</h2>
            
          </div>

       <div className="top-description">
  <p>
    Flowing, versatile, and designed to move our dresses collection spans
    casual day dresses, maxi dresses, A-line dresses, and bohemian styles
    in an extensive palette of prints and solids. Available in half-sleeve,
    full-sleeve, sleeveless, and off-shoulder cuts.
  </p>
</div>

        </div>

        <div className="grid">

          {products.map((item) => (
            <div className="card" key={item.id}>

              <Link href={`/ourProduct/${item.slug}`}>
  <div className="image-box">
    <Image
      src={item.image}
      alt={item.name}
      fill
      className="image"
    />
  </div>
</Link>

              <div className="content">

                <h3>{item.name}</h3>

                <p className="category">{item.category}</p>

                <p className="price">{item.price}</p>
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
          color: "black",
          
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
          borderRadius: "999px",
          border: "none",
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
          ))}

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
          font-weight:100;
          color:#0E0E0E;
          margin-bottom:6px;
        }

        .category{
          font-size:13px;
          color:#666;
          margin-bottom:8px;
        }

        .price{
          font-size:13px;
          font-weight:700;
          color:#0E0E0E;
        }

        @media(max-width:1400px){

  .grid{
    grid-template-columns:repeat(5,1fr);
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

         
        }

      `}</style>
    </section>
  );
}