import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default function Blog() {
  const posts = getPosts();

  return (
    <main className="max-w-3xl mx-auto py-16">
      <h1 className="text-4xl font-bold mb-10">Data Lab Notes</h1>

      <div className="space-y-6">
        {posts.map((post: any) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <div className="p-6 border rounded-xl hover:shadow-lg transition">
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-500 text-sm">{post.date}</p>
              <p>{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}