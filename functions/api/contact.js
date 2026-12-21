const jsonResponse = (body, status) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json' },
});

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: { Allow: 'POST, OPTIONS' },
  });
}

export async function onRequestPost(context) {
  if (!context.env.RESEND_API_KEY) {
    return jsonResponse({ success: false, error: 'Email service is not configured' }, 503);
  }

  let formData;
  try {
    formData = await context.request.json();
  } catch (error) {
    console.error('Invalid contact form JSON:', error);
    return jsonResponse({ success: false, error: 'Invalid JSON body' }, 400);
  }

  if (!formData || typeof formData !== 'object' || !formData.name || !formData.email || !formData.subject || !formData.message) {
    return jsonResponse({
      success: false,
      error: 'Missing required fields: name, email, subject, and message are required',
    }, 400);
  }

  const name = escapeHtml(formData.name);
  const email = escapeHtml(formData.email);
  const phone = escapeHtml(formData.phone || 'Not provided');
  const subject = escapeHtml(formData.subject);
  const guests = escapeHtml(formData.guests || 'Not specified');
  const checkIn = escapeHtml(formData.checkIn || 'Not specified');
  const checkOut = escapeHtml(formData.checkOut || 'Not specified');
  const message = escapeHtml(formData.message);

  const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669; border-bottom: 2px solid #059669; padding-bottom: 10px;">
          New Contact Form Submission - The Mountain Breeze Galle
        </h2>

        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Contact Information</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Subject:</strong> ${subject}</p>
        </div>

        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Booking Details</h3>
          <p><strong>Number of Guests:</strong> ${guests}</p>
          <p><strong>Check-in Date:</strong> ${checkIn}</p>
          <p><strong>Check-out Date:</strong> ${checkOut}</p>
        </div>

        <div style="background-color: #fefce8; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Message</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
          <p>This email was sent from the contact form on The Mountain Breeze Galle website.</p>
          <p>Please respond to the customer at: ${email}</p>
          <p><strong>Submitted:</strong> ${new Date().toISOString()}</p>
        </div>
      </div>
    `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'contact@mountainbreezegalle.com',
        to: ['contact@mountainbreezegalle.com'],
        subject: `New Contact Form Submission: ${formData.subject}`,
        reply_to: formData.email,
        html: emailContent,
      }),
    });

    if (!response.ok) {
      console.error('Resend API request failed:', response.status, await response.text());
      return jsonResponse({
        success: false,
        error: 'Failed to send email. Please try again or contact us directly.',
      }, 502);
    }

    const result = await response.json();
    return jsonResponse({ success: true, message: 'Email sent successfully', id: result.id }, 200);
  } catch (error) {
    console.error('Error sending contact email:', error);
    return jsonResponse({
      success: false,
      error: 'Failed to send email. Please try again or contact us directly.',
    }, 502);
  }
}
