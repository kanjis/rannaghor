import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!sig || !webhookSecret || !stripeKey) {
    return NextResponse.json({ error: "Missing webhook configuration" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const stripe = new Stripe(stripeKey);
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata || {};

    const customerName = metadata.customerName || "Customer";
    const customerEmail = metadata.customerEmail || "";
    const customerPhone = metadata.customerPhone || "";
    const customerNotes = metadata.customerNotes || "";
    const orderItems = JSON.parse(metadata.orderItems || "[]");
    const orderTotal = metadata.orderTotal || "0";

    const orderLines = orderItems
      .map(
        (i: { name: string; price: number; quantity: number }) =>
          `- ${i.name} × ${i.quantity} @ $${i.price.toFixed(2)} = $${(i.price * i.quantity).toFixed(2)}`
      )
      .join("\n");

    const restaurantEmail = process.env.ORDER_NOTIFICATION_EMAIL;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    if (restaurantEmail && resendKey) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: fromEmail,
        to: restaurantEmail,
        subject: `New Order from ${customerName}`,
        text: `
New order received!

Customer: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}
Notes: ${customerNotes || "(none)"}

Order:
${orderLines}

Total: $${orderTotal}
        `.trim(),
      });
    }
  }

  return NextResponse.json({ received: true });
}
