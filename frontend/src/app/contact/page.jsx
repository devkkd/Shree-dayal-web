"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
});

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        company: "",
        phone: "",
        country: "",
        category: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (data.success) {

            const whatsappMessage = `
*New Contact Enquiry*

👤 Name: ${formData.fullName}

🏢 Company: ${formData.company}

🌍 Country: ${formData.country}

📧 Email: ${formData.email}

📱 Phone: ${formData.phone}

📦 Product Category:
${formData.category}

📝 Message:
${formData.message}
`;

            window.open(
                `https://wa.me/919314634747?text=${encodeURIComponent(
                    whatsappMessage
                )}`,
                "_blank"
            );

            setSubmitted(true);

            setFormData({
                fullName: "",
                email: "",
                company: "",
                phone: "",
                country: "",
                category: "",
                message: "",
            });

        } else {
            alert("Failed to send message.");
        }
    };
    return (

        <section className={plusJakarta.className}>

            <div
                className="contact-page"
                style={{
                    background: "#FFFEFB",
                    minHeight: "100vh",
                    paddingBottom: "50px"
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
                                    fontSize: "17px",
                                    fontWeight: "550",
                                    color: "#649933",
                                    marginBottom: "38px"
                                }}
                            >
                                CONTACT US
                            </span>

                            <h1>

                                Get in Touch

                                <br />

                                We're Here to Help

                            </h1>

                        </div>

                        <div className="hero-right">

                            <p>

                                Whether you have a product enquiry, need a wholesale price quote,
                                or want to schedule a factory visit, the team at
                                Shree Dayal Fashions LLP
                                is ready to assist.<br />



                                Reach out through any of the channels below.

                            </p>

                        </div>

                    </div>

                    {/* ================= CONTACT SECTION ================= */}

                    <div className="contact-wrapper">

                        <div className="contact-left">

                            <h2>

                                Contact Details

                            </h2>

                            <div className="contact-block">

                                <h3>

                                    Registered Office & Factory:

                                </h3>

                                <p>

                                    <strong>Shree Dayal Fashions LLP</strong>

                                    <br />

                                    G1/94, Tonk Road,<br/>
                                     RIICO
                                    Sitapura Industrial Area,
                                    302022

                                    <br />

                                    Jaipur, Rajasthan, India

                                </p>

                            </div>

                            <div className="contact-block">

                                <h3>

                                    Contact Person:

                                </h3>

                                <p>

                                    Mr. Mukesh Sharma

                                </p>

                            </div>

                            <div className="contact-block">

                                <h3>

                                    Phone / WhatsApp:

                                </h3>

                                <p>

                                    +91-9314634747

                                </p>

                            </div>

                            <div className="contact-block">

                                <h3>

                                    Email:

                                </h3>

                                <p>

                                    info@shreedayalfashionsllp.com

                                </p>

                            </div>

                            <div className="contact-block">

                                <h3>

                                    Business Hours:

                                </h3>

                                <p>

                                    Monday to Saturday:
                                    10:00 AM – 6:00 PM (IST)

                                    <br />

                                    Sunday: Closed

                                </p>

                            </div>



                        </div>

                        <div className="contact-right">

                            <div className="form-box">

                                <form onSubmit={handleSubmit}>

                                    <h2>

                                        SEND MESSAGE

                                    </h2>
                                    <div className="form-grid">

                                        <div className="form-group">

                                            <label>
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                placeholder="Enter your Full Name"
                                                required
                                            />

                                        </div>

                                        <div className="form-group">

                                            <label>
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Enter your Email Address"
                                                required
                                            />

                                        </div>

                                        <div className="form-group">

                                            <label>
                                                Company Name
                                            </label>

                                            <input
                                                type="text"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                placeholder="Enter your Company Name"
                                            />

                                        </div>

                                        <div className="form-group">

                                            <label>
                                                Phone / WhatsApp Number
                                            </label>

                                            <input
                                                type="text"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter your Phone / WhatsApp Number"
                                                required
                                            />

                                        </div>

                                        <div className="form-group">

                                            <label>
                                                Country of Import
                                            </label>

                                            <input
                                                type="text"
                                                name="country"
                                                value={formData.country}
                                                onChange={handleChange}
                                                placeholder="Enter Country"
                                            />

                                        </div>

                                        <div className="form-group">

                                            <label>
                                                Product Category
                                            </label>

                                            <select
                                                name="category"
                                                value={formData.category}
                                                onChange={handleChange}
                                                required
                                                style={{
                                                    color: formData.category ? "#111" : "#7A7A7A",
                                                }}
                                            >
                                                <option value="" disabled>
                                                    Select Product Category
                                                </option>

                                                <option value="Kaftan Dresses">Kaftan Dresses</option>
                                                <option value="Dresses">Dresses</option>
                                                <option value="Co-Ord Sets">Co-Ord Sets</option>
                                                <option value="Blouses">Blouses</option>
                                                <option value="Tops">Tops</option>
                                                <option value="Custom Manufacturing">Custom Manufacturing</option>
                                            </select>

                                        </div>

                                    </div>

                                    <div
                                        style={{
                                            marginTop: "22px"
                                        }}
                                    >

                                        <label
                                            style={{
                                                display: "block",
                                                fontSize: "14px",
                                                fontWeight: "500",
                                                marginBottom: "10px",
                                                color: "#222"
                                            }}
                                        >

                                            Special Requirements / Message

                                        </label>

                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Enter your Special Requirements / Message"
                                            rows={6}
                                            required
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="submit-btn"
                                    >

                                        Send Message Now →

                                    </button>
                                </form>
                            </div>

                        </div>

                    </div>

                    <style jsx>{`

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

.top-border{
  border-top:1px solid #DDD6C8;
  margin-bottom:70px;
}

/* ================= HERO ================= */

.hero{
  display:grid;
  grid-template-columns:420px 1fr;
  column-gap:130px;
  align-items:start;
  margin-bottom:80px;
}

.hero-left h1{
  margin:0;
  font-size:30px;
  line-height:1.62;
  font-weight:620;
  color:#0E0E0E;
}

.hero-right{
  max-width:760px;
  padding-top:82px;   /* is value ko 90–105px ke beech adjust kar sakte ho */
}

.hero-right p{
  margin:0 0 22px;
  font-size:15px;
  line-height:1.5;
  color:#0E0E0E;
}

.hero-right p:last-child{
  margin-bottom:0;
}

/* ================= CONTACT ================= */

.contact-wrapper{
  display:grid;
  grid-template-columns:360px 1fr;
  gap:190px;
  align-items:start;
}

.contact-left h2{
  margin:0 0 36px;
  font-size:20px;
  line-height:1.3;
  font-weight:600;
  color:#111;
}

.contact-block{
  margin-bottom:34px;
}

.contact-block:last-child{
  margin-bottom:0;
}

.contact-block h3{
  margin:0 0 14px;
  font-size:16px;
  font-weight:600;
  line-height:1.4;
  color:#111;
}

.contact-block p{
  margin:0;
  font-size:16px;
  line-height:1.8;
  color:#333;
}

.contact-right{
  width:100%;
  display:flex;
  justify-content:flex-start;
}

/* ================= FORM ================= */

.form-box{
  width:100%;
  background:#E6FFCF;
  border-radius:24px;
  padding:42px;
}

.form-box h2{
  margin:0 0 38px;
  font-size:35px;
  line-height:1.2;
  font-weight:700;
  color:#111;
}

.form-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:24px 20px;
}

.form-group{
  display:flex;
  flex-direction:column;
}

.form-group label{
  font-size:14px;
  font-weight:500;
  color:#222;
  margin-bottom:10px;
}

.form-group input,
.form-group select,
textarea{
  width:100%;
  border:1px solid #CFCFCF;
  border-radius:999px;
  background:#fff;
  padding:16px 20px;
  font-size:15px;
  outline:none;
  font-family:inherit;
}

.form-group select{
  appearance:none;
  -webkit-appearance:none;
  -moz-appearance:none;

  padding-right:52px; /* Arrow ke liye extra space */

  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 20 20'%3E%3Cpath d='M5 7l5 6 5-6' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat;
  background-position:right 22px center; /* Arrow 22px andar */
  background-size:14px;
}

textarea{
  width:100%;
  border:1px solid #CFCFCF;
  border-radius:18px;
  background:#fff;
  padding:16px 20px;
  font-size:15px;
  font-family:inherit;
  resize:none;
  min-height:140px;
  outline:none;

  color:#111111;          /* Typed text black */
  caret-color:#111111;    /* Cursor black */
}
  textarea::placeholder{
  color:#7A7A7A;
  opacity:1;
}
  /* ================= Placeholder ================= */

.form-group input::placeholder,
.form-group select::placeholder,
textarea::placeholder{
  color:#7A7A7A;
  opacity:1;
}

.submit-btn{
  margin-top:28px;
  background:#649933;
  color:#fff;
  border:none;
  border-radius:999px;
  padding:18px 34px;
  font-size:15px;
  font-weight:400;
  cursor:pointer;
  transition:.3s;
}

.submit-btn:hover{
  background:#547f2b;
}

/* ================= 1200 ================= */

@media(max-width:1200px){

.container{
padding:0 24px;
}

.hero{
grid-template-columns:320px 1fr;
gap:70px;
}

.contact-wrapper{
grid-template-columns:300px 1fr;
gap:60px;
}

}

/* ================= 992 ================= */

@media(max-width:992px){

.hero,
.contact-wrapper{
grid-template-columns:1fr;
gap:40px;
}

.hero-right{
max-width:100%;
}

.form-grid{
grid-template-columns:1fr;
}
.hero-right{
  padding-top:0;
}

}

/* ================= 768 ================= */

@media(max-width:768px){

.contact-page{
padding:60px 0;
}

.container{
padding:0 18px;
}

.top-border{
margin-bottom:50px;
}

.hero{
margin-bottom:60px;
}

.hero-left h1{
font-size:34px;
}

.contact-left h2{
font-size:28px;
}

.form-box{
padding:28px;
border-radius:20px;
}

.form-box h2{
font-size:30px;
margin-bottom:30px;
}

.contact-block p{
font-size:15px;
}

.submit-btn{
width:100%;
}

}

/* ================= 480 ================= */

@media(max-width:480px){

.container{
padding:0 16px;
}

.hero-left h1{
font-size:28px;
}

.contact-left h2{
font-size:24px;
}

.form-box{
padding:22px;
}

.form-box h2{
font-size:26px;
}

.form-group input,
.form-group select,
textarea{
font-size:14px;
padding:14px 16px;
}

.contact-block h3{
font-size:16px;
}

.contact-block p{
font-size:14px;
}

.submit-btn{
font-size:15px;
padding:16px;
}

}
`}</style>

                </div> {/* container */}

            </div> {/* contact-page */}

        </section>

    );

}