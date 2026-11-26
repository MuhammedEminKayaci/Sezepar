import Link from "next/link";

export function PageHeader({
  title,
  description,
  crumb,
}: {
  title: string;
  description?: string;
  crumb: string;
}) {
  return (
    <>
      <nav className="flex items-center gap-2 text-sm text-[#9ca3af] mb-6" aria-label="Sayfa yolu">
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Ana Sayfa
        </Link>
        <span className="text-amber-300">/</span>
        <span className="text-[#111827] font-medium">{crumb}</span>
      </nav>
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#111827] mb-2">{title}</h1>
        <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full mb-3" />
        {description && <p className="text-[#6b7280] max-w-2xl">{description}</p>}
      </div>
    </>
  );
}
