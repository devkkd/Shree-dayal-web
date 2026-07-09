import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const fullName = formData.get("fullName");
    const company = formData.get("company");
    const country = formData.get("country");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const product = formData.get("product");
    const quantity = formData.get("quantity");
    const message = formData.get("message");

    const image = formData.get("image");

    // SMTP Transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Attachment
    let attachments = [];

    if (image && typeof image === "object") {
      const bytes = await image.arrayBuffer();

      attachments.push({
        filename: image.name,
        content: Buffer.from(bytes),
      });
    }

    // Business Email
    await transporter.sendMail({
      from: `"Dada Exports Website" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,

      subject: `New Wholesale Enquiry - ${fullName}`,

      html: `
      <div style="font-family:Arial;padding:25px">

      <h2 style="color:#649933">
      New Wholesale Enquiry
      </h2>

      <table cellpadding="10" cellspacing="0" border="1" style="border-collapse:collapse;width:100%">
      <tr>
      <td><b>Name</b></td>
      <td>${fullName}</td>
      </tr>

      <tr>
      <td><b>Company</b></td>
      <td>${company}</td>
      </tr>

      <tr>
      <td><b>Country</b></td>
      <td>${country}</td>
      </tr>

      <tr>
      <td><b>Email</b></td>
      <td>${email}</td>
      </tr>

      <tr>
      <td><b>Phone</b></td>
      <td>${phone}</td>
      </tr>

      <tr>
      <td><b>Product</b></td>
      <td>${product}</td>
      </tr>

      <tr>
      <td><b>Quantity</b></td>
      <td>${quantity}</td>
      </tr>

      <tr>
      <td><b>Message</b></td>
      <td>${message}</td>
      </tr>

      </table>

      <br>

      <p>
      Attached reference image is included with this enquiry.
      </p>

      </div>
      `,

      attachments,
    });

    // Customer Auto Reply
    await transporter.sendMail({
      from: `"Dada Exports" <${process.env.SMTP_USER}>`,
      to: email,

      subject: "Thank You For Your Enquiry",

      html: `
      <div style="font-family:Arial;padding:30px">

      <h2 style="color:#649933">
      Thank You, ${fullName}
      </h2>

      <p>
      We have successfully received your enquiry.
      </p>

      <p>
      Our merchandising team will review your requirements and contact you shortly.
      </p>

      <hr>

      <h3>Dada Exports</h3>

      <p>
      Premium Women's Garment Manufacturer & Exporter
      </p>

      </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Email Sent Successfully",
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}