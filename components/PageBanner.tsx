import Image from "next/image";

interface PageBannerProps {
  image: string;
  title: string;
  accent?: string;
  description?: string;
}

export default function PageBanner({
  image,
  title,
  accent,
  description,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/80 to-[#111827]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title} {accent && <span className="text-[#C6FF00]">{accent}</span>}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-lg text-gray-300">{description}</p>
        )}
      </div>
    </section>
  );
}
