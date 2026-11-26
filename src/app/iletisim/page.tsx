import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG, whatsappLink, telHref } from "@/lib/config";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "SEZEPAR ile iletişime geçin. Telefon, WhatsApp veya e-posta ile iş makinesi yedek parça teklifi alın.",
  alternates: { canonical: "/iletisim" },
};

const ICON = {
  phone:
    "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  pin: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
};

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 bg-white border border-amber-100 rounded-xl p-5">
      <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
        <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-[#9ca3af] mb-1">{label}</div>
        <div className="text-[#111827] font-medium break-words">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const c = SITE_CONFIG;
  const hasLegal = c.legalName || c.taxOffice || c.taxNumber || c.mersisNo;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <PageHeader
        crumb="İletişim"
        title="İletişim"
        description="Parça sorgusu, fiyat ve stok bilgisi için bize ulaşın. En hızlı yanıt için WhatsApp'ı tercih edebilirsiniz."
      />

      <div className="grid lg:grid-cols-5 gap-8 mb-12">
        {/* Bilgiler */}
        <div className="lg:col-span-2 space-y-4">
          <InfoCard icon={ICON.phone} label="Telefon">
            <a href={telHref(c.phone)} className="hover:text-amber-600">{c.phone}</a>
            {c.landline && (
              <>
                <br />
                <a href={telHref(c.landline)} className="hover:text-amber-600">{c.landline}</a>
              </>
            )}
          </InfoCard>
          <InfoCard icon={ICON.chat} label="WhatsApp">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-green-600">
              {c.phone}
            </a>
          </InfoCard>
          <InfoCard icon={ICON.mail} label="E-posta">
            <a href={`mailto:${c.email}`} className="hover:text-amber-600">{c.email}</a>
          </InfoCard>
          <InfoCard icon={ICON.pin} label="Adres">
            {c.fullAddress || c.address}
            {c.mapsUrl && (
              <a
                href={c.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-2 text-sm text-amber-700 hover:text-amber-600 font-semibold"
              >
                Yol Tarifi Al →
              </a>
            )}
          </InfoCard>
          {c.workingHours.length > 0 && (
            <InfoCard icon={ICON.clock} label="Çalışma Saatleri">
              <ul className="space-y-1">
                {c.workingHours.map((w) => (
                  <li key={w.days} className="flex justify-between gap-6">
                    <span className="text-[#6b7280] font-normal">{w.days}</span>
                    <span>{w.hours}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          )}
          <SocialLinks className="pt-2" />
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>

      {c.mapsEmbedUrl && (
        <div className="rounded-2xl overflow-hidden border border-amber-100 mb-12 aspect-[16/7] min-h-[300px]">
          <iframe
            src={c.mapsEmbedUrl}
            title={`${c.name} konum`}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}

      {hasLegal && (
        <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-xl p-6 text-sm text-[#4b5563]">
          <h2 className="font-semibold text-[#111827] mb-3">Firma Bilgileri</h2>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {c.legalName && (<><dt className="text-[#9ca3af]">Ticaret Unvanı</dt><dd>{c.legalName}</dd></>)}
            {c.taxOffice && (<><dt className="text-[#9ca3af]">Vergi Dairesi</dt><dd>{c.taxOffice}</dd></>)}
            {c.taxNumber && (<><dt className="text-[#9ca3af]">Vergi No</dt><dd>{c.taxNumber}</dd></>)}
            {c.mersisNo && (<><dt className="text-[#9ca3af]">MERSİS No</dt><dd>{c.mersisNo}</dd></>)}
          </dl>
        </div>
      )}
    </div>
  );
}
