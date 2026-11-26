import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "SEZEPAR kişisel verilerin korunması ve işlenmesine ilişkin aydınlatma metni.",
  alternates: { canonical: "/kvkk" },
};

export default function KvkkPage() {
  const c = SITE_CONFIG;
  const controller = c.legalName || c.name;
  const contactEmail = c.kvkkEmail || c.email;
  const address = c.fullAddress || c.address;

  return (
    <LegalPage title="KVKK Aydınlatma Metni" updated="Kasım 2026">
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, veri sorumlusu
        sıfatıyla <strong>{controller}</strong> (&quot;Şirket&quot;) olarak, internet sitemiz
        üzerinden bizimle iletişime geçtiğinizde paylaştığınız kişisel verilerin hangi amaçla ve
        nasıl işlendiği konusunda sizi bilgilendirmek isteriz.
      </p>

      <h2>1. Veri Sorumlusu</h2>
      <ul>
        <li>Unvan: {controller}</li>
        <li>Adres: {address}</li>
        <li>E-posta: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
        <li>Telefon: {c.phone}</li>
        {c.mersisNo && <li>MERSİS No: {c.mersisNo}</li>}
      </ul>

      <h2>2. İşlenen Kişisel Veriler</h2>
      <ul>
        <li>Kimlik bilgileri: ad, soyad</li>
        <li>İletişim bilgileri: telefon numarası, e-posta adresi</li>
        <li>Talep bilgileri: makine markası, parça adı / OEM kodu, mesaj içeriği ve ilettiğiniz görseller</li>
        <li>İşlem güvenliği bilgileri: siteyi ziyaretiniz sırasında barındırma sağlayıcısı tarafından tutulan IP adresi ve erişim kayıtları</li>
      </ul>

      <h2>3. İşleme Amaçları</h2>
      <ul>
        <li>Fiyat, stok ve teklif taleplerinizin alınması ve yanıtlanması</li>
        <li>Sipariş ve satış süreçlerinin yürütülmesi</li>
        <li>Sizinle iletişim kurulması</li>
        <li>Hukuki yükümlülüklerin yerine getirilmesi ve sitenin güvenliğinin sağlanması</li>
      </ul>

      <h2>4. Hukuki Sebepler ve Toplama Yöntemi</h2>
      <p>
        Kişisel verileriniz; site üzerindeki iletişim formu, WhatsApp, telefon ve e-posta
        kanallarıyla, sizin tarafınızdan iletilmesi suretiyle elektronik ortamda toplanır. Bu veriler
        KVKK&apos;nın 5/2-(c) maddesi uyarınca bir sözleşmenin kurulması veya ifasıyla doğrudan
        ilgili olması, 5/2-(ç) maddesi uyarınca hukuki yükümlülüklerimizin yerine getirilmesi ve
        5/2-(f) maddesi uyarınca temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru
        menfaatlerimiz hukuki sebeplerine dayanılarak işlenir.
      </p>

      <h2>5. Kişisel Verilerin Aktarılması</h2>
      <p>
        Kişisel verileriniz; talebinizin karşılanması için gerekli olduğu ölçüde kargo ve lojistik
        firmalarına, yasal olarak yetkili kamu kurum ve kuruluşlarına ve hizmet aldığımız
        iş ortaklarına aktarılabilir. İletişim formunu WhatsApp veya e-posta ile göndermeyi
        seçtiğinizde mesajınız ilgili hizmet sağlayıcılarının (ör. WhatsApp / Meta Platforms)
        altyapısı üzerinden iletilir; bu sağlayıcıların sunucuları yurt dışında bulunabilir.
        Sitemiz yurt dışında bulunan bir barındırma hizmeti üzerinde çalışmaktadır. Bu aktarımlar
        KVKK&apos;nın 9. maddesine uygun olarak gerçekleştirilir.
      </p>

      <h2>6. Saklama Süresi</h2>
      <p>
        Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen yasal
        saklama süreleri boyunca saklanır; sürenin sona ermesiyle silinir, yok edilir veya
        anonim hale getirilir.
      </p>

      <h2>7. Haklarınız</h2>
      <p>KVKK&apos;nın 11. maddesi uyarınca Şirketimize başvurarak:</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK&apos;nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme ve silme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
      </ul>
      <p>haklarına sahipsiniz.</p>

      <h2>8. Başvuru</h2>
      <p>
        Haklarınıza ilişkin taleplerinizi, kimliğinizi tespit edici bilgilerle birlikte yazılı
        olarak {address} adresine iletebilir veya{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a> adresine e-posta ile
        gönderebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
      </p>

      <p className="text-sm text-[#9ca3af]">
        Çerezlere ilişkin bilgi için <Link href="/gizlilik">Gizlilik ve Çerez Politikası</Link>{" "}
        sayfamızı inceleyebilirsiniz.
      </p>
    </LegalPage>
  );
}
