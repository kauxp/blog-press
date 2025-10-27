"use client";

import { client } from "../../../lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage";
import { formatDate } from "@/lib/utils";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useParams } from "next/navigation";

// Generate consistent gradient colors for categories
// This automatically assigns colors to any number of categories (cycles through 12 colors)
const getCategoryGradient = (categoryId: number) => {
  const gradients = [
    "from-purple-500 to-pink-600",
    "from-blue-500 to-cyan-600",
    "from-green-500 to-emerald-600",
    "from-orange-500 to-red-600",
    "from-indigo-500 to-purple-600",
    "from-teal-500 to-blue-600",
    "from-pink-500 to-rose-600",
    "from-yellow-500 to-orange-600",
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-600",
    "from-red-500 to-pink-600",
  ];
  // Uses modulo to cycle through colors - automatically handles unlimited categories
  return gradients[categoryId % gradients.length];
};

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const {
    data: post,
    isLoading,
    error,
  } = client.posts.getBySlug.useQuery({ slug });
  const categories = post?.categories ?? [];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-16">
        <ErrorMessage message="Post not found" />
        <Link href="/blog" className="mt-4 inline-block">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/blog" className="inline-block mb-8">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Button>
      </Link>

      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {categories.map((category: { id: number; name: string }) => {
            const badgeGradient = getCategoryGradient(category.id);
            return (
              <Badge
                key={category.id}
                className={`bg-gradient-to-r ${badgeGradient} text-white border-0`}
              >
                {category.name}
              </Badge>
            );
          })}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          {post.author_name && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author_name}</span>
            </div>
          )}
          {post.created_at && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(post.created_at as unknown as string)}</span>
            </div>
          )}
        </div>
      </header>

      <div className="prose prose-slate max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
