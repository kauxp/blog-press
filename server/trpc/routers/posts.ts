import { z } from "zod";
import { eq, desc } from "drizzle-orm";
import { router, publicProcedure } from "../trpcHelpers";
import { posts, posts_categories, categories } from "@/server/drizzle/schema";

export type PostWithCategories = {
  id: number;
  title: string;
  content: string;
  authorName?: string;
  publishedAt?: string;
  categories: { id: number; name: string }[];
};

export const postsRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    const allPosts = await ctx.db
      .select()
      .from(posts)
      .orderBy(desc(posts.created_at));

    // For each post, fetch its categories
    const postsWithCategories = await Promise.all(
      allPosts.map(async (post) => {
        const postCategories = await ctx.db
          .select({
            id: categories.id,
            name: categories.name,
          })
          .from(categories)
          .innerJoin(
            posts_categories,
            eq(categories.id, posts_categories.category_id)
          )
          .where(eq(posts_categories.post_id, post.id));

        return {
          ...post,
          categories: postCategories,
        };
      })
    );

    return postsWithCategories;
  }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const [row] = await ctx.db
        .select()
        .from(posts)
        .where(eq(posts.slug, input.slug))
        .limit(1);

      if (!row) return null;

      const postCategories = await ctx.db
        .select({
          id: categories.id,
          name: categories.name,
        })
        .from(categories)
        .innerJoin(
          posts_categories,
          eq(categories.id, posts_categories.category_id)
        )
        .where(eq(posts_categories.post_id, row.id));

      return {
        ...row,
        categories: postCategories,
      };
    }),

  create: publicProcedure
    .input(
      z.object({
        title: z.string(),
        content: z.string(),
        slug: z.string(),
        excerpt: z.string().optional(),
        authorName: z.string().optional(),
        categoryIds: z.array(z.number()).optional(),
        status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      console.log("Creating post with input:", input);
      const [created] = await ctx.db
        .insert(posts)
        .values({
          title: input.title,
          content: input.content,
          slug: input.slug,
          excerpt: input.excerpt,
          author_name: input.authorName,
          is_published: !!input.status && input.status === "PUBLISHED",
        })
        .returning();

      if (input.categoryIds && input.categoryIds.length) {
        const items = input.categoryIds.map((cid) => ({
          post_id: created.id,
          category_id: cid,
        }));
        await ctx.db.insert(posts_categories).values(items);
      }

      return created;
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string(),
        content: z.string(),
        slug: z.string(),
        excerpt: z.string().optional(),
        authorName: z.string().optional(),
        categoryIds: z.array(z.number()).optional(),
        status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(posts)
        .set({
          title: input.title,
          content: input.content,
          slug: input.slug,
          excerpt: input.excerpt,
          author_name: input.authorName,
          is_published: input.status === "PUBLISHED",
          updated_at: new Date(),
        })
        .where(eq(posts.id, input.id));

      if (input.categoryIds && input.categoryIds.length > 0) {
        await ctx.db
          .delete(posts_categories)
          .where(eq(posts_categories.post_id, input.id));

        const items = input.categoryIds.map((cid) => ({
          post_id: input.id,
          category_id: cid,
        }));

        await ctx.db.insert(posts_categories).values(items);
      }

      const [updatedPost] = await ctx.db
        .select()
        .from(posts)
        .where(eq(posts.id, input.id))
        .limit(1);

      return updatedPost;
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .delete(posts_categories)
        .where(eq(posts_categories.post_id, input.id));
      await ctx.db.delete(posts).where(eq(posts.id, input.id));
      return { success: true };
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const [row] = await ctx.db
        .select()
        .from(posts)
        .where(eq(posts.id, input.id))
        .limit(1);

      if (!row) return null;

      const postCategories = await ctx.db
        .select({
          id: categories.id,
          name: categories.name,
        })
        .from(categories)
        .innerJoin(
          posts_categories,
          eq(categories.id, posts_categories.category_id)
        )
        .where(eq(posts_categories.post_id, row.id));

      return {
        ...row,
        categories: postCategories,
      };
    }),
});
