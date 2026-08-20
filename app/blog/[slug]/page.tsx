import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArrowLeft } from "lucide-react";
import { articleCover } from "@/lib/images";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } },
  });

  if (!article || !article.published) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-400 transition hover:text-[#C6FF00]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Blog
      </Link>

      <div className="relative mb-8 h-64 overflow-hidden rounded-2xl border border-white/10 sm:h-80">
        <Image
          src={articleCover(article.slug, article.coverUrl)}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent" />
      </div>

      <h1 className="mb-4 text-4xl font-extrabold tracking-tight">{article.title}</h1>
      <div className="mb-8 flex items-center gap-4 text-sm text-gray-500">
        <span>By {article.author.name}</span>
        <span>·</span>
        <span>{article.createdAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
      </div>

      <div className="prose-invert max-w-none space-y-4 text-gray-300 leading-relaxed">
        {article.content.split("\n").map((paragraph: string, i: number) =>
          paragraph.trim() ? <p key={i}>{paragraph}</p> : null
        )}
      </div>
    </div>
  );
}
