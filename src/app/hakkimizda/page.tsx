import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getAllProducts, getBrands, buildCategoryTree } from "@/lib/products";
import { SITE_CONFIG, whatsappLink, brandLogoOnLight } from "@/lib/config";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "SEZEPAR; Caterpillar, JCB, Bobcat, Manitou ve Merlo iş makineleri için yedek parça tedarik eder. OEM koduyla doğru parçayı hızlıca bulun.",
  alternates: { canonical: "/hakkimizda" },
};

const VALUES = [
  {
    title: "Doğru Parça",
    desc: "Her parçayı OEM koduyla eşleştiriyoruz. Makineniz için doğru parçayı ilk seferde bulmanız bizim için önemli.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Hızlı Teklif",
    desc: "Aradığınız parçanın kodunu ya da fotoğrafını WhatsApp'tan gönderin, fiyat ve stok bilgisini en kısa sürede iletelim.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    title: "Geniş Ürün Yelpazesi",
    desc: "Motor, hidrolik, elektrik, alt takım ve gövde parçalarında binlerce ürünü tek noktadan sunuyoruz.",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    title: "Birebir İletişim",
    desc: "Sorularınızı telefonla ya da WhatsApp'tan doğrudan ekibimize iletebilirsiniz.",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
];

export default function AboutPage() {
  const totalProducts = getAllProducts().length;
  const brands = getBrands();
  const categoryCount = buildCategoryTree().length;
  const founded = SITE_CONFIG.foundedYear;

  const stats = [
    { value: `${totalProducts.toLocaleString("tr-TR")}+`, label: "Ürün" },
    { value: String(brands.length), label: "Marka" },
    { value: String(categoryCount), label: "Ana Kategori" },
    ...(founded ? [{ value: founded, label: "Kuruluş Yılı" }] : []),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <PageHeader crumb="Hakkımızda" title="Hakkımızda" />

      {/* Giriş */}
      <section className="grid lg:grid-cols-2 gap-10 items-start mb-16">
        <div className="space-y-4 text-[#4b5563] leading-relaxed">
          <p className="text-xl text-[#111827] font-semibold leading-snug">
            İş makineniz durmasın diye doğru yedek parçayı hızla tedarik ediyoruz.
          </p>
          <p>
            {SITE_CONFIG.name}
            {founded ? `, ${founded} yılından bu yana` : ""} iş makineleri için yedek parça
            tedariki yapan {SITE_CONFIG.address.split(",")[0]} merkezli bir firmadır. Caterpillar,
            JCB, Bobcat, Manitou ve Merlo marka makineler için{" "}
            {totalProducts.toLocaleString("tr-TR")}&apos;den fazla parçayı tek bir katalogda
            topladık.
          </p>
          <p>
            İnşaat, madencilik, tarım ve lojistik alanlarında çalışan firmaların makinelerinin
            bakım ve onarımında ihtiyaç duyduğu motor, hidrolik, elektrik, alt takım ve gövde
            parçalarını sağlıyoruz. Kataloğumuzda OEM koduyla arama yapabilir, bulamadığınız
            parça için doğrudan bizden teklif isteyebilirsiniz.
          </p>
        </div>
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-amber-100">
          <Image
            src="/stock/excavator.jpg"
            alt="İş makinesi"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* Rakamlar */}
      <section className={`grid grid-cols-2 ${stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"} gap-4 mb-16`}>
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white border border-amber-100 rounded-xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-amber-600 mb-1">{s.value}</div>
            <div className="text-sm text-[#6b7280]">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Değerler */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-[#111827] mb-6">Nasıl Çalışıyoruz?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-white border border-amber-100 rounded-xl p-6">
              <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                </svg>
              </div>
              <h3 className="font-semibold text-[#111827] mb-2">{v.title}</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Markalar */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-[#111827] mb-6">Tedarik Ettiğimiz Markalar</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((b) => (
            <Link
              key={b.slug}
              href={`/${b.slug}`}
              className="group bg-white border border-amber-100 rounded-xl p-5 flex flex-col items-center gap-3 hover:border-amber-400/60 hover:shadow-md transition-all"
            >
              <div className="relative w-full h-12">
                <Image src={brandLogoOnLight(b.slug)} alt={b.name} fill className="object-contain" sizes="160px" />
              </div>
              <span className="text-xs text-[#6b7280] group-hover:text-amber-700">
                {b.count.toLocaleString("tr-TR")} ürün
              </span>
            </Link>
          ))}
        </div>
        <p className="text-xs text-[#9ca3af] mt-4">
          Marka adları ve logoları ilgili hak sahiplerine aittir; yalnızca parçaların hangi
          makinelerle uyumlu olduğunu belirtmek için kullanılmaktadır.
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-[#292117] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Aradığınız parçayı birlikte bulalım</h2>
          <p className="text-amber-200/70">OEM kodunu ya da parçanın fotoğrafını gönderin, size teklif hazırlayalım.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-colors"
          >
            WhatsApp
          </a>
          <Link
            href="/iletisim"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors"
          >
            İletişim
          </Link>
        </div>
      </section>
    </div>
  );
}
