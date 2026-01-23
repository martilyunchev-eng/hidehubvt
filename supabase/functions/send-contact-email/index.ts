import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

// Log API key status (first 10 chars only for security)
console.log("RESEND_API_KEY status:", RESEND_API_KEY ? `Set (${RESEND_API_KEY.substring(0, 10)}...)` : "NOT SET!");

const resend = new Resend(RESEND_API_KEY);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  type: "contact" | "reservation";
  name: string;
  email: string;
  phone?: string;
  dates?: string;
  message?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: ContactEmailRequest = await req.json();
    const { type, name, email, phone, dates, message, checkIn, checkOut, guests } = data;

    let subject = "";
    let htmlContent = "";

    if (type === "reservation") {
      subject = `Нова заявка за резервация от ${name}`;
      htmlContent = `
        <h2>Нова заявка за директна резервация</h2>
        <p><strong>Име:</strong> ${name}</p>
        <p><strong>Имейл:</strong> ${email}</p>
        <p><strong>Телефон:</strong> ${phone || "Не е посочен"}</p>
        <p><strong>Дата на настаняване:</strong> ${checkIn || "Не е посочена"}</p>
        <p><strong>Дата на напускане:</strong> ${checkOut || "Не е посочена"}</p>
        <p><strong>Брой гости:</strong> ${guests || "Не е посочен"}</p>
        <p><strong>Съобщение:</strong></p>
        <p>${message || "Няма допълнително съобщение"}</p>
      `;
    } else {
      subject = `Ново запитване от ${name}`;
      htmlContent = `
        <h2>Ново запитване от сайта</h2>
        <p><strong>Име:</strong> ${name}</p>
        <p><strong>Имейл:</strong> ${email}</p>
        <p><strong>Телефон:</strong> ${phone || "Не е посочен"}</p>
        <p><strong>Желани дати:</strong> ${dates || "Не са посочени"}</p>
        <p><strong>Съобщение:</strong></p>
        <p>${message || "Няма съобщение"}</p>
      `;
    }

    const emailResponse = await resend.emails.send({
      from: "Hide Hub Guest Apart <noreply@hidehubvt.com>",
      to: ["hide_hub_guest_apart@abv.bg"], // Resend verified email hide_hub_guest_apart@abv.bg
      reply_to: email,
      subject: subject,
      html: htmlContent,
    });

    console.log("Email sent successfully:", JSON.stringify(emailResponse));

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending email:", error);
    console.error("Error details:", JSON.stringify({
      message: error.message,
      name: error.name,
      stack: error.stack,
    }));

    return new Response(
      JSON.stringify({
        error: error.message,
        details: error.toString(),
        hasApiKey: !!RESEND_API_KEY,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
