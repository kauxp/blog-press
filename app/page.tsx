"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, Layout, Shield } from "lucide-react";

// Feature card
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 border rounded-2xl shadow-sm hover:shadow-lg transition">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-primary/5 to-background">
      {/* HERO */}
      <section className="flex-1 flex items-center">
        <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
              Build & share beautiful stories with BlogPress
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-xl">
              A modern blogging platform powered by Next.js, tRPC and TypeScript
              — fast to build, delightful to use.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/blog">
                <Button size="lg" className="px-8">
                  Explore Blog
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="px-8">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              Powerful features
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              Everything you need to create, manage and grow your blog.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Fast editor"
              description="Write in Markdown with live preview, autosave and image uploads."
            />

            <FeatureCard
              icon={<Layout className="w-6 h-6" />}
              title="Flexible layout"
              description="Customizable themes, responsive design and SEO-friendly markup."
            />

            <FeatureCard
              icon={<Shield className="w-6 h-6" />}
              title="Secure & scalable"
              description="Built with modern stacks to scale as your audience grows."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary/5 to-purple-50 border-t">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">
            Ready to start your writing journey?
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Sign up, create your first post and share it with the world.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg">Create your first post</Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline">
                Explore posts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 border-t">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} BlogPress — Built with Next.js & tRPC
          </div>
          <div className="flex gap-3 items-center">
            <Link href="/privacy" className="text-sm text-muted-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
