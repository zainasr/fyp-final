import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    // Verify transporter configuration
    await transporter.verify();
    
    const mailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

export async function sendOrderConfirmationEmail(
  customerEmail: string,
  customerName: string,
  orderNumber: string,
  orderDetails: any,
  items: any[],
  storeName: string
): Promise<boolean> {
  const formattedItems = items.map(item => `
    • ${item.product_name} ${item.product_sku ? `(${item.product_sku})` : ''}
      Quantity: ${item.quantity}
      Price: $${Number(item.unit_price).toFixed(2)}
      Total: $${Number(item.total_price).toFixed(2)}`
  ).join('');

  const emailSubject = `Order Confirmation - ${orderNumber}`;
  const emailText = `
Dear ${customerName},

Great news! Your order has been confirmed and is being processed.

Order Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Order Number: ${orderNumber}
Order Date: ${new Date(orderDetails.created_at).toLocaleDateString()}
Payment Status: ${orderDetails.payment_status}

Items Ordered:${formattedItems}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Subtotal: $${Number(orderDetails.subtotal).toFixed(2)}
Tax: $${Number(orderDetails.tax_amount || 0).toFixed(2)}
Shipping: $${Number(orderDetails.shipping_amount || 0).toFixed(2)}
Discount: -$${Number(orderDetails.discount_amount || 0).toFixed(2)}
Total: $${Number(orderDetails.total_amount).toFixed(2)}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

We'll send you another email with tracking information once your order ships.

Thank you for your business!

Best regards,
${storeName} Team

If you have any questions about your order, please contact us.
  `;

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <h1 style="color: #333; text-align: center; margin-bottom: 30px;">Order Confirmation</h1>
        
        <p style="color: #666; font-size: 16px; line-height: 1.6;">Dear ${customerName},</p>
        
        <p style="color: #666; font-size: 16px; line-height: 1.6;">Great news! Your order has been confirmed and is being processed.</p>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="color: #333; margin-top: 0;">Order Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Order Number:</strong></td>
              <td style="padding: 8px 0; color: #333;">${orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Order Date:</strong></td>
              <td style="padding: 8px 0; color: #333;">${new Date(orderDetails.created_at).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;"><strong>Payment Status:</strong></td>
              <td style="padding: 8px 0; color: #333;">${orderDetails.payment_status}</td>
            </tr>
          </table>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #333;">Items Ordered</h3>
          ${items.map(item => `
            <div style="border-bottom: 1px solid #eee; padding: 15px 0;">
              <div style="font-weight: bold; color: #333;">${item.product_name} ${item.product_sku ? `(${item.product_sku})` : ''}</div>
              <div style="color: #666; margin-top: 5px;">
                Quantity: ${item.quantity} | 
                Price: $${Number(item.unit_price).toFixed(2)} | 
                Total: $${Number(item.total_price).toFixed(2)}
              </div>
            </div>
          `).join('')}
        </div>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">Order Summary</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 5px 0; color: #666;">Subtotal:</td>
              <td style="padding: 5px 0; color: #333; text-align: right;">$${Number(orderDetails.subtotal).toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; color: #666;">Tax:</td>
              <td style="padding: 5px 0; color: #333; text-align: right;">$${Number(orderDetails.tax_amount || 0).toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; color: #666;">Shipping:</td>
              <td style="padding: 5px 0; color: #333; text-align: right;">$${Number(orderDetails.shipping_amount || 0).toFixed(2)}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; color: #666;">Discount:</td>
              <td style="padding: 5px 0; color: #333; text-align: right;">-$${Number(orderDetails.discount_amount || 0).toFixed(2)}</td>
            </tr>
            <tr style="border-top: 2px solid #333;">
              <td style="padding: 10px 0; color: #333; font-weight: bold; font-size: 18px;">Total:</td>
              <td style="padding: 10px 0; color: #333; font-weight: bold; font-size: 18px; text-align: right;">$${Number(orderDetails.total_amount).toFixed(2)}</td>
            </tr>
          </table>
        </div>
        
        <p style="color: #666; font-size: 16px; line-height: 1.6;">We'll send you another email with tracking information once your order ships.</p>
        
        <p style="color: #666; font-size: 16px; line-height: 1.6;">Thank you for your business!</p>
        
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 14px;">Best regards,<br>${storeName} Team</p>
          <p style="color: #999; font-size: 12px;">If you have any questions about your order, please contact us.</p>
        </div>
      </div>
    </div>
  `;

  return await sendEmail({
    to: customerEmail,
    subject: emailSubject,
    text: emailText,
    html: emailHtml,
  });
}