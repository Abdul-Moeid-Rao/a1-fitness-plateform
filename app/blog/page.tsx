import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";
import { articleCover } from "@/lib/images";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Blog" };

const PAGE_SIZE = 6;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10) || 1);

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { author: { select: { name: true } } },
    }),
    prisma.article.count({ where: { published: true } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <PageBanner
        image="/images/features/articles.jpg"
        title="The"
        accent="Blog"
        description="Training tips, nutrition guides, and fitness science."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {articles.length === 0 ? (
        <p className="text-gray-500">No articles published yet. Check back soon!</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.id}
              href={`/blog/${a.slug}`}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1f2937]"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={articleCover(a.slug, a.coverUrl)}
                  alt={a.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] via-[#1f2937]/10 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="mb-2 text-lg font-semibold leading-snug">{a.title}</h2>
                <p className="mb-4 flex-1 text-sm text-gray-400 line-clamp-3">{a.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{a.author.name}</span>
                  <span>{a.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#C6FF00]">
                  Read more <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={`/blog?page=${p}`}
              scroll={false}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                p === currentPage
                  ? "bg-[#C6FF00] text-[#111827]"
                  : "border border-white/10 text-gray-400 hover:border-[#C6FF00] hover:text-[#C6FF00]"
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
      </div>
    </>
  );
}
