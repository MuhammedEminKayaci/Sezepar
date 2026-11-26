/**
 * Sitedeki tüm kurumsal bilgiler buradan yönetilir.
 * Boş bırakılan ("") alanlar sitede gösterilmez.
 * "TODO" ile işaretli alanlar müşteriden gelecek bilgileri bekliyor.
 */
export const SITE_CONFIG = {
  name: "SEZEPAR",
  url: "https://sezepar.com",
  title: "SEZEPAR | İş Makinesi Yedek Parça",
  description:
    "Caterpillar, JCB, Bobcat, Manitou ve Merlo iş makineleri için yedek parça tedarikçisi. 15.000+ ürün.",

  // ─── İletişim ───
  phone: "0530 781 32 28",
  whatsapp: "905307813228",
  email: "info@sezepar.com",
  /** Kısa adres (footer, başlıklar) */
  address: "İstanbul, Türkiye",
  /** Açık adres: mahalle, cadde/sokak, no, ilçe/il, posta kodu */
  fullAddress: "", // TODO müşteri
  /** Google Haritalar paylaşım linki (iletişim sayfasında "Yol Tarifi Al" butonu) */
  mapsUrl: "", // TODO müşteri
  /** Google Haritalar > Paylaş > Harita yerleştir > iframe içindeki src adresi */
  mapsEmbedUrl: "", // TODO müşteri
  /** Sabit hat (varsa) */
  landline: "", // TODO müşteri
  workingHours: [
    // TODO müşteri: gerçek saatlerle değiştirilecek, boş dizi = gizli
  ] as { days: string; hours: string }[],

  // ─── Resmi şirket bilgileri (KVKK metni ve iletişim sayfası) ───
  legalName: "", // TODO müşteri: ticaret unvanı, ör. "SEZEPAR İş Makineleri Ltd. Şti."
  taxOffice: "", // TODO müşteri
  taxNumber: "", // TODO müşteri
  mersisNo: "", // TODO müşteri
  kvkkEmail: "", // TODO müşteri: boşsa genel e-posta kullanılır

  // ─── Hakkımızda ───
  foundedYear: "", // TODO müşteri: ör. "2015"

  // ─── Sosyal medya (boş olanlar gizli) ───
  social: {
    instagram: "", // TODO müşteri
    facebook: "", // TODO müşteri
    linkedin: "", // TODO müşteri
    youtube: "", // TODO müşteri
  },
};

export const BRAND_COLORS: Record<string, string> = {
  caterpillar: "#FFCD11",
  jcb: "#FFB800",
  bobcat: "#E31937",
  manitou: "#E2001A",
  merlo: "#009639",
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Merhaba, yedek parça hakkında bilgi almak istiyorum.";

export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Tel linki için boşlukları temizler: "0530 781 32 28" -> "+905307813228" */
export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+90${digits.replace(/^0/, "").replace(/^90/, "")}`;
}

/** Açık zemin için marka logosu (Bobcat logosu beyaz, koyu versiyonu kullanılır) */
export function brandLogoOnLight(slug: string) {
  return slug === "bobcat" ? "/logos/bobcat-dark.svg" : `/logos/${slug}.png`;
}
