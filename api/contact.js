// Vercel serverless function: receives the contact form and emails it to your Gmail.
// Needs two environment variables in Vercel: GMAIL_USER and GMAIL_APP_PASSWORD.
const nodemailer = require('nodemailer');

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: bots fill this hidden field

  const name = clean(b.name, 100);
  const email = clean(b.email, 200);
  const firm = clean(b.firm, 150);
  const country = clean(b.country, 50);
  const question = String(b.question ?? '').trim().slice(0, 5000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please add your name and a valid email.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: `"Visa Media website" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `New enquiry from ${name}${firm ? ' (' + firm + ')' : ''}`,
      text: `Name: ${name}\nEmail: ${email}\nLaw firm: ${firm || '-'}\nCountry: ${country || '-'}\n\n${question || '(no message)'}`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: 'Sending failed. Please try again later.' });
  }
};
