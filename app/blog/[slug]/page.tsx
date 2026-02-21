// 1. Importe a função do local onde ela está definida
import { getPost } from "@/lib/posts";

// app/blog/[slug]/page.tsx

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  // 1. Aguarde a resolução do params
  const { slug } = await params;

  // 2. Agora o slug existe e você pode passá-lo para o getPost
  const post = await getPost(slug);

  return (
    <article className="prose mx-auto py-16">
      {/* Resto do seu código (ex: <h1>{post.title}</h1>) */}
      <h1>{post.title}</h1> 
      <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
    </article>
  );
}
