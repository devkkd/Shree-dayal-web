"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { products } from "../page";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const colors = [
  "/25.png",
  "/25.png",
];

const sizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

const specifications = [
  { label: "Material composition", value: "Crepe" },
  { label: "Fit type", value: "Regular Fit" },
  { label: "Sleeve type", value: "Long Sleeve" },
  { label: "Collar style", value: "Spread Collar" },
  { label: "Length", value: "Standard Length" },
  { label: "Neck style", value: "Collared Neck" },
  { label: "Country of Origin", value: "India" },
];

export default function ProductDetail() {
  const params = useParams();

  const product = products.find(
    (item) => item.slug === params.slug
  );

  if (!product) {
    notFound();
  }

  const gallery = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const [selectedImage, setSelectedImage] = useState(gallery[0]);
  const [activeSize, setActiveSize] = useState("M");
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
  fullName: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  product: product.name,
  productId: product.id,
  quantity: "",
  message: "",
  image: null,
});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFile = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.company ||
      !formData.country ||
      !formData.email ||
      !formData.phone ||
      !formData.product ||
      !formData.quantity ||
      !formData.message ||
      !formData.image
    ) {
      alert("Please fill all required fields.");
      return;
    }

    // Future API call here

   const enquiryData = {
  ...formData,
  productId: product.id,
  productName: product.name,
  productSlug: product.slug,
};

console.log(enquiryData);

// API call yaha hogi

setSubmitted(true);
  };
  const enquiryRef = useRef(null);

  const scrollToEnquiry = () => {
    enquiryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className={`product-section ${plusJakarta.className}`}>
      <div className="container">

        <div className="wrapper">

          {/* LEFT */}

          <div className="gallery">

            {gallery.map((img, index) => (

              <div
                className="image-box"
                key={index}
                onClick={() => setSelectedImage(img)}
              >
                <Image
                  src={img}
                  alt={product.name}
                  fill
                  className={`product-image ${selectedImage === img ? "active-image" : ""
                    }`}
                />
              </div>

            ))}

          </div>

          {/* RIGHT */}

          <div className="details">

            <h1>
              {product.name}
            </h1>

            <p className="moq">
              MOQ: 10 pieces
            </p>

            {/* COLOR */}

            <div className="color-list">

              {colors.map((img, index) => (

                <div
                  className="color-box"
                  key={index}
                >
                  <Image
                    src={img}
                    alt="Color"
                    fill
                    className="thumb"
                  />
                </div>

              ))}

            </div>

            {/* SIZE */}

            <div className="sizes">

              <span className="size-title">
                SIZE
              </span>

              <div className="size-list">

                {sizes.map((size) => (

                  <button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    className={
                      activeSize === size
                        ? "size-btn active"
                        : "size-btn"
                    }
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

            <button
              onClick={scrollToEnquiry}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 34px",
                height: "46px",
                background: "#649933",
                color: "#fff",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "500",
                marginTop: "24px",
                marginBottom: "34px",
                whiteSpace: "nowrap",
              }}
            >
              Enquiry Now →
            </button>

            <h3 className="table-heading">
              Product Details
            </h3>

            <div className="table">

              {specifications.map((item) => (

                <div
                  className="row"
                  key={item.label}
                >

                  <span>{item.label}</span>

                  <strong>{item.value}</strong>

                </div>

              ))}

            </div>

            <h3 className="about-title">
              About this Product
            </h3>

            <div className="about">
              <p>
                Stylish Women's Shirts & Dresses: Discover premium-quality women's dresses
                crafted for comfort, elegance, and everyday wear. Designed for retailers,
                boutiques, and international buyers.
              </p>

              <p>
                Stylish Women's Shirts & Dresses : Discover trendy shirts for women , long shirts for women , and shirt dresses for women , perfect for every occasion.

              </p>

              <p>

                Versatile Women's Tops & Polo Shirts : From polo shirts for women to stylish tops for women , these pieces are perfect for casual outings or office wear.

              </p>

              <p>
                Oversized & Formal Shirts for Women : Embrace comfort and style with oversized shirts for women or stay sophisticated with a formal shirt for women.

              </p>

              <p>
                Long Shirts & Shirt Tops for Women : Stay on-trend with long shirts for women and shirt tops for women , blending elegance and everyday comfort seamlessly.

              </p>
              <p>Trendy Women's Fashion Shirts : Explore chic women's shirts, tops for women, and polo shirts, designed to keep you stylish, confident, and comfortable all day.</p>

            </div>

          </div>

        </div>

        <section
          ref={enquiryRef}
          className="enquiry-section"
        >

          {!submitted && (
            <h2>Enquiry Now</h2>
          )}

          {submitted ? (

            <div className="thank-you-box">

              <h2>Thank you for your enquiry!</h2>

              <p>
                We have received your price quote request and our export team
                will contact you within 24–48 business hours with a detailed
                quotation.
                <br /><br />
                If your enquiry is urgent, please call us directly or reach
                out via WhatsApp.
              </p>

            </div>

          ) : (

            <form
              className="enquiry-grid"
              onSubmit={handleSubmit}
            >
       

              < div className="left-form">

                <div className="field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your Full Name"
                    required
                  />
                </div>

                <div className="field">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your Company Name"
                    required
                  />
                </div>

                <div className="field">
                  <label>Country of Import</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Enter your Country"
                    required
                  />
                </div>

                <div className="field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your Email Address"
                    required
                  />
                </div>

                <div className="field">
                  <label>Phone / WhatsApp Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your Phone Number"
                    required
                  />
                </div>

                <div className="field">
                  <label>Product(s) of Interest</label>
                  <input
  type="text"
  name="product"
  value={formData.product}
  readOnly
  style={{
    color: "#111",
    background: "#fff",
    cursor: "not-allowed",
  }}
/>
<input
  type="hidden"
  name="productId"
  value={product.id}
/>

<input
  type="hidden"
  name="productSlug"
  value={product.slug}
/>
                </div>

              </div>

            

              <div className="right-form">

                <div className="field">
                  <label>Estimated Order Quantity</label>

                  <select
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  >
                   <option value="" >
  Select Estimated Order Quantity
</option>
                    <option value="100 Pieces">100 Pieces</option>
                    <option value="500 Pieces">500 Pieces</option>
                    <option value="1000 Pieces">1000 Pieces</option>
                    <option value="5000+ Pieces">5000+ Pieces</option>
                  </select>

                </div>

                <div className="field">
                  <label>Special Requirements / Message</label>

                  <textarea
                    rows={8}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter your Special Requirements / Message"
                    required
                  />
                </div>

                <div className="field">

                  <label>Referral Product Image</label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFile}
                    required
                  />

                </div>

                <button type="submit" className="send-btn">
                  Send Enquiry Now →
                </button>

              </div>

            </form>
          )
          }

        </section >
        
      
        {/* ================= FEATURES ================= */}

        <div className="export-features">

  <div className="feature-item">
    <h4>
      100% Export-
      <br />
      Compliant Products
    </h4>
  </div>

  <div className="feature-item">
    <h4>
      Bulk Wholesale Orders
      <br />
      Welcome
    </h4>
  </div>

  <div className="feature-item">
    <h4>
      Competitive FOB / CIF
      <br />
      Pricing Available
    </h4>
  </div>

  <div className="feature-item">
    <h4>
      Custom Branding &
      <br />
      Labelling on Request
    </h4>
  </div>

  <div className="feature-item last">
    <h4>
      Fast Response Within
      <br />
      24–48 Business Hours
    </h4>
  </div>

</div>



      </div >
      {/* ================= ENQUIRY FORM ================= */}


      < style jsx > {`
.product-section{
  background:#FFFEFB;
  padding:60px 0 
}

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

.wrapper{
  display:grid;
  grid-template-columns:1.95fr .95fr;
  gap:42px;
  align-items:start;
}

/* LEFT */

.gallery{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:18px;
}

.image-box{
  position:relative;
  width:100%;
  aspect-ratio:.72;
  overflow:hidden;
  background:#f4f4f4;
  cursor:pointer;
}

.product-image{
  object-fit:cover;
  transition:.35s;
}

.image-box:hover .product-image{
  transform:scale(1.04);
}

.active-image{
  transform:scale(1.02);
}

/* RIGHT */

.details{
  width:100%;
}

.details h1{
  font-size:24px;
  line-height:1.55;
  font-weight:600;
  color:#111;
  margin-bottom:18px;
}

.moq{
  font-size:13px;
  color:#333;
  margin-bottom:22px;
}

.color-list{
  display:flex;
  gap:10px;
  margin-bottom:24px;
}

.color-box{
  position:relative;
  width:58px;
  height:76px;
  overflow:hidden;
  border:1px solid #ddd;
  cursor:pointer;
}

.thumb{
  object-fit:cover;
}

.sizes{
  display:flex;
  align-items:center;
  gap:16px;
  margin-bottom:8px;
  flex-wrap:wrap;
}

.size-title{
  font-size:11px;
  letter-spacing:1px;
  color:black;
}

.size-list{
  display:flex;
  gap:8px;
  flex-wrap:wrap;
}

.size-btn{
  width:40px;
  height:34px;
  border:1px solid #d9d9d9;
  background:#fff;
  cursor:pointer;
  transition:.25s;
  font-size:11px;
   color:black;
}

.size-btn:hover{
  border-color:#649933;
}

.size-btn.active{
  background:#649933;
  color:#fff;
  border-color:#649933;
}

.table-heading{
  font-size:20px;
  font-weight:600;
  color:#151515;
  margin-bottom:18px;
}

.table{
  width:100%;
  border-top:1px solid #D8D8D8;
  margin-bottom:42px;
}

.row{
  display:grid;
  grid-template-columns:42% 58%;
  align-items:center;
  min-height:56px;
  gap: 30px;
  border-bottom:1px solid #D8D8D8;
  width:100%;
}

.row span{
  font-size:14px;
  font-weight:300;
  color:#303030;
}

.row strong{
  font-size:14px;
  font-weight:600;
  color:#111111;
}

.about-title{
  font-size:18px;
  font-weight:700;
  color:#444;
  width:100%;
  padding-bottom:16px;   /* heading aur border ke beech gap */
  margin-bottom:24px;    /* border aur content ke beech gap */
  border-bottom:1px solid #D8D8D8;
}
.about p{
  font-size:13px;
  line-height:1.8;
  color:#444;
  margin-bottom:18px;
}
  /* ================= ENQUIRY ================= */

.enquiry-section{
  margin-top:70px;
  background:#E6FFCF;
  border-radius:32px;
  padding:60px 70px;
}

.enquiry-section h2{
  text-align:center;
  font-size:35px;
  font-weight:600;
  color:#111;
  margin-bottom:48px;
}

.enquiry-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,600px));
  justify-content:center;
  column-gap:32px;
  row-gap:24px;
}

.left-form,
.right-form{
  width:100%;
  max-width:600px;
  display:flex;
  flex-direction:column;
  gap:18px;
}

.field{
  display:flex;
  flex-direction:column;
}

.field label{
  font-size:13px;
  font-weight:400;
  color:#222;
  margin-bottom:8px;
}

.field input,
.field select,
.field textarea{

  width:100%;
  max-width:600px;

  height:54px;
  border:1px solid #CFCFCF;
  border-radius:999px;
  background:#fff;
  padding:0 20px;
  font-size:14px;
  outline:none;
  color:#111;
  font-family:inherit;

}
  .field select:invalid{
  color:#A6A6A6;
}

.field select option{
  color:#111;
}

.field textarea{

  height:252px;
  border-radius:18px;
  resize:none;
  padding:18px 20px;
  

}

.field input::placeholder,
.field textarea::placeholder{
  color:#A6A6A6;
}

.field select{
  appearance:none;
  -webkit-appearance:none;
  -moz-appearance:none;

  cursor:pointer;

  background:#fff
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")
    no-repeat;

  background-position:right 20px center;
  background-size:18px;

  padding-right:60px;
}

.field input[type="file"]{
  width:100%;
  max-width:600px;
  height:54px;              /* Same as other inputs */
  padding:0 14px;
  border:1px solid #CFCFCF;
  border-radius:999px;
  background:#fff;
  display:flex;
  align-items:center;
  box-sizing:border-box;
}

.field input[type="file"]::file-selector-button{
  height:38px;
  padding:0 22px;
  border:none;
  border-radius:999px;
  background:#111;
  color:#fff;
  cursor:pointer;
  margin-right:16px;
  margin-top:7px;
  font-family:inherit;
  font-size:13px;
}

.send-btn{
  width:50%;
  max-width:300px;

  height:54px;               /* Same as input */
  border:none;
  border-radius:999px;
  background:#649933;
  color:#fff;
  font-size:14px;
  font-weight:500;
  cursor:pointer;
  transition:.3s;
  margin-top:26px;           /* Upload field ke niche gap */
  display:flex;
  align-items:center;
  justify-content:center;
  font-family:inherit;
}

.send-btn:hover{

  background:#58882d;

}
  /* ================= EXPORT FEATURES ================= */

.export-features{
  margin-top:70px;
  display:grid;
  grid-template-columns:repeat(5,1fr);
  align-items:center;
  border-top:1px solid transparent;
}

.feature-item{
  text-align:center;
  padding:0px 26px;
  border-right:1px solid #D8D8D8;
  min-height:76px;

  display:flex;
  align-items:center;
  justify-content:center;
}

.feature-item.last{
  border-right:none;
}

.feature-item h4{
  margin:0;
  font-size:15px;
  line-height:1.55;
  font-weight:600;
  color:#111;
}
.thank-you-box{
  background:#E6FFCF;
  border-radius:28px;
  padding:70px 40px;
  text-align:center;
}

.thank-you-box h2{
  color:#649933;
  font-size:35px;
  font-weight:600;
  margin-bottom:30px;
}

.thank-you-box p{
  max-width:760px;
  margin:auto;
  font-size:16px;
  line-height:1.8;
  color:#222;
}

@media(max-width:768px){

.thank-you-box{
padding:40px 20px;
}

.thank-you-box h2{
font-size:30px;
}

.thank-you-box p{
font-size:13px;
}

}
/* ---------- Laptop ---------- */

@media(max-width:1200px){

  .export-features{
    grid-template-columns:repeat(5,1fr);
  }

  .feature-item{
    padding:10px 18px;
  }

  .feature-item h4{
    font-size:15px;
  }

}

/* ---------- Tablet ---------- */

@media(max-width:992px){

  .export-features{
    grid-template-columns:repeat(2,1fr);
    gap:0;
  }

  .feature-item{
    border-right:none;
    border-bottom:1px solid #D8D8D8;
    min-height:90px;
  }

  .feature-item:last-child{
    grid-column:1 / -1;
    border-bottom:none;
  }

}

/* ---------- Mobile ---------- */

@media(max-width:600px){

  .export-features{
    margin-top:45px;
    grid-template-columns:1fr;
  }

  .feature-item{
    border-right:none;
    border-bottom:1px solid #D8D8D8;
    padding:22px 15px;
    min-height:auto;
  }

  .feature-item:last-child{
    border-bottom:none;
  }

  .feature-item h4{
    font-size:15px;
    line-height:1.6;
  }

}
  /* ---------- Laptop ---------- */

@media (max-width:1200px){

  .wrapper{
    grid-template-columns:1.4fr 1fr;
    gap:30px;
  }

  .details h1{
    font-size:22px;
  }

}

/* ---------- Tablet ---------- */

@media (max-width:992px){

  .product-section{
    padding:70px 0;
  }

  .container{
    padding:0 24px;
  }

  .wrapper{
    grid-template-columns:1fr;
    gap:40px;
  }

  .gallery{
    order:1;
  }

  .details{
    order:2;
  }

  .details h1{
    font-size:24px;
  }
    .enquiry-section{
  padding:45px 30px;
}

.enquiry-grid{
  grid-template-columns:1fr;
  gap:30px;
}

.enquiry-section h2{
  font-size:34px;
}
  .enquiry-grid{
    grid-template-columns:1fr;
    justify-items:center;
}

.left-form,
.right-form{
    max-width:600px;
    width:100%;
}

}

/* ---------- Mobile ---------- */

@media (max-width:768px){

  .product-section{
    padding:60px 0;
  }

  .container{
    padding:0 18px;
  }

  .gallery{
    gap:12px;
  }

  .details h1{
    font-size:20px;
    line-height:1.5;
  }

  .color-box{
    width:52px;
    height:68px;
  }

  .size-btn{
    width:38px;
    height:32px;
    font-size:11px;
  }

  .table-heading,
  .about-title{
    font-size:17px;
  }

  .row{
  grid-template-columns:40% 60%;
  min-height:50px;
}

.row span{
  font-size:15px;
}

.row strong{
  font-size:15px;
}

  .about p{
    font-size:13px;
    line-height:1.8;
  }

}
  @media (max-width:600px){

  .enquiry-section{
    margin-top:70px;
    padding:30px 18px;
    border-radius:22px;
  }

  .enquiry-section h2{
    font-size:28px;
    margin-bottom:28px;
  }

  .enquiry-grid{
    grid-template-columns:1fr;
    gap:22px;
  }

  .field label{
    font-size:13px;
  }

  .field input,
  .field select{
    height:50px;
    font-size:13px;
  }

  .field textarea{
    height:180px;
    font-size:13px;
  }

  .send-btn{
    width:100%;
  }

}

/* ---------- Small Mobile ---------- */

@media (max-width:480px){

  .container{
    padding:0 16px;
  }

  .gallery{
    grid-template-columns:repeat(2,1fr);
    gap:10px;
  }

  .image-box{
    aspect-ratio:.72;
  }

  .details h1{
    font-size:18px;
  }

  .moq{
    font-size:13px;
  }

  .color-list{
    gap:8px;
  }

  .color-box{
    width:46px;
    height:60px;
  }

  .sizes{
    gap:10px;
  }

  .size-list{
    gap:6px;
  }

  .size-btn{
    width:34px;
    height:30px;
    font-size:10px;
  }
    .table-heading{
  font-size:20px;
}

.row{
  grid-template-columns:1fr;
  gap:6px;
  padding:14px 0;
  min-height:auto;
}

.row span{
  font-size:14px;
}

.row strong{
  font-size:15px;
}

}
`}</style >
    </section >
  );
}