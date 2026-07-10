"use client";

import { useState, useEffect } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useSearchParams } from "next/navigation";
import { products } from "../ourProduct/page";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});


export default function EnquiryPage() {

const [selectedProducts, setSelectedProducts] = useState([]);
const [submitted, setSubmitted] = useState(false);

const [formData, setFormData] = useState({
  fullName: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  product: "",
  quantity: "",
  message: "",
  image: null,
  productIds: [],
});

useEffect(() => {
  const items = JSON.parse(localStorage.getItem("enquiryProducts")) || [];
  setSelectedProducts(items);
  setFormData((prev) => ({
    ...prev,
    product: items.map((item) => item.name).join(", "),
    productIds: items.map((item) => item.id),
  }));
}, []);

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

const handleSubmit = async (e) => {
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
    alert("Please fill all fields.");
    return;
  }

  const body = new FormData();

  body.append("fullName", formData.fullName);
  body.append("company", formData.company);
  body.append("country", formData.country);
  body.append("email", formData.email);
  body.append("phone", formData.phone);
  body.append("product", formData.product);
  body.append("quantity", formData.quantity);
  body.append("message", formData.message);
  body.append("image", formData.image);

  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      body,
    });

    const data = await response.json();

    if (data.success) {
      // Prepare WhatsApp message before clearing form
      const whatsappMessage = `
*New Wholesale Enquiry*

👤 Name: ${formData.fullName}

🏢 Company: ${formData.company}

🌍 Country: ${formData.country}

📧 Email: ${formData.email}

📱 Phone: ${formData.phone}

🛍 Product:
${formData.product}

📦 Quantity:
${formData.quantity}

📝 Message:
${formData.message}
`;

      setSubmitted(true);

      localStorage.removeItem("enquiryProducts");

      setSelectedProducts([]);

      setFormData({
        fullName: "",
        company: "",
        country: "",
        email: "",
        phone: "",
        product: "",
        quantity: "",
        message: "",
        image: null,
        productIds: [],
      });

      window.dispatchEvent(new Event("enquiryUpdated"));

      // Replace with your WhatsApp number
      window.open(
        `https://wa.me/919314634747?text=${encodeURIComponent(
          whatsappMessage
        )}`,
        "_blank"
      );
    } else {
      alert(data.error || "Email sending failed.");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong.");
  }
};

  return (

    <section className={`enquiry-page ${plusJakarta.className}`}>

      <div className="container">

        {/* HERO */}

        <div className="hero">

          <div className="hero-left">

            <span>Enquiry Now</span>

            <h1>
              Request Wholesale
              <br />
              Quote
            </h1>

          </div>

          <div className="hero-right">

            <p>
              Get competitive wholesale and export pricing tailored to your
              requirements. Fill in the form below and our export team
              will respond with a detailed quotation within
              24–48 business hours.
            </p>

          </div>

        </div>
     <div className="selected-products">

  <div className="selected-header">

    <h2>SELECTED PRODUCTS</h2>

    {selectedProducts.length > 0 && (
      <button
        className="clear-btn"
        onClick={() => {
          localStorage.removeItem("enquiryProducts");
          setSelectedProducts([]);
          setFormData((prev) => ({
            ...prev,
            product: "",
            productIds: [],
          }));
          window.dispatchEvent(new Event("enquiryUpdated"));
        }}
      >
        CLEAR ALL
      </button>
    )}

  </div>

  <div className="selected-list">

    {selectedProducts.length === 0 ? (

      <div className="empty-cart">
        No products selected.
      </div>

    ) : (

      selectedProducts.map((item) => (

        <div className="selected-card" key={item.id}>

          <div className="card-left">

            <img src={item.image} alt={item.name} />

            <div>

              <h3>{item.name}</h3>

              <p>ID : {item.id}</p>

              <span>{item.price}</span>

            </div>

          </div>

          <button
            className="delete-btn"
            onClick={() => {

              const updated = selectedProducts.filter(
                (p) => p.id !== item.id
              );

              localStorage.setItem(
                "enquiryProducts",
                JSON.stringify(updated)
              );

              setSelectedProducts(updated);

              setFormData((prev) => ({
                ...prev,
                product: updated.map((i) => i.name).join(", "),
                productIds: updated.map((i) => i.id),
              }));

              window.dispatchEvent(new Event("enquiryUpdated"));

            }}
          >

            🗑

          </button>

        </div>

      ))

    )}

  </div>

</div>

        {/* FORM BOX */}

        <div className="form-box">

          {!submitted && (
            <h2>Enquiry Now</h2>
          )}

          {submitted ? (
                        <div className="thank-you">

              <h3>
                Thank you for your enquiry!
              </h3>

              <p>
                We have received your price quote request and our export
                team will contact you within 24–48 business hours with a
                detailed quotation.
                <br />
                <br />
                If your enquiry is urgent, please call us directly or
                reach out via WhatsApp.
              </p>

            </div>

          ) : (

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
            >

              {/* LEFT */}

              <div className="left-form">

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
                    placeholder="Enter your Phone / WhatsApp Number"
                    required
                  />
                </div>

        <div className="field">

  <label>Product(s) of Interest</label>

 <input
  type="text"
  name="product"
  value={formData.product}
  placeholder="Selected Product(s)"
  readOnly
  style={{
    color: "#A8A8A8",
  }}
/>

</div>

              </div>

              {/* RIGHT */}
                            <div className="right-form">

                {/* Quantity */}

                <div className="field">

                  <label>
                    Estimated Order Quantity
                  </label>

                  <div className="select-wrapper">

                    <select
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Estimated Order Quantity
                      </option>

                      <option value="100 Pieces">
                        100 Pieces
                      </option>

                      <option value="500 Pieces">
                        500 Pieces
                      </option>

                      <option value="1000 Pieces">
                        1000 Pieces
                      </option>

                      <option value="5000+ Pieces">
                        5000+ Pieces
                      </option>

                    </select>

                    <span className="select-arrow">
                      ▼
                    </span>

                  </div>

                </div>

                {/* Message */}

                <div className="field">

                  <label>
                    Special Requirements / Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter your Special Requirements / Message"
                    rows={8}
                    required
                  />

                </div>

                {/* Upload */}

                <div className="field">

                  <label>
                    Reference Product Image
                  </label>

                  <label className="upload-box">

                    <span className="upload-btn">
                      Upload
                    </span>

                    <span className="upload-text">

                      {formData.image
                        ? formData.image.name
                        : "Choose Image"}

                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleFile}
                      required
                    />

                  </label>

                </div>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  Send Enquiry Now →
                </button>

              </div>
                          </form>

          )}

       

         

        </div>
        

      </div>

      <style jsx>{`.enquiry-page{
  background:#FFFEFB;
  padding:90px 0;
}

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

/* ---------------- HERO ---------------- */

.hero{
  display:grid;
  grid-template-columns:360px 1fr;
  gap:80px;
  align-items:center;
  margin-bottom:55px;
}

.hero-left span{
  display:block;
  color:#649933;
  font-size:20px;
  font-weight:400;
  margin-bottom:24px;
}

.hero-left h1{
  font-size:35px;
  line-height:1.3;
  font-weight:500;
  color:#111;
}

.hero-right{
  max-width:760px;
}

.hero-right p{
  font-size:16px;
  line-height:1.8;
  color:#3E3E3E;
}

/* ---------------- FORM BOX ---------------- */

.form-box{
  background:#E6FFCF;
  border-radius:32px;
  padding:60px;
}

.form-box h2{
  text-align:center;
  font-size:35px;
  font-weight:500;
  color:#111;
  margin-bottom:40px;
}

/* ---------------- GRID ---------------- */

.enquiry-form{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:40px;
}

.left-form,
.right-form{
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
  color:#222;
  font-weight:400;
  margin-bottom:8px;
}

/* ---------------- INPUT ---------------- */

.field input,
.field select{
  width:100%;
  height:56px;
  border:1px solid #D6D6D6;
  border-radius:999px;
  background:#fff;
  padding:0 22px;
  outline:none;
  font-size:13px;
  color:#111111;   /* Change this */
}
  

.field input::placeholder,
.field textarea::placeholder{
  color:#A8A8A8;
}

/* ---------------- TEXTAREA ---------------- */

.field textarea{
  width:100%;
  height:257px;
  border:1px solid #D6D6D6;
  border-radius:18px;
  padding:18px;
  background:#fff;
  resize:none;
  outline:none;
  font-size:14px;
  color:#111111;
  caret-color:#111111;
}
.field textarea::placeholder{
  color:#A8A8A8;
  opacity:1;
}
/* ---------------- SELECT ---------------- */

.select-wrapper{
  position:relative;
}

.select-wrapper select{
  appearance:none;
  padding-right:60px;
  cursor:pointer;
}

.select-arrow{
  position:absolute;
  right:22px;
  top:50%;
  transform:translateY(-50%);
  font-size:18px;
  color:#111;
  pointer-events:none;
}
  /* ---------------- UPLOAD ---------------- */

.upload-box{
  width:100%;
  height:56px;
  background:#fff;
  border:1px solid #D6D6D6;
  border-radius:999px;
  display:flex;
  align-items:center;
  overflow:hidden;
  cursor:pointer;
}

.upload-btn{
  width:118px;
  height:40px;
  margin-left:8px;
  background:#111;
  color:#fff;
  border-radius:999px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:13px;
  font-weight:400;
  flex-shrink:0;
}

.upload-text{
  padding:0 18px;
  font-size:13px;
  color:#8E8E8E;
  overflow:hidden;
  white-space:nowrap;
  text-overflow:ellipsis;
}

/* ---------------- BUTTON ---------------- */

.submit-btn{
  width:50%;
  height:56px;
  border:none;
  border-radius:999px;
  background:#649933;
  color:#fff;
  font-size:13px;
  font-weight:500;
  cursor:pointer;
  transition:.3s;
  margin-top:20px;
}

.submit-btn:hover{
  background:#5A8B2E;
}

/* ---------------- THANK YOU ---------------- */

.thank-you{
  text-align:center;
  padding:80px 40px;
}

.thank-you h3{
  font-size:35px;
  color:#649933;
  font-weight:500;
  margin-bottom:26px;
}

.thank-you p{
  max-width:760px;
  margin:auto;
  font-size:18px;
  line-height:1.8;
  color:#333;
}


 .selected-products{
  margin-bottom:45px;
}

.selected-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}

.selected-header h2{
  font-size:16px;
  font-weight:400;
  color:#111;
  letter-spacing:1.7px;
}

.clear-btn{
  background:none;
  border:none;
  cursor:pointer;
  color:#777;
  font-size:14px;
  letter-spacing:1.7px;
}

.selected-list{
  display:flex;
  flex-direction:column;
  border:1px solid #D6C9B8;
  border-radius:30px;
  overflow:hidden;
}

.selected-card{
  background:#E6FFCF;
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:28px 34px;
  border-bottom:1px solid #D6C9B8;
}

.selected-card:last-child{
  border-bottom:none;
}

.card-left{
  display:flex;
  align-items:center;
  gap:28px;
}

.card-left img{
  width:90px;
  height:90px;
  object-fit:cover;
  border-radius:16px;
}

.card-left h3{
  font-size:16px;
  color:#111;
  font-weight:500;
  margin-bottom:10px;
}

.card-left p{
  font-size:12px;
  color:#555;
  margin-bottom:6px;
}

.card-left span{
  font-size:12px;
  color:#444;
}

.delete-btn{
  background:none;
  border:none;
  font-size:34px;
  cursor:pointer;
}

.empty-cart{
  padding:50px;
  text-align:center;
  font-size:20px;
}
  /* ===============================
LAPTOP
================================ */

@media (max-width:1200px){

.container{
padding:0 24px;
}

.hero{
grid-template-columns:300px 1fr;
gap:45px;
}

.hero-left h1{
font-size:48px;
}

.hero-right p{
font-size:18px;
}

.form-box{
padding:45px;
}

.features{
grid-template-columns:repeat(3,1fr);
}

.feature:nth-child(3){
border-right:none;
}

}

/* ===============================
TABLET
================================ */

@media (max-width:992px){

.hero{
grid-template-columns:1fr;
gap:22px;
margin-bottom:40px;
}

.hero-left h1{
font-size:42px;
}

.hero-right{
max-width:100%;
}

.hero-right p{
font-size:17px;
}

.form-box{
padding:34px;
}

.enquiry-form{
grid-template-columns:1fr;
gap:24px;
}

.features{
grid-template-columns:repeat(2,1fr);
}

.feature{
border-bottom:1px solid #D9D9D9;
}

.feature:nth-child(2),
.feature:nth-child(4){
border-right:none;
}

.feature:last-child{
grid-column:span 2;
}
.selected-card{
  padding:22px;
}

.card-left h3{
  font-size:22px;
}

.card-left img{
  width:70px;
  height:70px;
}


}

/* ===============================
MOBILE
================================ */

@media (max-width:768px){

.enquiry-page{
padding:60px 0;
}

.container{
padding:0 18px;
}

.hero-left span{
font-size:18px;
margin-bottom:14px;
}

.hero-left h1{
font-size:34px;
}

.hero-right p{
font-size:15px;
line-height:1.8;
}

.form-box{
padding:22px 18px;
border-radius:22px;
}

.form-box h2{
font-size:28px;
margin-bottom:30px;
}

.field input,
.field select,
.upload-box,
.submit-btn{
height:52px;
font-size:13px;
}

.field textarea{
height:150px;
padding:16px;
font-size:13px;
}

.upload-btn{
width:92px;
height:36px;
font-size:12px;
}

.upload-text{
font-size:12px;
}

.thank-you{
padding:45px 20px;
}

.thank-you h3{
font-size:30px;
}

.thank-you p{
font-size:15px;
}

.features{
grid-template-columns:1fr;
margin-top:55px;
}

.feature{
border-right:none;
border-bottom:1px solid #D9D9D9;
padding:24px 12px;
}

.feature:last-child{
border-bottom:none;
}

.feature h3{
font-size:18px;
line-height:1.6;
}
.selected-header{
  flex-direction:column;
  align-items:flex-start;
  gap:10px;
}

.selected-header h2{
  font-size:18px;
}

.clear-btn{
  font-size:13px;
}

.selected-card{
  flex-direction:column;
  align-items:flex-start;
  gap:18px;
}

.card-left{
  gap:16px;
}

.card-left h3{
  font-size:18px;
}

.card-left p,
.card-left span{
  font-size:14px;
}

.delete-btn{
  align-self:flex-end;
  font-size:28px;
}

}

/* ===============================
SMALL MOBILE
================================ */

@media (max-width:480px){

.container{
padding:0 16px;
}

.hero-left h1{
font-size:30px;
}

.hero-right p{
font-size:14px;
}

.form-box{
padding:20px 16px;
}

.form-box h2{
font-size:24px;
}

.submit-btn{
font-size:14px;
}

}
`}</style>

    </section>

  );

}