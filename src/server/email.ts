import type { BookingRecord, EnquiryRecord } from '../types/platform.ts';

export interface NotificationResult {
  customerEmailSent: boolean;
  adminEmailSent: boolean;
  providerConfigured: boolean;
}

async function sendResendEmail(payload: {
  to: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const from = (process.env.RESEND_FROM_EMAIL || 'bookings@albioncoachways.co.uk').trim();
  if (!apiKey) return false;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        subject: payload.subject,
        text: payload.text,
      }),
    });
    return response.ok;
  } catch (err) {
    console.error('Resend notification error:', err instanceof Error ? err.message : 'Unknown error');
    return false;
  }
}

export async function dispatchBookingNotifications(
  booking: BookingRecord,
): Promise<NotificationResult> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return {
      customerEmailSent: false,
      adminEmailSent: false,
      providerConfigured: false,
    };
  }

  const adminRecipient = (
    process.env.ADMIN_NOTIFICATION_EMAIL || 'dispatch@albioncoachways.co.uk'
  ).trim();

  const customerText = [
    `Dear ${booking.fullName},`,
    '',
    `Thank you for submitting a bus & coach hire quotation request with Albion Coachways.`,
    `Your reference number is: ${booking.referenceCode}`,
    `Current status: ${booking.status} (Quotation Request)`,
    '',
    `Journey Summary:`,
    `- Pickup: ${booking.pickupLocation}`,
    `- Destination: ${booking.destination}`,
    `- Pickup Date & Time: ${booking.pickupDate} at ${booking.pickupTime}`,
    booking.returnDate
      ? `- Return Date & Time: ${booking.returnDate} at ${booking.returnTime || 'TBC'}`
      : null,
    `- Passengers: ${booking.passengerCount}`,
    `- Requested Vehicle: ${booking.vehicleType}`,
    `- Journey Type: ${booking.journeyType}`,
    '',
    `Important: This acknowledgement confirms receipt of your quotation request. Our UK operations team reviews vehicle availability, driver hours, and exact routing before issuing a written quotation and confirmation.`,
    '',
    `Albion Coachways Dispatch Desk`,
  ]
    .filter(Boolean)
    .join('\n');

  const adminText = [
    `New UK Coach Hire Quotation Request: ${booking.referenceCode}`,
    `Passenger Count: ${booking.passengerCount} | Vehicle: ${booking.vehicleType}`,
    `Route: ${booking.pickupLocation} -> ${booking.destination} (${booking.journeyType})`,
    `Pickup: ${booking.pickupDate} ${booking.pickupTime}`,
    `Review full customer details inside the secure Admin Dashboard.`,
  ].join('\n');

  const [customerEmailSent, adminEmailSent] = await Promise.all([
    sendResendEmail({
      to: booking.email,
      subject: `Quotation Request Received (${booking.referenceCode}) – Albion Coachways`,
      text: customerText,
    }),
    sendResendEmail({
      to: adminRecipient,
      subject: `[New Quote Request] ${booking.referenceCode} – ${booking.pickupLocation} to ${booking.destination}`,
      text: adminText,
    }),
  ]);

  return {
    customerEmailSent,
    adminEmailSent,
    providerConfigured: true,
  };
}

export async function dispatchContactNotifications(
  enquiry: EnquiryRecord,
): Promise<NotificationResult> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return {
      customerEmailSent: false,
      adminEmailSent: false,
      providerConfigured: false,
    };
  }

  const adminRecipient = (
    process.env.ADMIN_NOTIFICATION_EMAIL || 'dispatch@albioncoachways.co.uk'
  ).trim();

  const [customerEmailSent, adminEmailSent] = await Promise.all([
    sendResendEmail({
      to: enquiry.email,
      subject: `Enquiry Received (${enquiry.referenceCode}) – Albion Coachways`,
      text: `Dear ${enquiry.fullName},\n\nWe have logged your enquiry (${enquiry.referenceCode}) regarding "${enquiry.subject}". Our UK customer support desk will reply shortly.\n\nAlbion Coachways`,
    }),
    sendResendEmail({
      to: adminRecipient,
      subject: `[Customer Enquiry] ${enquiry.referenceCode} – ${enquiry.subject}`,
      text: `New customer enquiry ${enquiry.referenceCode} logged. Open the Admin Dashboard to review and respond.`,
    }),
  ]);

  return {
    customerEmailSent,
    adminEmailSent,
    providerConfigured: true,
  };
}
