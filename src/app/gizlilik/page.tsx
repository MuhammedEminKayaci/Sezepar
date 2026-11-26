import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Gizlilik ve Çerez Politikası",
  description: "SEZEPAR internet sitesi gizlilik ve çerez politikası.",
  alternates: { canonical: "/gizlilik" },
};

export default function PrivacyPage() {
  const c = SITE_CONFIG;
  const controller = c.legalName || c.name;
  const contactEmail = c.kvkkEmail || c.email;

  return (
    <LegalPage title="Gizlilik ve Çerez Politikası" updated="Kasım 2026">
      <p>
        Bu politika, <strong>{controller}</strong> tarafından işletilen{" "}
        {c.url.replace("https://", "")} internet sitesini ziyaret ettiğinizde gizliliğinizin nasıl
        korunduğunu ve çerezlerin nasıl kullanıldığını açıklar.
      </p>

      <h2>1. Topladığımız Bilgiler</h2>
      <p>
        Sitemizde üyelik veya online ödeme bulunmaz; sitemiz kişisel verilerinizi kendi
        sunucularında saklamaz. İletişim formunu doldurduğunuzda bilgileriniz, seçtiğiniz kanal
        (WhatsApp veya e-posta) üzerinden doğrudan bize iletilir. Bu verilerin nasıl işlendiği{" "}
        <Link href="/kvkk">KVKK Aydınlatma Metni</Link>&apos;nde açıklanmıştır.
      </p>

      <h2>2. Çerezler</h2>
      <p>
        Çerezler, ziyaret ettiğiniz sitelerin tarayıcınıza kaydettiği küçük metin dosyalarıdır.
        Sitemiz reklam veya kullanıcı takibi amaçlı çerez kullanmaz. Yalnızca sitenin
        güvenli ve düzgün çalışması için gerekli olan teknik çerezler, barındırma altyapısı
        tarafından kullanılabilir.
      </p>
      <p>
        Sitemizdeki WhatsApp bağlantıları ve (varsa) gömülü Google Haritalar gibi üçüncü taraf
        hizmetler, kendi çerez politikalarına tabidir. Bu hizmetleri kullandığınızda ilgili
        sağlayıcıların politikaları geçerli olur.
      </p>

      <h2>3. Çerezleri Yönetme</h2>
      <p>
        Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Zorunlu
        çerezlerin engellenmesi sitenin bazı bölümlerinin düzgün çalışmamasına yol açabilir.
      </p>

      <h2>4. Dış Bağlantılar</h2>
      <p>
        Sitemizde başka sitelere verilen bağlantıların içerik ve gizlilik uygulamalarından
        sorumlu değiliz.
      </p>

      <h2>5. Değişiklikler ve İletişim</h2>
      <p>
        Bu politikayı gerektiğinde güncelleyebiliriz; güncel sürüm her zaman bu sayfada
        yayınlanır. Sorularınız için <a href={`mailto:${contactEmail}`}>{contactEmail}</a>{" "}
        adresinden bize ulaşabilirsiniz.
      </p>
    </LegalPage>
  );
}
