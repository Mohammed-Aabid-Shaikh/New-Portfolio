import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS Headers for Serverless
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const htmlTemplate = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);">
        <!-- Header -->
        <div style="background-color: #000000; color: #ffffff; padding: 40px 32px; text-align: center;">
          <h2 style="margin: 0; font-size: 28px; font-weight: 800; letter-spacing: 4px; text-transform: uppercase;">New Inquiry</h2>
          <p style="margin: 12px 0 0; font-size: 14px; opacity: 0.7; letter-spacing: 1px;">PORTFOLIO DIRECT MESSAGE</p>
        </div>
        
        <!-- Body -->
        <div style="padding: 40px 32px; background-color: #ffffff;">
          <div style="margin-bottom: 28px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Sender Name</p>
            <p style="margin: 0; font-size: 20px; color: #111827; font-weight: 600;">${name}</p>
          </div>
          
          <div style="margin-bottom: 28px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Email Address</p>
            <a href="mailto:${email}" style="margin: 0; font-size: 18px; color: #000000; font-weight: 700; text-decoration: none; border-bottom: 2px solid #000000;">${email}</a>
          </div>
          
          <div style="margin-bottom: 32px;">
            <p style="margin: 0 0 6px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Subject</p>
            <p style="margin: 0; font-size: 18px; color: #111827;">${subject || 'New Portfolio Inquiry'}</p>
          </div>
          
          <!-- Message Block -->
          <div style="margin-top: 40px; padding-top: 40px; border-top: 1px solid #f3f4f6;">
            <p style="margin: 0 0 16px; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Message</p>
            <div style="background-color: #fafafa; padding: 24px; border-radius: 12px; border: 1px solid #f3f4f6;">
              <p style="margin: 0; font-size: 16px; color: #374151; line-height: 1.8; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
        
        <!-- Footer -->
        <div style="background-color: #fafafa; padding: 24px; text-align: center; border-top: 1px solid #e5e7eb;">
          <p style="margin: 0; font-size: 12px; color: #9ca3af; font-weight: 500;">Sent securely via Nodemailer from your Portfolio.</p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Sends the email to yourself
      replyTo: email,
      subject: `Portfolio Contact: ${subject || 'New Message'} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: htmlTemplate,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
}
