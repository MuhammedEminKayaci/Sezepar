import { PageHeader } from "@/components/PageHeader";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <PageHeader crumb={title} title={title} description={`Son güncelleme: ${updated}`} />
      <article className="space-y-6 text-[#4b5563] leading-relaxed [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[#111827] [&_h2]:mt-8 [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-amber-700 [&_a]:underline">
        {children}
      </article>
    </div>
  );
}
