"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG, whatsappLink } from "@/lib/config";

const BRANDS = ["Caterpillar", "JCB", "Bobcat", "Manitou", "Merlo", "Diğer"];

const inputCls =
  "w-full h-11 px-4 rounded-xl border border-[#e5e7eb] bg-white text-[#111827] placeholder-[#9ca3af] focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    part: "",
    message: "",
    consent: false,
  });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({
        ...f,
        [k]: e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value,
      }));

  const buildMessage = () => {
    const lines = [
      `Ad Soyad: ${form.name}`,
      `Telefon: ${form.phone}`,
      form.brand && `Marka: ${form.brand}`,
      form.part && `Parça / OEM Kodu: ${form.part}`,
      form.message && `Not: ${form.message}`,
    ].filter(Boolean);
    return `Merhaba, teklif almak istiyorum.\n\n${lines.join("\n")}`;
  };

  const validate = () => {
    if (!form.name.trim() || !form.phone.trim() || !(form.part.trim() || form.message.trim())) {
      setError("Lütfen adınızı, telefonunuzu ve parça kodu ya da mesajınızı yazın.");
      return false;
    }
    if (!form.consent) {
      setError("Devam etmek için aydınlatma metnini onaylayın.");
      return false;
    }
    setError("");
    return true;
  };

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(`Teklif Talebi${form.part ? ` - ${form.part}` : ""}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(buildMessage())}`;
  };

  return (
    <form onSubmit={sendWhatsApp} className="bg-white border border-amber-100 rounded-2xl p-6 md:p-8 space-y-4" noValidate>
      <div>
        <h2 className="text-xl font-bold text-[#111827]">Teklif İsteyin</h2>
        <p className="text-sm text-[#6b7280] mt-1">
          Bilgileri doldurun; mesajınız WhatsApp ya da e-posta ile hazır olarak açılsın.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-[#374151]">Ad Soyad *</span>
          <input className={`${inputCls} mt-1`} value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#374151]">Telefon *</span>
          <input className={`${inputCls} mt-1`} value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-[#374151]">Makine Markası</span>
          <select className={`${inputCls} mt-1`} value={form.brand} onChange={set("brand")}>
            <option value="">Seçin</option>
            {BRANDS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[#374151]">Parça Adı / OEM Kodu</span>
          <input className={`${inputCls} mt-1`} value={form.part} onChange={set("part")} placeholder="ör. 320/04133" />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-[#374151]">Mesajınız</span>
        <textarea
          className={`${inputCls} mt-1 h-28 py-3 resize-y`}
          value={form.message}
          onChange={set("message")}
          placeholder="Makine modeli, adet, şasi numarası gibi detaylar"
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-[#4b5563]">
        <input type="checkbox" checked={form.consent} onChange={set("consent")} className="mt-1 w-4 h-4 accent-amber-500" />
        <span>
          Kişisel verilerimin talebimin yanıtlanması amacıyla işlenmesine ilişkin{" "}
          <Link href="/kvkk" className="text-amber-700 underline" target="_blank">
            KVKK Aydınlatma Metni
          </Link>
          &apos;ni okudum.
        </span>
      </label>

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-colors"
        >
          WhatsApp ile Gönder
        </button>
        <button
          type="button"
          onClick={sendEmail}
          className="flex-1 h-12 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors"
        >
          E-posta ile Gönder
        </button>
      </div>
    </form>
  );
}
