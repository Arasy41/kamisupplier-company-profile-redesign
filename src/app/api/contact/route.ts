import { NextResponse } from "next/server";
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from "@/data/company";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  needType?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{8,20}$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  // Basic spam honeypot check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_REJECTED", message: "Permintaan tidak dapat diproses." },
      { status: 400 }
    );
  }

  const fullName = (body.fullName ?? "").trim();
  const companyName = (body.companyName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const needType = (body.needType ?? "Pengadaan Barang & Supplier").trim();
  const message = (body.message ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Nama lengkap wajib diisi (minimal 2 karakter).";
  }

  if (!email && !phone) {
    fieldErrors.contact = "Isi setidaknya alamat email atau nomor telepon/WhatsApp yang dapat dihubungi.";
  }

  if (email && !EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Format alamat email belum sesuai.";
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    fieldErrors.phone = "Format nomor telepon belum sesuai (8–20 digit).";
  }

  if (message.length < 10) {
    fieldErrors.message = "Mohon jelaskan kebutuhan Anda minimal 10 karakter.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Mohon periksa kembali isian formulir Anda.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const formattedSummary = [
    `Halo tim ${COMPANY.name},`,
    "",
    `Nama: ${fullName}`,
    companyName ? `Perusahaan: ${companyName}` : null,
    email ? `Email: ${email}` : null,
    phone ? `Telepon/WA: ${phone}` : null,
    `Jenis Kebutuhan: ${needType}`,
    "",
    "Detail Kebutuhan:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappFallbackUrl = buildWhatsAppUrl(formattedSummary);
  const mailtoFallbackUrl = buildMailtoUrl(
    `[Inquiry Website] ${needType} - ${companyName || fullName}`,
    formattedSummary
  );

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_NOT_CONFIGURED",
        message:
          "Server pengiriman email otomatis belum dikonfigurasi. Agar pesan Anda langsung diterima tim kami, silakan lanjutkan melalui WhatsApp atau aplikasi email dengan detail yang sudah terisi.",
        whatsappFallbackUrl,
        mailtoFallbackUrl,
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "kamisupplier-web",
        submittedAt: new Date().toISOString(),
        fullName,
        companyName,
        email,
        phone,
        needType,
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "UPSTREAM_FAILED",
          message:
            "Pengiriman ke sistem penerima sedang terkendala. Silakan gunakan tombol WhatsApp atau email di bawah agar pesan Anda tetap segera diproses.",
          whatsappFallbackUrl,
          mailtoFallbackUrl,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        code: "SENT",
        message:
          "Permintaan Anda telah berhasil diteruskan ke tim KAMISUPPLIER. Kami akan menghubungi Anda sesuai jam operasional.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "UPSTREAM_UNREACHABLE",
        message:
          "Terjadi gangguan koneksi saat mengirim formulir. Anda tetap dapat mengirim detail yang sama langsung via WhatsApp atau email.",
        whatsappFallbackUrl,
        mailtoFallbackUrl,
      },
      { status: 502 }
    );
  }
}
