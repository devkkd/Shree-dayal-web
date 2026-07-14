"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import WhyChooseUs from "../components/WhyChooseUs";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400","500","600","700","800"],
});

const capabilities = [
  {
    id: 1,
    image: "/process/22.png",
    title: "Sampling Division",
    text: "CAD pattern making and sample development for new styles",
  },
  {
    id: 2,
    image: "/process/19.png",
    title: "Fabric Store",
    text: "Organised storage for woven and knit fabrics across all fibre types",
  },
  {
    id: 3,
    image: "/process/23.png",
    title: "Trim & Accessories Store",
    text: "In-house inventory of all production accessories",
  },
  {
    id: 4,
    image: "/process/18.png",
    title: "Cutting Division",
    text: "Precision fabric spreading and cutting with 4 fabric cutting machines",
  },
  {
    id: 5,
    image: "/process/new16.png",
    title: "Stitching Floor",
    text: "300 single needle machines, 20 over locks, smocking, button hole and speciality machines",
  },
  {
    id: 6,
    image: "/process/15.png",
    title: "Embroidery Unit",
    text: "Multi-head computerised embroidery machines for consistent decorative work",
  },
  {
    id: 7,
    image: "/process/14.png",
    title: "Thread Cutting & Finishing",
    text: "Detailed garment finishing and thread trimming",
  },
  {
    id: 8,
    image: "/process/13.png",
    title: "Checking & Spotting",
    text: "Thorough garment inspection and stain removal",
  },
  {
    id: 9,
    image: "/process/new10.png",
    title: "Press & Packing",
    text: "12 steam irons, 2 flat folding machines, professional packaging for export",
  },
  {
    id: 10,
    image: "/process/12.png",
    title: "Dispatch",
    text: "Organised carton storage and export dispatch coordination",
  },
];

const values = [
{
number:"01.",
title:"Quality First",
text:"Excellence in every garment through rigorous in-house quality control."
},
{
number:"02.",
title:"Customer Satisfaction",
text:"Every buyer relationship built on trust, transparency, and reliability."
},
{
number:"03.",
title:"Craftsmanship",
text:"Honouring India's textile heritage while embracing modern global standards."
},
{
number:"04.",
title:"Innovation",
text:"Sampling new styles according to the latest international fashion trends."
},
{
number:"05.",
title:"Timeliness",
text:"Time-matched engineered production to meet every delivery deadline."
}
];

export default function AboutPage(){

  const [expandedMessages, setExpandedMessages] = useState({
    chairman: false,
    owner1: false,
    owner2: false,
  });
  const sliderRef = useRef(null);
const [activeDot, setActiveDot] = useState(0);

  const toggleMessage = (key) => {
    setExpandedMessages((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const handleSliderScroll = () => {
  const slider = sliderRef.current;
  if (!slider) return;

  const maxScroll = slider.scrollWidth - slider.clientWidth;
  const progress = slider.scrollLeft / maxScroll;

  const totalDots = 5;
  const current = Math.min(
    totalDots - 1,
    Math.round(progress * (totalDots - 1))
  );

  setActiveDot(current);
};

return(

<section className={`about-page ${plusJakarta.className}`}>

<div className="container">
            {/* ================= HERO ================= */}

        <div className="hero">

  <span className="eyebrow">
    ABOUT US
  </span>

  <div className="hero-left">
    <h1>Our Story</h1>
  </div>

  <div className="hero-right">

            <p>
              <strong>Shree Dayal Fashions LLP</strong> was established in
              1993 with a clear purpose: to bring the craftsmanship,
              dedication, and textile heritage of Jaipur to buyers around
              the world. From our early beginnings in garment manufacturing,
              we have grown into three decades of experience in producing
              high-quality apparel for global brands and importers.
            </p>

            <p>
              Today, from our ergonomically designed
              <strong> 50,000 sq.ft.</strong> production facility in
              Jaipur, Rajasthan, we operate one of India's most important
              garment manufacturing units, serving distributors, fashion
              retailers, boutiques, wholesalers, buying houses, and
              international sourcing companies.
            </p>

          </div>

        </div>

        {/* ================= WHO WE ARE ================= */}

        <div className="who-section">

          <div className="who-left">

              <h2
    style={{
      fontSize: "28px",
      fontWeight: "600",
      lineHeight: "1.4",
      color: "#111",
      margin: 0,
    }}
  >
    Who We Are
  </h2>


          </div>

         <div className="who-right">

  <p>
    <strong>Shree Dayal Fashions LLP</strong> is a registered Limited
    Liability Partnership engaged in the manufacture, wholesale, and export
    of women's readymade garments.
  </p>

  <p>
    Under the chairmanship of <strong>Mr. Sitaram Sharma</strong>, our team
    of dedicated professionals combines deep craft knowledge with modern
    production discipline to deliver consistent quality at scale.
  </p>

 

</div>

        </div>

        {/* ================= BUILDING IMAGE ================= */}

        <div className="building-image">

          <Image
            src="/about/1.png"
            alt="Factory"
            fill
            className="building"
          />

        </div>
           {/* ================= CHAIRMAN MESSAGE ================= */}

        <div className="message-card">

          <div className="message-image">

            <Image
              src="/about1.png"
              alt="Chairman"
              fill
              className="person-image"
            />

          </div>

         <div className="message-content">

  <h2>Chairman's Message</h2>

  <div className="message-preview">

    <p>
      <strong>Shree Dayal Fashions LLP</strong> was established with a vision to
      create a modern fashion manufacturing company that seamlessly blends
      traditional craftsmanship with contemporary design and global quality
      standards.
    </p>

  </div>

  <div className={`message-hidden ${expandedMessages.chairman ? "open" : ""}`}>

    <p>
      Since our inception, we have focused on building a strong foundation rooted
      in integrity, innovation, and operational excellence.
    </p>

    <p>
      The fashion industry continues to evolve rapidly, and we embrace this
      transformation by investing in advanced technology...
    </p>

    <p>
      As we move forward, we remain focused on expanding our capabilities...
    </p>

  </div>

  <button
    type="button"
    className="toggle-message-btn"
    onClick={() => toggleMessage("chairman")}
  >
    {expandedMessages.chairman ? "Read Less ↑" : "See Full Message ↓"}
  </button>

  <h4>
    Sitaram Sharma, Chairman, Shree Dayal Fashions LLP
  </h4>

</div>

        </div>

                {/* ================= OWNER MESSAGE ================= */}
                   <div className="message-card">

          <div className="message-image">

            <Image
              src="/about2.jpg"
              alt="Owner"
              fill
              className="person-image"
            />

          </div>

          <div className="message-content">

  <h2>Director's Message</h2>

  <div className="message-preview">

    <p>
      <strong>Welcome to Shree Dayal Fashions LLP.</strong><br/>
      At Shree Dayal Fashions LLP, we believe that true success is built through consistency, integrity, and a passion for excellence. Every order we undertake is handled with dedication, precision, and a commitment to exceeding our customers' expectations.
    </p>

  </div>

  <div className={`message-hidden ${expandedMessages.owner2 ? "open" : ""}`}>

    <p>
      Our strength lies in combining skilled craftsmanship with modern manufacturing processes to deliver products that meet global quality standards. We continuously strive to innovate, improve, and create long-lasting partnerships with clients across the world
    </p>

    <p>
      As we move forward, our vision is to strengthen our presence in the global apparel industry while staying true to the values that have defined our company since its inception. We sincerely thank our customers, business partners, and dedicated team for their continued trust and support.
    </p>

    <p>
      We look forward to growing together and creating a successful future.
    </p>

  </div>

  <button
    type="button"
    className="toggle-message-btn"
    onClick={() => toggleMessage("owner2")}
  >
    {expandedMessages.owner2 ? "Read Less ↑" : "See Full Message ↓"}
  </button>

  <h4>
  Ramesh Sharma
Director, Shree Dayal Fashions LLP
  </h4>

</div>

        </div>  

        <div className="message-card">

          <div className="message-image">

            <Image
              src="/about3.jpg"
              alt="Owner"
              fill
              className="person-image"
            />

          </div>

          <div className="message-content">

  <h2>Director's Message</h2>

  <div className="message-preview">

    <p>
      <strong>Welcome to Shree Dayal Fashions LLP.</strong><br/>
      At Shree Dayal Fashions, our journey has always been guided by a simple
      belief — quality, trust, and customer satisfaction are the foundations of
      long-term success. From our manufacturing facility in Jaipur, we are
      committed to delivering premium-quality garments and fashion products that
      meet the evolving demands of both domestic and international markets.
    </p>

  </div>

  <div className={`message-hidden ${expandedMessages.owner1 ? "open" : ""}`}>

    <p>
      Every product we create reflects our dedication to craftsmanship,
      attention to detail, and continuous innovation. We believe that fashion is
      not just about clothing; it is about creating confidence, comfort, and
      lasting value for our customers.
    </p>

    <p>
      As we continue to grow, our focus remains on maintaining the highest
      standards of quality, ethical business practices, and strong relationships
      with our clients, partners, and employees. We are grateful for the trust
      placed in us and look forward to building a future defined by excellence
      and innovation.
    </p>

    <p>
      Thank you for being a part of our journey.
    </p>

  </div>

  <button
    type="button"
    className="toggle-message-btn"
    onClick={() => toggleMessage("owner1")}
  >
    {expandedMessages.owner1 ? "Read Less ↑" : "See Full Message ↓"}
  </button>

  <h4>
    Mukesh Sharma, Director, Shree Dayal Fashions LLP
  </h4>

</div>

        </div>
         
        {/* ================= MANUFACTURING ================= */}

        <div className="section-heading">
<h2>
  Our Manufacturing Capabilities
</h2>



<p>
      Our production facility is purposefully designed for organized,
  efficient manufacturing at scale.<br/>
  The<strong> 50,000 sq ft factory</strong> is structured into
  specialized divisions, each dedicated to a specific stage of the
  production process, ensuring quality is maintained at every step.
</p>

        </div>

        <div
  className="capability-slider"
  ref={sliderRef}
  onScroll={handleSliderScroll}
>
  <div className="capability-grid">
                      {capabilities.map((item) => (

            <div
              className="capability-card"
              key={item.id}
            >

              <div className="capability-image">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="capability-img"
                />

              </div>

              <div className="capability-content">

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            </div>

          ))}

        </div>
       

         </div>
      <div className="slider-dots">
  {[0,1,2,3,4].map((i)=>(
    <span
      key={i}
      className={`dot ${activeDot===i ? "active" : ""}`}
    />
  ))}
</div>

        {/* ================= INFRASTRUCTURE ================= */}

       <div className="infra-section">

  <div className="infra-left">

    <h2>
      Infrastructure & Safety
    </h2>

  </div>

  <div className="infra-right">

    <p>
      Our facility is designed with worker welfare and operational safety as
      foundational priorities. Key infrastructure includes:
    </p>

    <ul>

      <li>
        Adequate natural lighting and extensive ventilation throughout all
        production floors
      </li>

      <li>
        Fire hydrant system, fire alarm, fire extinguisher, and sprinkler
        system
      </li>

      <li>
        Emergency exits and fire evacuation plan displayed on all floors
      </li>

      <li>
        Eye wash station and first aid provision
      </li>

      <li>
        Biometric attendance system and 24 hour security
      </li>

      <li>
        Diesel generator for uninterrupted power supply
      </li>

      <li>
        Drinking water facilities and separate male/female washroom facilities
      </li>

      <li>
        Company policies and statutory abstracts displayed as per legal
        compliance
      </li>

    </ul>

  </div>

</div>

        {/* ================= VALUES ================= */}

        <div className="values-section">

          <span className="section-tag">
            OUR VALUES
          </span>

         

          <div className="values-table">
                     {values.map((item, index) => (

<div
  className="value-row"
  key={item.number}
>

  <div className="value-number">
    {item.number}
  </div>

  <div className="value-title">
    {item.title}
  </div>

  <div className="value-text">
    {item.text}
  </div>

</div>

))}

          </div>

        </div>

        {/* ================= MISSION & VISION ================= */}

       <div className="mission-vision">

  <div className="mission">

    <h2>Our Mission</h2>

    <p>
      To be the preferred manufacturing and export partner for women's
      readymade garments, delivering consistent quality, competitive
      pricing, and dependable service to global B2B buyers.
    </p>

  </div>

  <div className="vision">

    <h2>Our Vision</h2>

    <p>
      To continually expand our product range, production capability,
      and global export reach, establishing Shree Dayal Fashions LLP as
      a recognised name in international ladies fashion manufacturing
      from India.
    </p>

  </div>

</div>

<div className="bottom-divider"></div>
<WhyChooseUs />
       
        </div>
       
        <style jsx>{`
        .about-page{
  background:#FFFEFB;
  padding:80px 0 0;
}

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

/* ================= HERO ================= */

.hero{
  display:grid;
  grid-template-columns:330px 1fr;
  grid-template-areas:
    "eyebrow eyebrow"
    "title content";
  column-gap:80px;
  row-gap:22px;
  align-items:start;
  margin-bottom:70px;
}

.eyebrow{
  grid-area:eyebrow;
  display:block;
  color:#649933;
  font-size:15px;
  font-weight:600;
  margin:0;
}

.hero-left{
  grid-area:title;
}

.hero-right{
  grid-area:content;
  max-width:820px;
}

.hero-left h1{
  margin:0;
  font-size:34px;
  line-height:1.3;
  font-weight:800;
  color:#111;
}

.who-section{
  display:grid;
  grid-template-columns:330px 1fr;
  gap:80px;
  align-items:start;
  margin-bottom:70px;
}

.who-left h2{
  font-size:32px;
  line-height:1.3;
  font-weight:800;
  color:#111;
  margin:0;
}

.who-right{
  max-width:820px;
}

.section-tag{
  display:block;
  color:#0E0E0E;
  font-size:32px;
  font-weight:500;
  margin-bottom:20px;
}

.hero-right p,
.who-right p{
  font-size:14px;
  line-height:1.4;
  color:#444;
  margin-bottom:22px;
}

.hero-right strong,
.who-right strong{
  color:#111;
  font-weight:700;
}

/* ================= BUILDING ================= */

.building-image{
  position:relative;
  width:100%;
  aspect-ratio:2.15;
  overflow:hidden;
  border-radius:12px;
  margin-bottom:90px;
}

.building{
  object-fit:cover;
}

/* ================= OWNER ================= */

.message-card{
  display:grid;
  grid-template-columns:440px 1fr;
  gap:56px;
  align-items:start;
  margin-bottom:70px;
}

.message-image{
  position:relative;
  width:440px;
  height:360px;
  border-radius:14px;
  overflow:hidden;
  background:#f5f5f5;
  flex-shrink:0;
}
.person-image{
  object-fit:cover;
  object-position:top center;
}
.message-content h2{
  margin:0 0 26px;
  font-size:26px;
  font-weight:700;
  line-height:1.2;
  color:#111;
}

.message-content p{
  margin:0 0 18px;
  font-size:13px;
  line-height:1.6;
  color:#3E3E3E;
  font-weight:400;
}

.message-content strong{
  color:#111;
  font-weight:700;
}

.message-content h4{
  margin-top:24px;
  margin-bottom:0;
  font-size:15px;
  font-weight:700;
  color:#111;
}

.message-content span{
  display:block;
  margin-top:6px;
  font-size:14px;
  color:#111;
}

.message-hidden{
  display:block;
}

.toggle-message-btn{
  display:none;
}

/* ================= SECTION ================= */

.section-heading{
  text-align:center;
  max-width:820px;
  margin:0 auto 60px;
}

.section-heading h2{
  font-size:32px;
  font-weight:500;
  color:#111;
  margin-bottom:18px;
}

.section-heading p{
  font-size:14px;
  line-height:1.85;
  color:#444;
  margin:0 auto 10px;
  max-width:720px;
}
  /* ================= CAPABILITY GRID ================= */

.capability-grid{
  display:grid;
  grid-template-columns:repeat(5,minmax(0,1fr));
  gap:32px 22px;
  margin-bottom:90px;
}

.capability-card{
  display:flex;
  flex-direction:column;
}
.capability-image{
  position:relative;
  width:100%;
  aspect-ratio:1;
  overflow:hidden;
  border-radius:0;
  background:#f3f3f3;
}

.capability-img{
  object-fit:cover;
}

.capability-content{
  padding-top:18px;
}

.capability-content h3{
  font-size:14px;
  font-weight:700;
  color:#111;
  margin-bottom:14px;
}

.capability-content p{
  font-size:12px;
  line-height:1.75;
  color:#555;
}

/* ================= INFRA ================= */

.infra-section{
  display:grid;
  grid-template-columns:420px 1fr;
  gap:60px;
  align-items:start;
  margin-bottom:90px;
}

.infra-left h2{
  margin:0;
  font-size:34px;
  font-weight:600;
  line-height:1.15;
  color:#111;
}

.infra-right{
  max-width:760px;
}

.infra-right p{
  margin:0 0 26px;
  font-size:15px;
  line-height:1.;
  color:#333;
}

.infra-right ul{
  margin:0;
  padding:0;
  list-style:none;
}

.infra-right li{
  position:relative;
  padding-left:18px;
  margin-bottom:12px;
  font-size:15px;
  line-height:1;
  color:#333;
}

.infra-right li::before{
  content:"➜";
  position:absolute;
  left:0;
  top:0;
  color:#333;
}
/* ================= VALUES ================= */

.values-section{
  margin-bottom:90px;
}

.values-section h2{
  font-size:34px;
  line-height:1.45;
  color:#111;
  margin:18px 0 50px;
}

.values-table{
  width:100%;
}

.value-row{
  display:grid;
  grid-template-columns:110px 380px 1fr;
  align-items:center;
  min-height:110px;
  border-bottom:1px solid #D9D9D9;
}

.value-row:last-child{
  border-bottom:none;
}

.value-number,
.value-title,
.value-text{
  padding:0 22px;
  display:flex;
  align-items:center;
  height:100%;
}

.value-number{
  font-size:22px;
  font-weight:600;
  color:#111;
}

.value-title{
  font-size:17px;
  font-weight:600;
  color:#111;
}

.value-text{
  font-size:14px;
  line-height:1.8;
  color:#333;
}
  .value-row{
  transition: background .3s ease;
  cursor: pointer;
}

.value-row:hover{
  background:#E6FFCF;
}

/* ================= MISSION & VISION ================= */

.mission-vision{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:0;
  margin-top:90px;
  margin-bottom:70px;
}

.mission,
.vision{
  padding:0 60px 0 0;
}

.vision{
  padding:0 0 0 60px;
  border-left:1px solid #D9D9D9;
}

.mission h2,
.vision h2{
  margin:0 0 28px;
  font-size:34px;
  font-weight:600;
  color:#111;
  line-height:1.2;
}

.mission p,
.vision p{
  margin:0;
  font-size:15px;
  line-height:1.6;
  color:#333;
  max-width:560px;
}

.bottom-divider{
  width:100%;
  border-bottom:1px solid #D9D9D9;
}

/* ================= BOTTOM ================= */

.bottom-divider{
  border-bottom:1px solid #D8D8D8;
}
  .slider-dots{
  display:none;
}

.slider-dots .dot{
  width:7px;
  height:7px;
  border-radius:50%;
  background:#D5D5D5;
  transition:.3s ease;
}

.slider-dots .dot.active{
  width:24px;
  border-radius:20px;
  background:#649933;
}

/* ================= RESPONSIVE ================= */

@media(max-width:1200px){

.capability-grid{
  grid-template-columns:repeat(5,1fr);
  gap:26px 18px;
}

.capability-image{
  max-width:180px;
}

.message-card{
  grid-template-columns:260px 1fr;
  gap:42px;
}

.message-image{
  width:240px;
  height:320px;
}

}

@media(max-width:992px){

.container{
  padding:0 24px;
}

/* Hero */

.hero{
  grid-template-columns:1fr;
  grid-template-areas:
    "eyebrow"
    "title"
    "content";
  row-gap:18px;
}

.who-section,
.infra-section,
.message-card,
.mission-vision{
  grid-template-columns:1fr;
  gap:35px;
}

.hero-left,
.who-left,
.infra-left,
.hero-right,
.who-right,
.infra-right{
  max-width:100%;
}

/* Manufacturing */

.capability-grid{
  grid-template-columns:repeat(2,1fr);
  gap:32px 20px;
}

.capability-card{
  align-items:center;
  text-align:left;
}

.capability-image{
  width:100%;
  max-width:220px;
  aspect-ratio:1;
}

.capability-content{
  width:100%;
  max-width:220px;
}

.capability-content h3{
  font-size:15px;
}

.capability-content p{
  font-size:13px;
  line-height:1.7;
}

/* Values */

.value-row{
  grid-template-columns:90px 180px 1fr;
}

/* Mission */

.mission-vision{
  grid-template-columns:1fr 1fr;
  gap:18px;
}

.mission,
.vision{
  padding:24px 18px;
  border:none;
  background:#F9FBF4;
  border-radius:16px;
}

.vision{
  border:none;
}

.mission h2,
.vision h2{
  font-size:30px;
}

/* Message */

.message-card{
  grid-template-columns:1fr;
}

.message-image{
  width:220px;
  height:280px;
  margin:auto;
}
  .infra-section{
  grid-template-columns:1fr;
  gap:30px;
}

.infra-left h2{
  font-size:42px;
}
 

}

@media(max-width:768px){

.about-page{
  padding:60px 0;
}

.container{
  padding:0 18px;
}

.hero-left h1,
.who-left h2,
.message-content h2,
.section-heading h2,
.values-section h2,
.infra-left h2,
.mission h2,
.vision h2{
  font-size:28px;
}

/* Manufacturing */

.capability-slider{
  width:100%;
  overflow-x:auto;
  overflow-y:hidden;
  -webkit-overflow-scrolling:touch;
  scrollbar-width:none;
  touch-action:pan-x;
}

.capability-slider::-webkit-scrollbar{
  display:none;
}

.capability-grid{
  display:flex;
  flex-wrap:nowrap;
  gap:16px;
  width:max-content;
  min-width:100%;
  padding:0;
  margin-bottom:0;
}

.capability-card{
  flex:0 0 110px;
  width:110px;
  text-align:center;
}

.capability-image{
  width:110px;
  height:110px;
}

.capability-content{
  padding-top:10px;
}

.capability-content h3{
  font-size:12px;
  line-height:1.4;
  margin-bottom:0;
}

.capability-content p{
  display:none;
}

/* Values */

.value-row{
  grid-template-columns:1fr;
}

.value-number,
.value-title,
.value-text{
  padding:18px;
}

.value-number{
  font-size:20px;
}

/* Others */

.building-image{
  margin-bottom:60px;
}

.message-card,
.infra-section,
.values-section{
  margin-bottom:60px;
}
  .message-image{
  width:100%;
  height:380px;
  margin:0;
  border-radius:16px;
}

.hero,
.who-section{
  margin-bottom:50px;
}
  .infra-left h2{
  font-size:34px;
}

.infra-right p{
  font-size:14px;
}

.infra-right li{
  font-size:14px;
  line-height:1.7;
}
  .mission-vision{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:14px;
  margin-top:60px;
  margin-bottom:60px;
}

.mission,
.vision{
  padding:20px 16px;
  background:#F9FBF4;
  border-radius:16px;
  border:1px solid #E6EEDC;
}

.mission h2,
.vision h2{
  font-size:20px;
  margin-bottom:12px;
}

.mission p,
.vision p{
  font-size:13px;
  line-height:1.7;
}
  .message-preview{
  display:block;
}

.message-hidden{
  display:none;
  margin-top:12px;
}

.message-hidden.open{
  display:block;
}

.toggle-message-btn{
  display:inline-block;
  background:none;
  border:none;
  padding:0;
  cursor:pointer;
  color:#649933;
  font-size:15px;
  font-weight:600;
  margin:12px 0;
}
  .value-row:active{
  background:#E6FFCF;
}
.slider-dots{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:8px;
  margin:28px 0 28px;
  padding:0;
}

}

@media(max-width:480px){

.container{
  padding:0 16px;
}

.hero-left h1,
.who-left h2,
.message-content h2,
.section-heading h2,
.values-section h2,
.infra-left h2,
.mission h2,
.vision h2{
  font-size:24px;
}

/* Manufacturing */

.capability-card{
  width:100px;
}

.capability-image{
  width:100px;
  height:100px;
}

.capability-content h3{
  font-size:11px;
}

/* Typography */

.hero-right p,
.who-right p,
.message-content p,
.infra-right p,
.value-text,
.mission p,
.vision p{
  font-size:13px;
  line-height:1.8;
}

.message-image{
  width:100%;
  height:320px;
}
  .infra-left h2{
  font-size:28px;
  line-height:1.2;
}

.infra-right p{
  font-size:13px;
}

.infra-right li{
  font-size:13px;
  margin-bottom:10px;
}
 .mission-vision{
  grid-template-columns:1fr 1fr;
  gap:10px;
}

.mission,
.vision{
  padding:16px 12px;
  border-radius:14px;
}

.mission h2,
.vision h2{
  font-size:17px;
  margin-bottom:10px;
}

.mission p,
.vision p{
  font-size:12px;
  line-height:1.6;
}

}
`}</style>
</section>
);
}