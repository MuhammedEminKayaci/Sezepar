"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { SITE_CONFIG, whatsappLink, telHref, brandLogoOnLight } from "@/lib/config";

const BRANDS = [
  { name: "Caterpillar", slug: "caterpillar" },
  { name: "JCB", slug: "jcb" },
  { name: "Bobcat", slug: "bobcat" },
  { name: "Manitou", slug: "manitou" },
  { name: "Merlo", slug: "merlo" },
];
const BRAND_SLUGS = BRANDS.map((b) => b.slug);

const NAV_LINKS = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Markalar", href: "#markalar" }, // açılır menü
  { name: "Kategoriler", href: "/kategoriler" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "İletişim", href: "/iletisim" },
];

const WhatsAppIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "#markalar") return BRAND_SLUGS.some((s) => pathname === `/${s}` || pathname.startsWith(`/${s}/`));
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openSearch = useCallback(() => {
    setSearchQuery("");
    setSearchOpen(true);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setBrandsOpen(false);
  };

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, searchOpen]);

  // Arama açılınca input'a odaklan
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 150);
  }, [searchOpen]);

  // ESC kapatır, ⌘K / Ctrl+K arama açar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSearchOpen(false); setMobileOpen(false); setBrandsOpen(false); }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); openSearch(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      setSearchOpen(false);
      router.push(`/arama?q=${encodeURIComponent(q)}`);
    }
  }, [searchQuery, router]);

  const navLinkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
      active ? "text-[#111827]" : "text-[#4b5563] hover:text-[#111827]"
    }`;

  const activeBar = (active: boolean) => (
    <span
      className={`absolute left-3.5 right-3.5 -bottom-[1px] h-[2px] rounded-full bg-amber-500 transition-opacity ${
        active ? "opacity-100" : "opacity-0"
      }`}
    />
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 border-b ${
          scrolled ? "shadow-[0_1px_3px_rgba(0,0,0,0.08)] border-[#e5e7eb]" : "border-[#f3f4f6]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center h-[72px] lg:h-20 gap-6">

            {/* ─ Logo ─ */}
            <Link href="/" onClick={closeMenus} className="shrink-0 flex items-center">
              <Image
                src="/logo-sezepar-trim.png"
                alt="SEZEPAR - İş Makinesi Yedek Parça"
                width={912}
                height={262}
                className="h-10 lg:h-[52px] w-auto"
                priority
              />
            </Link>

            {/* ─ Masaüstü menü ─ */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center" aria-label="Ana menü">
              {NAV_LINKS.map((link) =>
                link.href === "#markalar" ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setBrandsOpen(true)}
                    onMouseLeave={() => setBrandsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setBrandsOpen((o) => !o)}
                      aria-expanded={brandsOpen}
                      aria-haspopup="true"
                      className={navLinkCls(isActive(link.href))}
                    >
                      {link.name}
                      <Chevron open={brandsOpen} />
                      {activeBar(isActive(link.href))}
                    </button>

                    {/* Markalar açılır menü */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 transition-all duration-200 ${
                        brandsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
                      }`}
                    >
                      <div className="w-[420px] bg-white rounded-2xl border border-[#e5e7eb] shadow-[0_12px_40px_rgba(0,0,0,0.12)] p-3">
                        <div className="grid grid-cols-2 gap-1">
                          {BRANDS.map((b) => (
                            <Link
                              key={b.slug}
                              href={`/${b.slug}`}
                              onClick={closeMenus}
                              className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-amber-50 transition-colors group"
                            >
                              <span className="relative w-14 h-8 shrink-0">
                                <Image src={brandLogoOnLight(b.slug)} alt="" fill className="object-contain" sizes="56px" />
                              </span>
                              <span className="text-[14px] font-medium text-[#374151] group-hover:text-amber-700">
                                {b.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/kategoriler"
                          onClick={closeMenus}
                          className="mt-2 flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#f9fafb] text-[13px] font-medium text-[#4b5563] hover:text-amber-700 hover:bg-amber-50 transition-colors"
                        >
                          Tüm kategorilere göz atın
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link key={link.href} href={link.href} className={navLinkCls(isActive(link.href))}>
                    {link.name}
                    {activeBar(isActive(link.href))}
                  </Link>
                )
              )}
            </nav>

            {/* ─ Sağ aksiyonlar ─ */}
            <div className="flex items-center gap-2 ml-auto lg:ml-0">
              <button
                onClick={openSearch}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4b5563] hover:text-[#111827] hover:bg-[#f3f4f6] transition-colors"
                aria-label="Ürün ara"
                title="Ürün ara (⌘K)"
              >
                <svg className="w-[19px] h-[19px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex w-10 h-10 rounded-xl items-center justify-center text-[#25D366] hover:bg-green-50 transition-colors"
                aria-label="WhatsApp ile yazın"
                title="WhatsApp ile yazın"
              >
                <WhatsAppIcon className="w-[19px] h-[19px]" />
              </a>

              <Link
                href="/iletisim"
                className="hidden lg:inline-flex items-center h-10 px-5 bg-amber-500 hover:bg-amber-400 text-black text-[14px] font-semibold rounded-xl transition-colors"
              >
                Teklif Al
              </Link>

              {/* Mobil menü butonu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  mobileOpen ? "text-amber-600 bg-amber-50" : "text-[#374151] hover:bg-[#f3f4f6]"
                }`}
                aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
                aria-expanded={mobileOpen}
              >
                <div className="flex flex-col items-center justify-center w-[18px] gap-[5px]">
                  <span className={`block h-[2px] w-full bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                  <span className={`block h-[2px] w-full bg-current rounded-full transition-all duration-200 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
                  <span className={`block h-[2px] w-full bg-current rounded-full transition-all duration-300 origin-center ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobil menü ── */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] z-[998] bg-black/20 transition-opacity duration-300 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={`lg:hidden fixed left-0 right-0 top-[72px] z-[999] max-h-[calc(100dvh-72px)] overflow-y-auto bg-white border-b border-[#e5e7eb] shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out origin-top ${
          mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="px-4 py-3" aria-label="Mobil menü">
          {NAV_LINKS.map((link) =>
            link.href === "#markalar" ? (
              <div key={link.href} className="border-b border-[#f3f4f6]">
                <button
                  type="button"
                  onClick={() => setMobileBrandsOpen((o) => !o)}
                  aria-expanded={mobileBrandsOpen}
                  className="w-full flex items-center justify-between py-3.5 text-[16px] font-medium text-[#111827]"
                >
                  {link.name}
                  <Chevron open={mobileBrandsOpen} />
                </button>
                <div className={`grid grid-cols-2 gap-2 overflow-hidden transition-all duration-300 ${mobileBrandsOpen ? "max-h-96 pb-3" : "max-h-0"}`}>
                  {BRANDS.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/${b.slug}`}
                      onClick={closeMenus}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#f9fafb] text-[14px] font-medium text-[#374151]"
                    >
                      <span className="relative w-10 h-6 shrink-0">
                        <Image src={brandLogoOnLight(b.slug)} alt="" fill className="object-contain" sizes="40px" />
                      </span>
                      {b.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={`flex items-center justify-between py-3.5 text-[16px] font-medium border-b border-[#f3f4f6] ${
                  isActive(link.href) ? "text-amber-700" : "text-[#111827]"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </nav>

        <div className="px-4 pb-5 pt-1 space-y-3">
          <a href={telHref(SITE_CONFIG.phone)} className="flex items-center gap-3 py-2 text-[#374151]">
            <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-[15px] font-semibold">{SITE_CONFIG.phone}</span>
          </a>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 h-12 bg-[#25D366] text-white text-[14px] font-semibold rounded-xl"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp
            </a>
            <Link
              href="/iletisim"
              onClick={closeMenus}
              className="flex items-center justify-center h-12 bg-amber-500 text-black text-[14px] font-semibold rounded-xl"
            >
              Teklif Al
            </Link>
          </div>
        </div>
      </div>

      {/* ── Search Overlay (Spotlight style) ── */}
      <div
        className={`fixed inset-0 z-[1000] transition-all duration-300 ${
          searchOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-xl"
          onClick={() => setSearchOpen(false)}
        />

        {/* Search Panel */}
        <div className={`relative max-w-2xl mx-auto mt-[15vh] px-4 transition-all duration-300 ease-out ${searchOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-8 scale-95 opacity-0"}`}>
          <form onSubmit={handleSearch} className="relative">
            <div className="relative bg-white border border-[#e5e7eb] rounded-2xl shadow-2xl shadow-black/10 overflow-hidden">
              {/* Input Row */}
              <div className="flex items-center px-5 gap-3">
                <svg className="w-5 h-5 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="OEM kodu veya parça adı ile arayın..."
                  className="flex-1 h-14 bg-transparent text-[#111827] text-base placeholder-[#9ca3af] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="w-6 h-6 rounded-md bg-[#f3f4f6] flex items-center justify-center text-[#9ca3af] hover:text-[#111827] transition-colors"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Bottom hint */}
              <div className="flex items-center justify-between px-5 py-2.5 border-t border-[#e5e7eb] bg-[#f9fafb]">
                <span className="text-[11px] text-[#9ca3af]">
                  15.000+ ürün arasında arayın
                </span>
                <div className="flex items-center gap-2">
                  <kbd className="inline-flex items-center px-1.5 py-0.5 text-[10px] text-[#6b7280] bg-white border border-[#e5e7eb] rounded font-mono">
                    Enter
                  </kbd>
                  <span className="text-[10px] text-[#9ca3af]">ara</span>
                  <kbd className="inline-flex items-center px-1.5 py-0.5 text-[10px] text-[#6b7280] bg-white border border-[#e5e7eb] rounded font-mono">
                    ESC
                  </kbd>
                  <span className="text-[10px] text-[#9ca3af]">kapat</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
