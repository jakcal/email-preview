export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  html: string;
}

const newsletter = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Newsletter</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      margin: 0;
      padding: 0;
      line-height: 1.6;
      color: #333;
      background: #f1f5f9;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #fff;
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px 20px;
      text-align: center;
    }
    .header h1 { margin: 0 0 8px; font-size: 26px; }
    .content { padding: 30px 20px; }
    .button {
      background: #6366f1;
      color: white;
      padding: 12px 24px;
      text-decoration: none;
      border-radius: 8px;
      display: inline-block;
      font-weight: 600;
    }
    .footer {
      background: #f8fafc;
      padding: 20px;
      text-align: center;
      color: #64748b;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Welcome to Our Newsletter!</h1>
      <p>Discover amazing insights and updates</p>
    </div>
    <div class="content">
      <p>Dear valued subscriber,</p>
      <p>This is a beautiful email preview with modern styling. Edit the HTML on the left to customize your email design.</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="#" class="button">Get Started Today</a>
      </div>
      <p>Thank you for being part of our community!</p>
    </div>
    <div class="footer">
      <p>You received this email because you subscribed to our newsletter.</p>
      <p><a href="#" style="color: #6366f1;">Unsubscribe</a> | <a href="#" style="color: #6366f1;">View in Browser</a></p>
    </div>
  </div>
</body>
</html>`;

const welcome = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome</title>
  <style>
    body { font-family: 'Segoe UI', Roboto, sans-serif; margin: 0; background: #0f172a; color: #e2e8f0; }
    .wrap { max-width: 560px; margin: 0 auto; padding: 48px 24px; text-align: center; }
    .logo { width: 56px; height: 56px; border-radius: 14px; background: linear-gradient(135deg, #22d3ee, #6366f1); margin: 0 auto 24px; }
    h1 { font-size: 28px; margin: 0 0 12px; }
    p { color: #94a3b8; line-height: 1.7; }
    .cta { display: inline-block; margin-top: 24px; padding: 14px 32px; background: #22d3ee; color: #0f172a; font-weight: 700; text-decoration: none; border-radius: 10px; }
    .divider { height: 1px; background: #1e293b; margin: 40px 0; }
    .small { font-size: 13px; color: #64748b; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="logo"></div>
    <h1>You're in. Welcome aboard 👋</h1>
    <p>Thanks for signing up. Your account is ready — jump in and set up your first project in under two minutes.</p>
    <a href="#" class="cta">Open Dashboard</a>
    <div class="divider"></div>
    <p class="small">Need help? Just reply to this email and a human will get back to you.</p>
  </div>
</body>
</html>`;

const receipt = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Receipt</title>
  <style>
    body { font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; margin: 0; background: #f8fafc; color: #1e293b; }
    .card { max-width: 560px; margin: 32px auto; background: #fff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; }
    .top { padding: 28px 32px; border-bottom: 1px solid #e2e8f0; }
    .top h2 { margin: 0; font-size: 20px; }
    .top span { color: #64748b; font-size: 14px; }
    .rows { padding: 8px 32px; }
    .row { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid #f1f5f9; }
    .row:last-child { border-bottom: none; }
    .total { padding: 20px 32px; background: #f8fafc; display: flex; justify-content: space-between; font-weight: 700; font-size: 18px; }
    .muted { color: #64748b; }
  </style>
</head>
<body>
  <div class="card">
    <div class="top">
      <h2>Payment received</h2>
      <span>Order #10482 · July 11, 2026</span>
    </div>
    <div class="rows">
      <div class="row"><span>Pro Plan (monthly)</span><span>$29.00</span></div>
      <div class="row"><span>Extra seats × 2</span><span>$18.00</span></div>
      <div class="row"><span class="muted">Tax</span><span class="muted">$4.70</span></div>
    </div>
    <div class="total"><span>Total</span><span>$51.70</span></div>
  </div>
</body>
</html>`;

const promo = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Promo</title>
  <style>
    body { font-family: 'Segoe UI', Roboto, sans-serif; margin: 0; background: #fff7ed; color: #431407; }
    .hero { max-width: 600px; margin: 0 auto; text-align: center; padding: 56px 24px; }
    .badge { display: inline-block; background: #ea580c; color: #fff; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; letter-spacing: 0.5px; }
    h1 { font-size: 40px; margin: 20px 0 8px; }
    .sub { font-size: 18px; color: #9a3412; }
    .code { display: inline-block; margin: 28px 0; padding: 16px 28px; border: 2px dashed #ea580c; border-radius: 12px; font-size: 22px; font-weight: 800; letter-spacing: 3px; }
    .cta { display: block; max-width: 240px; margin: 0 auto; padding: 16px; background: #ea580c; color: #fff; font-weight: 700; text-decoration: none; border-radius: 10px; }
  </style>
</head>
<body>
  <div class="hero">
    <span class="badge">LIMITED TIME</span>
    <h1>30% OFF Everything</h1>
    <p class="sub">Our biggest sale of the season ends Sunday.</p>
    <div class="code">SAVE30</div>
    <a href="#" class="cta">Shop Now</a>
  </div>
</body>
</html>`;

export const templates: EmailTemplate[] = [
  { id: 'newsletter', name: 'Newsletter', description: 'Gradient header + CTA', html: newsletter },
  { id: 'welcome', name: 'Welcome', description: 'Dark onboarding email', html: welcome },
  { id: 'receipt', name: 'Receipt', description: 'Order confirmation', html: receipt },
  { id: 'promo', name: 'Promo', description: 'Sale / discount code', html: promo },
];

export const defaultHtml = newsletter;
