import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60_000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW;
  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter(t => t > windowStart);
  if (recent.length >= MAX_REQUESTS) return true;
  rateLimitMap.set(ip, [...recent, now]);
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many messages sent. Please wait a moment before sending another.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = body.name || body.recruiterName || 'Portfolio Visitor';
    const email = body.email || body.recruiterEmail;
    const subject = body.subject || 'Portfolio Inquiry / Job Opportunity';
    const message = body.message;

    if (!email || !message || typeof email !== 'string' || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Email and message are required.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const cleanName = String(name).trim().slice(0, 100);
    const cleanSubject = String(subject).trim().slice(0, 150);
    const cleanMessage = String(message).trim().slice(0, 5000);

    // Support all standard Vercel environment variable naming conventions
    const emailUser =
      process.env.EMAIL_USER ||
      process.env.GMAIL_USER ||
      process.env.SMTP_USER ||
      process.env.MAIL_USER;

    const emailPass =
      process.env.EMAIL_PASS ||
      process.env.EMAIL_PASSWORD ||
      process.env.GMAIL_PASS ||
      process.env.GMAIL_APP_PASSWORD ||
      process.env.SMTP_PASS ||
      process.env.SMTP_PASSWORD;

    const toEmail =
      process.env.EMAIL_TO ||
      process.env.RECEIVER_EMAIL ||
      'vaibhavraghav108@gmail.com';

    if (!emailUser || !emailPass) {
      console.error('Email credentials missing on server. Check Vercel environment variables.');
      return NextResponse.json(
        { error: 'Email service credentials not found on server.' },
        { status: 503 }
      );
    }

    // Gmail SMTP Transporter with whitespace-stripped app password
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: emailUser.trim(),
        pass: emailPass.replace(/\s+/g, '').trim(),
      },
    });

    const mailOptions = {
      from: `"Portfolio Contact Form" <${emailUser.trim()}>`,
      to: toEmail.trim(),
      replyTo: `"${cleanName}" <${cleanEmail}>`,
      subject: `⚡ Portfolio Contact: ${cleanSubject} [from ${cleanName}]`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0c0d12; color: #f1f5f9; border-radius: 16px; border: 1px solid #b74b4b;">
          <div style="border-bottom: 1px solid rgba(183, 75, 75, 0.4); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #ff4d4d; margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.5px;">🔔 New Message Received from Portfolio</h2>
            <p style="margin: 4px 0 0 0; font-size: 12px; color: #94a3b8; font-family: monospace;">vaibhavraghav.com / contact</p>
          </div>
          <div style="margin-bottom: 16px; background: #161722; padding: 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.06);">
            <p style="margin: 0 0 8px 0; font-size: 14px;"><strong style="color: #94a3b8;">Sender Name:</strong> <span style="color: #ffffff; font-weight: 600;">${cleanName}</span></p>
            <p style="margin: 0 0 8px 0; font-size: 14px;"><strong style="color: #94a3b8;">Sender Email:</strong> <a href="mailto:${cleanEmail}" style="color: #38bdf8; text-decoration: none;">${cleanEmail}</a></p>
            <p style="margin: 0; font-size: 14px;"><strong style="color: #94a3b8;">Subject:</strong> <span style="color: #ffffff;">${cleanSubject}</span></p>
          </div>
          <div style="background: #161722; padding: 20px; border-radius: 10px; margin-bottom: 20px; border: 1px solid rgba(255, 255, 255, 0.06);">
            <p style="margin: 0 0 8px 0; font-size: 11px; color: #b74b4b; text-transform: uppercase; font-weight: 700; letter-spacing: 1px; font-family: monospace;">Message Content:</p>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #e2e8f0; white-space: pre-wrap;">${cleanMessage}</p>
          </div>
          <div style="text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 18px;">
            <a href="mailto:${cleanEmail}?subject=${encodeURIComponent("Re: " + cleanSubject)}" style="display: inline-block; background: #b74b4b; color: #000000; font-weight: 800; font-size: 13px; padding: 12px 28px; border-radius: 9999px; text-decoration: none; box-shadow: 0 0 20px rgba(183, 75, 75, 0.5);">Reply Directly to ${cleanName} &rarr;</a>
          </div>
        </div>
      `,
      text: `New Portfolio Message from ${cleanName} (${cleanEmail}):\n\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: 'Message sent directly to inbox!' }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Failed to send email:', message);
    return NextResponse.json(
      { error: `Failed to send message: ${message}` },
      { status: 500 }
    );
  }
}
