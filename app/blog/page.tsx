"use client";

import { useState } from "react";
import { client } from "../../lib/trpc";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage";
import Link from "next/link";
import { formatDate, truncateText } from "@/lib/utils";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

/* eslint-disable @typescript-eslint/no-explicit-any */

// Helper: Generate consistent gradient colors for categories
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
  return gradients[categoryId % gradients.length];
};

const PostCard = ({ post, featured = false }: { post: any; featured?: boolean }) => {
  const gradient =
    post.categories && post.categories.length > 0
      ? getCategoryGradient(post.categories[0].id)
      : "from-purple-500 to-blue-600";

  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
        {featured && (
          <div
            className={`aspect-video bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-4xl font-bold`}
          >
            {post.title?.charAt(0) ?? ""}
          </div>
        )}
        <CardHeader className={featured ? "" : "pb-3"}>
          <div className="flex flex-wrap gap-2 mb-2">
            {post.categories?.map((category: any) => {
              const badgeGradient = getCategoryGradient(category.id);
              return (
                <Badge
                  key={category.id}
                  variant="secondary"
                  className={`text-xs bg-gradient-to-r ${badgeGradient} text-white border-0`}
                >
                  {category.name}
                </Badge>
              );
            })}
          </div>
          <div className="text-xs text-muted-foreground mb-2">
            {post.author_name && <span className="font-medium">{post.author_name}</span>}
            {post.created_at && (
              <>
                <span className="mx-2">•</span>
                <span>{formatDate(post.created_at as unknown as string)}</span>
              </>
            )}
          </div>
          <CardTitle
            className={`${
              featured ? "text-2xl" : "text-xl"
            } line-clamp-2 group-hover:text-primary transition-colors`}
          >
            {post.title}
          </CardTitle>
          <CardDescription className={featured ? "text-base mt-2" : "line-clamp-2"}>
            {post.excerpt || truncateText(post.content, 120)}
          </CardDescription>
        </CardHeader>
        {!featured && (
          <CardContent className="pt-0">
            <div className="flex items-center text-sm text-primary group-hover:underline">
              Read article
              <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
};

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<number | "all">("all");
  const itemsPerPage = 6;

  const { data: posts, isLoading: postsLoading, error } = client.posts.list.useQuery();
  const { data: categories = [] } = client.categories.list.useQuery();

  if (postsLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <ErrorMessage message={error.message || "Failed to load blog posts"} />
      </div>
    );
  }

  // Filter only published posts
  const publishedPosts = posts?.filter((post: any) => post.is_published) || [];

  // Recent posts (top 3 from all published posts)
  const recentPosts = publishedPosts.slice(0, 3);
  const featuredPost = recentPosts[0];
  const sidebarPosts = recentPosts.slice(1);

  // Apply category filter for the main grid
  const filteredPosts =
    selectedCategory === "all"
      ? publishedPosts
      : publishedPosts.filter((post: any) =>
          post.categories?.some((cat: any) => cat.id === selectedCategory)
        );

  // Pagination for filtered posts
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      {/* RECENT POSTS SECTION */}
      {recentPosts.length > 0 && (
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Recent blog posts</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Featured Post */}
            {featuredPost && (
              <div className="lg:col-span-2">
                <PostCard post={featuredPost} featured={true} />
              </div>
            )}

            {/* Sidebar Posts */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              {sidebarPosts.map((post: any) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY FILTER */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <ToggleGroup
          type="single"
          value={selectedCategory === "all" ? "all" : String(selectedCategory)}
          onValueChange={(val) =>
            setSelectedCategory(val === "" || val === "all" ? "all" : Number(val))
          }
        >
          <ToggleGroupItem value="all" aria-label="All categories">
            All
          </ToggleGroupItem>
          {categories.map((cat: any) => (
            <ToggleGroupItem key={cat.id} value={String(cat.id)}>
              {cat.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {/* MAIN GRID */}
      {paginatedPosts.length > 0 ? (
        <>
          <h2 className="text-3xl font-bold mb-8">All blog posts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {paginatedPosts.map((post: any) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      ) : (
        <div className="py-12 text-center">
          <p className="text-muted-foreground text-lg">No posts found for this category.</p>
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
