import { events } from "@/config/mainEvents/mainEvents";
import { ArrowLeft, FileText, ExternalLink } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const eventId = Number(id);
  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-32">
        <div className="text-center px-8 py-10 rounded-2xl bg-surface-900 border border-surface-800">
          <h1 className="text-2xl font-bold text-surface-50 mb-2">
            Product Not Found
          </h1>
          <p className="text-surface-400 font-sans text-sm">
            The product you’re looking for doesn’t exist or may have been
            removed.
          </p>
          <a
            href="/#products"
            className="mt-6 inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Products
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-surface-50 pt-24 pb-20 px-4 md:px-10 lg:px-20 relative overflow-hidden">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-grid-pattern" />

      {/* Header */}
      <header className="max-w-6xl mx-auto mb-16 relative z-10">
        <a
          href="/#products"
          className="inline-flex items-center gap-2 text-surface-400 hover:text-surface-50 transition-colors mb-8 text-sm"
        >
          <ArrowLeft size={16} /> Back to Products
        </a>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-900 border border-surface-800 px-3 py-1 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[10px] font-semibold tracking-wider text-surface-400 uppercase font-mono">
                Featured Product
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-surface-50 mb-4">
              {event.name}
            </h1>
            <p className="text-lg font-sans text-surface-400 leading-relaxed max-w-2xl">
              {event.shortDescription ||
                "Explore detailed information about this product."}
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto relative z-10">
        <div className="grid gap-12 lg:gap-20 md:grid-cols-2 items-start">
          {/* Image Section */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden bg-surface-900 border border-surface-800 relative">
              <img
                src={event.image}
                alt={event.name}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Text Section */}
          <section className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-surface-50 mb-2">
                Overview
              </h2>
              <div className="h-1 w-12 bg-surface-800 rounded-full mb-6" />
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-surface-300 font-sans leading-loose text-base whitespace-pre-line">
                  {event.description}
                </p>
              </div>
            </div>

            {event.rulebook && !event.rulebook.includes("example.com") && (
              <div className="pt-4 border-t border-surface-800">
                <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4">
                  Resources
                </h3>
                <a
                  href={event.rulebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg bg-surface-900 border border-surface-700 px-6 py-3 text-sm font-medium text-surface-50 hover:bg-surface-800 hover:border-surface-600 transition-all"
                >
                  <FileText size={18} className="text-brand-400" />
                  View Documentation
                  <ExternalLink size={14} className="text-surface-500 ml-1" />
                </a>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
