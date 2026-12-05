"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";

const NEED_OPTIONS = [
  "Pengadaan Barang & Supplier",
  "Dukungan Kebutuhan Pabrikasi",
  "Logistik & Angkutan Barang",
  "Permintaan Produk Katalog",
  "Lainnya",
] as const;

interface ApiResult {
  ok: boolean;
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  whatsappFallbackUrl?: string;
  mailtoFallbackUrl?: string;
}

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const paramLayanan = searchParams.get("layanan");
  const paramProduk = searchParams.get("produk");

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [needType, setNeedType] = useState<string>(NEED_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [serverResult, setServerResult] = useState<ApiResult | null>(null);

  useEffect(() => {
    if (paramLayanan && NEED_OPTIONS.includes(paramLayanan as (typeof NEED_OPTIONS)[number])) {
      setNeedType(paramLayanan);
    }
    if (paramProduk) {
      setNeedType("Permintaan Produk Katalog");
      setMessage(
        (prev) =>
          prev ||
          `Saya ingin menanyakan informasi ketersediaan dan penawaran untuk produk/kebutuhan: ${paramProduk}.`
      );
    }
  }, [paramLayanan, paramProduk]);

  function validateClient(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = "Nama lengkap wajib diisi (minimal 2 karakter).";
    }
    if (!email.trim() && !phone.trim()) {
      errs.contact =
        "Mohon isi setidaknya satu kontak: alamat email atau nomor telepon/WhatsApp.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Format email belum valid.";
    }
    if (phone.trim() && !/^[0-9+\-\s()]{8,20}$/.test(phone.trim())) {
      errs.phone = "Format nomor telepon belum valid (8–20 digit).";
    }
    if (message.trim().length < 10) {
      errs.message = "Mohon tulis detail kebutuhan minimal 10 karakter.";
    }
    return errs;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerResult(null);

    const errs = validateClient();
    setClientErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          needType,
          message,
          website,
        }),
      });

      const data = (await response.json()) as ApiResult;
      if (data.fieldErrors) {
        setClientErrors(data.fieldErrors);
      }
      setServerResult(data);

      if (response.ok && data.ok) {
        setFullName("");
        setCompanyName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setServerResult({
        ok: false,
        code: "NETWORK_ERROR",
        message:
          "Koneksi gagal saat menghubungi server formulir. Silakan gunakan tombol WhatsApp atau email resmi kami.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DCE3EC] rounded-[6px] p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1 border-b border-[#DCE3EC] pb-4">
        <h2 className="text-xl font-bold text-[#10243A]">Formulir Permintaan & Konsultasi</h2>
        <p className="text-sm text-[#526071]">
          Sampaikan kebutuhan barang, spesifikasi, atau rencana pengiriman agar tim kami dapat
          meninjau kebutuhan Anda.
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          id="contact-website"
          name="website"
          type="text"
          aria-label="Jangan isi kolom ini"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#10243A] mb-1.5">
            Nama Lengkap <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nama penanggung jawab"
            aria-invalid={Boolean(clientErrors.fullName)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
          />
          {clientErrors.fullName && (
            <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
              {clientErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-[#10243A] mb-1.5">
            Nama Perusahaan <span className="text-xs font-normal text-[#526071]">(opsional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="PT / CV / Instansi"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#10243A] mb-1.5">
            Alamat Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@perusahaan.com"
            aria-invalid={Boolean(clientErrors.email || clientErrors.contact)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
          />
          {clientErrors.email && (
            <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
              {clientErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#10243A] mb-1.5">
            Nomor Telepon / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="08xx xxxx xxxx"
            aria-invalid={Boolean(clientErrors.phone || clientErrors.contact)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
          />
          {clientErrors.phone && (
            <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
              {clientErrors.phone}
            </p>
          )}
        </div>
      </div>

      {clientErrors.contact && (
        <p className="text-xs text-[#B91C1C]" role="alert">
          {clientErrors.contact}
        </p>
      )}

      <div>
        <label htmlFor="needType" className="block text-sm font-medium text-[#10243A] mb-1.5">
          Jenis Kebutuhan
        </label>
        <select
          id="needType"
          name="needType"
          value={needType}
          onChange={(e) => setNeedType(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
        >
          {NEED_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#10243A] mb-1.5">
          Detail Kebutuhan <span className="text-[#DC2626]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan nama barang/jasa, perkiraan jumlah, spesifikasi, atau rute pengiriman yang dibutuhkan..."
          aria-invalid={Boolean(clientErrors.message)}
          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A]"
        />
        {clientErrors.message && (
          <p className="mt-1 text-xs text-[#B91C1C]" role="alert">
            {clientErrors.message}
          </p>
        )}
      </div>

      <p className="text-xs text-[#526071] leading-relaxed">
        Informasi yang Anda kirimkan melalui formulir ini hanya digunakan untuk menindaklanjuti
        kebutuhan pengadaan atau konsultasi bersama tim KAMISUPPLIER dan tidak dibagikan ke pihak
        lain di luar kepentingan tersebut.
      </p>

      {/* Server status feedback */}
      {serverResult && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 rounded-[4px] border text-sm space-y-3 ${
            serverResult.ok
              ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
              : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {serverResult.ok ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="leading-relaxed">{serverResult.message}</p>
          </div>

          {!serverResult.ok &&
            (serverResult.whatsappFallbackUrl || serverResult.mailtoFallbackUrl) && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {serverResult.whatsappFallbackUrl && (
                  <a
                    href={serverResult.whatsappFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1D4ED8] rounded-[4px]"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kirim Detail Ini via WhatsApp</span>
                  </a>
                )}
                {serverResult.mailtoFallbackUrl && (
                  <a
                    href={serverResult.mailtoFallbackUrl}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#10243A] bg-white border border-[#DCE3EC] hover:border-[#10243A] rounded-[4px]"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka di Aplikasi Email</span>
                  </a>
                )}
              </div>
            )}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-[4px] transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{submitting ? "Memproses Permintaan..." : "Kirim Permintaan"}</span>
      </button>
    </form>
  );
}
