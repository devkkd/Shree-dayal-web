import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      fullName,
      company,
      country,
      email,
      phone,
      category,
      message,
    } = body;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Mail to Business
    await transporter.sendMail({
      from: `"Shree Dayal Fashions LLP" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,

      subject: `New Contact Enquiry - ${fullName}`,

      html: `
      <div style="font-family:Arial;padding:25px">

        <h2 style="color:#649933">
          New Contact Enquiry
        </h2>

        <table cellpadding="10" cellspacing="0" border="1"
        style="border-collapse:collapse;width:100%;">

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
            <td><b>Product Category</b></td>
            <td>${category}</td>
          </tr>

          <tr>
            <td><b>Message</b></td>
            <td>${message}</td>
          </tr>

        </table>

      </div>
      `,
    });

    // Auto Reply
    await transporter.sendMail({
      from: `"Shree Dayal Fashions LLP" <${process.env.SMTP_USER}>`,
      to: email,

      subject: "Thank You For Contacting Us",

      html: `
      <div style="font-family:Arial;padding:30px">

        <h2 style="color:#649933">
          Thank You, ${fullName}
        </h2>

        <p>
          We have successfully received your enquiry.
        </p>

        <p>
          Our team will get back to you within
          <strong>24–48 business hours.</strong>
        </p>

        <br>

        <h3>Shree Dayal Fashions LLP</h3>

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