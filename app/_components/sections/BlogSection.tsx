"use client";

import { Badge } from "@/app/_components/ui/Badge";
import { BLOGS } from "@/app/_data/blogs";

export function BlogSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28" style={{ background: "#eff4ff" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <Badge color="#006a66">Insights</Badge>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold" style={{ color: "#0d1c2e" }}>Read Our Blogs</h2>
          </div>
          <a href="#" className="text-sm font-semibold flex items-center gap-1.5 transition-all hover:gap-2.5" style={{ color: "#532aa8" }}>
            View All Articles →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.map((blog) => (
            <article key={blog.title} className="rounded-2xl overflow-hidden card-hover cursor-pointer" style={{ background: "#fff", border: "1px solid #dce9ff" }}>
              <div className="relative h-48 overflow-hidden">
                <img src={blog.img} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider" style={{ background: `${blog.tagColor}ee`, color: "white" }}>
                    {blog.tag}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#7a7484" }}>{blog.readTime}</span>
                </div>
                <h3 className="text-base font-bold mb-2 leading-snug" style={{ color: "#0d1c2e" }}>{blog.title}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#494453" }}>{blog.desc}</p>
                <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: blog.tagColor }}>
                  Read more →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
