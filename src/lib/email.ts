import nodemailer from "nodemailer";
import type { ClassLevel } from "./constants";

interface AdmissionEmailData {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: ClassLevel;
  subjects: string[];
}

export async function sendAdmissionEmail(data: AdmissionEmailData) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!host || !user || !pass || !adminEmail) {
    console.warn("SMTP not configured. Skipping admission email.");
    return { sent: false, reason: "SMTP not configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const subject = `New Admission Inquiry – ${data.studentName}`;
  const html = `
    <h2>New Admission Inquiry – NextGen Tuition Classes</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;">
      <tr><td><strong>Student Name</strong></td><td>${data.studentName}</td></tr>
      <tr><td><strong>Parent Name</strong></td><td>${data.parentName}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${data.phone}</td></tr>
      <tr><td><strong>Email</strong></td><td>${data.email}</td></tr>
      <tr><td><strong>Class</strong></td><td>${data.classLevel}</td></tr>
      <tr><td><strong>Subjects</strong></td><td>${data.subjects.join(", ")}</td></tr>
    </table>
    <p style="margin-top:16px;">Submitted at: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
  `;

  await transporter.sendMail({
    from: `"NextGen Tuition Classes" <${user}>`,
    to: adminEmail,
    replyTo: data.email,
    subject,
    html,
  });

  return { sent: true };
}
