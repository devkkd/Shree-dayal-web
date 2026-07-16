"use client";

import Image from "next/image";

import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
});

const processData = [
    {
        step: "Step 1",
        title: "Design & Sampling",
        image: "/process/22.png",
        paragraphs: [
            "Our design process begins with our in-house design team developing new styles in line with the latest international trend forecasting.",

            "Patterns are created using our CAD pattern making system for precision and consistency.",

            "Pre-production samples are developed on our dedicated sampling division and submitted to the buyers for approval before bulk production commences."
        ]
    },

    {
        step: "Step 2",
        title: "Fabric & Accessories Sourcing",
        image: "/process/19.png",
        paragraphs: [
            "All fabrics spanning woven and knitted, cotton, rayon blends, poly chiffon, georgette, crepes, and more are sourced from trusted suppliers and stored in our organised in-house fabric store.",

            "Trim and accessories are managed through our dedicated trim and accessories store, ensuring no production delays due to material shortage."
        ]
    },

    {
        step: "Step 3",
        title: "Cutting",
        image: "/process/18.png",
        paragraphs: [
            "Fabric spreading and cutting is performed in our dedicated cutting division using 4 fabric cutting machines, operated by skilled cutters who ensure accurate cut panels with minimal wastage.",

            "Every cut bundle is tagged and tracked from this point through to final packaging."
        ]
    },

    {
        step: "Step 4",
        title: "Stitching",
        image: "/process/new16.png",
        paragraphs: [
            "Our stitching floor is equipped with 300 single needle machines, 20 overlock, attaching machines, button hole machines, fusing machines, 2 heavy duty machines, and 4 suction irons—supported by electric trimming machines powered by generator floor managers.",

            "Every style is time-method engineered to maximise efficiency while maintaining quality standards."
        ]
    },

    {
        step: "Step 5",
        title: "Embroidery & Embellishment",
        image: "/process/15.png",
        paragraphs: [
            "Our dedicated embroidery unit houses computerised multi-head embroidery machines capable of producing consistent, high-quality embroidered motifs across large production runs.",

            "Hand embroidery, beadwork, sequins, kantha work, and adda work are executed by our artisan teams for intricate, luxury handcrafted detailing."
        ]
    },

    {
        step: "Step 6",
        title: "Thread Cutting & Finishing",
        image: "/process/14.png",
        paragraphs: [
            "Following stitching and embellishment, all garments pass through our thread-cutting and finishing division where loose threads are trimmed, seams are inspected, and every finishing detail is completed to specification.",

            "This step ensures every garment presented for inspection meets our quality standards."
        ]
    },

    {
        step: "Step 7",
        title: "Checking & Spotting",
        image: "/process/13.png",
        paragraphs: [
            "Our dedicated checking and spotting division inspects every garment against buyer specification for stitch quality, measurement accuracy, print and embroidery standards, and overall finish.",

            "Any identified defects are addressed before the garment proceeds to pressing.",
            "Stain spotting and removal is conducted in this division using appropriate spotting agents."
        ]
    },

    {
        step: "Step 8",
        title: "Press & Packing",
        image: "/process/new10.png",
        paragraphs: [
            "Garments are pressed to a high standard using 12 steam irons and 2 flat folding machines, then packed according to buyer specifications whether individually polybagged, hanger packed, or bulk carton packed.",

            "Our packing team ensures all labelling, tagging, and export packaging requirements are met precisely."
        ]
    },

    {
        step: "Step 9",
        title: "Needle Detector & Dispatch",
        image: "/process/12.png",
        paragraphs: [
            "Every garment passes through our needle detector machine before final dispatch as the final quality check. The machine detects even the smallest metallic fragments to ensure it is free from hidden products.",

            "This is a standard requirement for export to most international markets and reflects our commitment to complete product safety.",
            " Cleared garments are moved to our dispatch area and prepared for export shipment with full documentation."
        ]
    },
];

export default function ProcessPage() {

    return (

        <section className={plusJakarta.className}>

            <div className="process-page">

                <div className="container">

                    {/* ================= HERO ================= */}

                    <div className="hero">

                        <div className="hero-left">

                            <span
                                style={{
                                    display: "block",
                                    fontSize: "18px",
                                    fontWeight: 600,
                                    color: "#649933",
                                    marginBottom: "40px"
                                }}
                            >
                                Our Process
                            </span>

                            <h1>
                                Our Production
                                <br />
                                Workflow
                            </h1>

                        </div>

                        <div className="hero-right">

                            <p>

                                Every order at our facility passes through a structured,

                                end-to-end production process across our specialized divisions.

                            </p>

                        </div>

                    </div>

                    <div className="workflow-wrapper">
                        {processData.map((item, index) => (

                            <div
                                key={index}
                                className="process-card"
                            >

                                {/* LEFT */}

                                <div className="process-left">

                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: "16px",
                                            marginBottom: "18px"
                                        }}
                                    >

                                        <span
                                            style={{
                                                fontSize: "18px",
                                                fontWeight: "600",
                                                color: "#111",
                                                minWidth: "46px"
                                            }}
                                        >
                                            {item.step}
                                        </span>

                                        <div>

                                            <h2
                                                style={{
                                                    margin: "0 0 12px",
                                                    fontSize: "22px",
                                                    fontWeight: "700",
                                                    lineHeight: "1.2",
                                                    color: "#111"
                                                }}
                                            >
                                                {item.title}
                                            </h2>

                                        </div>

                                    </div>

                                    {item.paragraphs.map((text, i) => (

                                        <p
                                            key={i}
                                            style={{
                                                margin: "0 0 18px 74px",
                                                fontSize: "14px",
                                                lineHeight: "1.9",
                                                color: "#555",
                                                fontWeight: "400"
                                            }}
                                        >
                                            {text}
                                        </p>

                                    ))}

                                </div>

                                {/* RIGHT */}

                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: "230px",
                                        borderRadius: "0px",
                                        overflow: "hidden",
                                        background: "#F5F5F5"
                                    }}
                                >

                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        style={{
                                            objectFit: "cover"
                                        }}
                                    />

                                </div>

                            </div>

                        ))}
                        <div className="process-divider"></div>
                        {/* ================= LAST SECTION ================= */}

                        <div className="world-section">

                            <div className="world-left">



                                <h2
                                    style={{
                                        margin: 0,
                                        fontSize: "30px",
                                        lineHeight: "1.75",
                                        fontWeight: 600,
                                        color: "#111",
                                    }}
                                >
                                    From Our Workshop To
                                    <br />
                                    The World
                                </h2>

                            </div>

                            <div className="world-right">

                                <p>
                                    The result of this nine-step production process is a garment that carries
                                    both the soul of Jaipur’s craft heritage and the precision of a modern
                                    export manufacturing operation.
                                </p>

                                <p>
                                    With a monthly capacity of <strong>60,000 pieces per month</strong> and
                                    over three decades of experience,
                                    <strong> Shree Dayal Fashions LLP </strong>
                                    is equipped to be your dependable, long-term production partner for ladies
                                    fashion wear.
                                </p>

                                <p>
                                    Interested in placing an order or discussing your collection
                                    requirements? Submit a Price Quote Request or contact our export team
                                    directly.
                                </p>

                            </div>

                        </div>

                        <div className="bottom-border"></div>

                    </div> {/* workflow-wrapper */}

                </div> {/* container */}

                <style jsx>{`
.process-page{
  background:#FFFEFB;
  padding:60px 0;
}

.container{
  max-width:1400px;
  margin:auto;
  padding:0 32px;
}

/* ================= HERO ================= */

.hero{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  margin-bottom:80px;
  width:100%;
}
.hero-left{
  width:420px;
  flex:0 0 420px;
}
.hero-left h1{
  margin:0;
  font-size:35px;
  line-height:1.22;
  font-weight:600;
  color:#0E0E0E;
}

.hero-right{
  flex:1;
  max-width:760px;
  margin-top:72px;   /* Heading ke first line ke equal aayega */
}

.hero-right p{
  margin:0;
  font-size:14px;
  line-height:1.8;
  color:#0E0E0E;
}

/* ================= PROCESS ================= */

.workflow-wrapper{
  display:flex;
  flex-direction:column;
}

.process-card{
  display:grid;
  grid-template-columns:1fr 470px;
  gap:60px;
  align-items:start;
  padding:30px 0;
  
}

.process-card:first-child{
  padding-top:0;
  border-top:none;
}

.process-left{
  width:100%;
}

.process-left p{
  max-width:760px;
}

.process-card img{
  display:block;
}

.process-divider{
  width:100%;
  height:1px;
  background:#DCDCDC;
  margin:10px 0 80px;
}

/* ================= LAST ================= */

.world-section{
  display:grid;
  grid-template-columns:340px 1fr;
  gap:90px;
  align-items:start;
}

.world-right{
  max-width:820px;
}

.world-right p{
  margin:0 0 22px;
  font-size:14px;
  line-height:1.9;
  color:#0E0E0E;
}

.world-right p:last-child{
  margin-bottom:0;
}

.bottom-border{
  margin-top:80px;
  border-bottom:1px solid #D8D8D8;
}

/* ================= 1200 ================= */

@media(max-width:1200px){

.container{
padding:0 24px;
}

.hero,
.world-section{
grid-template-columns:280px 1fr;
gap:60px;
}

.process-card{
grid-template-columns:1fr 380px;
gap:40px;
}

}

/* ================= 992 ================= */

@media(max-width:992px){

.hero,
.world-section{
grid-template-columns:1fr;
gap:30px;
}

.hero-right,
.world-right{
max-width:100%;
}
.hero{
  display:grid;
  grid-template-columns:1fr;
  gap:24px;
}

.hero-left,
.hero-right{
  width:100%;
  max-width:100%;
  flex:none;
}

.hero-right{
  margin-top:0;
}

.process-card{
grid-template-columns:1fr;
gap:28px;
}

.process-card > div:last-child{
order:-1;
}

}

/* ================= 768 ================= */

@media(max-width:768px){

.process-page{
padding:60px 0;
}

.container{
padding:0 18px;
}

.hero{
margin-bottom:50px;
}

.hero-left h1{
font-size:34px;
}

.process-card{
padding:40px 0;
gap:22px;
}

.process-left h2{
font-size:22px !important;
}

.process-left p{
font-size:13px !important;
line-height:1.8 !important;
}

.world-section{
margin-top:10px;
}

.world-right p{
font-size:13px;
line-height:1.8;
}

.bottom-border{
  display:none;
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

.process-card{
padding:34px 0;
}

.process-left h2{
font-size:20px !important;
}

.process-left p{
font-size:12px !important;
line-height:1.7 !important;
}

.world-right p{
font-size:12px;
line-height:1.7;
}

.bottom-border{
  display:none;
}

}
`}</style>

            </div>

        </section>

    );

}