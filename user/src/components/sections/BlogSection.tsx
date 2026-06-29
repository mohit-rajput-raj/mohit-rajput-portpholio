"use client";
import React from "react";
import { useBlogs } from "@/hooks/usePortfolioData";
import { ErrorState } from "@/components/ErrorState";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ArrowUpRight, Eye } from "lucide-react";

function BlogsInner() {
  const { data: blogs, isLoading, isError, error } = useBlogs();



  const published = React.useMemo(() => {
    if (!blogs) return [];
    return blogs.filter((b) => b.status === "published").sort((a, b) =>
      new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime()
    );
  }, [blogs]);

  if (isError) return <ErrorState title="Error" message="Failed to load journal articles" onRetry={() => window.location.reload()} />;

  return (
    <div className="relative min-h-screen w-full bg-[#0a0908] border-t border-[#c5a880]/10 py-24 md:py-32 px-8 md:px-24 overflow-hidden">
      <div className="absolute top-0 left-0 font-serif text-[18vw] opacity-[0.02] leading-none pointer-events-none select-none">BLOG</div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880] uppercase mb-4">Insights &amp; Articles</div>
          <h2 className="font-serif text-5xl md:text-7xl">Journal</h2>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !published.length ? (
          <EmptyState title="No Articles Published" description="Blog posts will appear here once published." />
        ) : (
          <div className="flex flex-col divide-y divide-[#c5a880]/10">
            {published.map((blog, i) => (
              <div key={blog._id} className="group py-10 first:pt-0 last:pb-0 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/60 uppercase">
                        {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </span>
                      {blog.views > 0 && (
                        <span className="flex items-center gap-1 font-mono text-[9px] text-[#c5a880]/40">
                          <Eye size={10} /> {blog.views}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl md:text-3xl mb-3 group-hover:text-[#c5a880] transition-colors duration-300">{blog.title}</h3>

                    {blog.summary && <p className="text-sm opacity-50 leading-relaxed mb-4 max-w-2xl">{blog.summary}</p>}

                    {blog.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 border border-[#c5a880]/15 rounded font-mono text-[9px] tracking-widest uppercase text-[#c5a880]/50">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end">
                    {blog.coverImage ? (
                      <div className="w-full h-44 rounded-xl overflow-hidden">
                        <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                    ) : (
                      <div className="w-14 h-14 rounded-full border border-[#c5a880]/20 flex items-center justify-center group-hover:border-[#c5a880] group-hover:-rotate-45 transition-all duration-300">
                        <ArrowUpRight size={20} className="text-[#c5a880]" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BlogSection() {
  return <BlogsInner />;
}
