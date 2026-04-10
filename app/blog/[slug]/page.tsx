import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/api';
import { BlockRenderer } from '@/components/BlockRenderer';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/blog" className="text-blue-600 hover:underline text-sm mb-8 inline-block">
        ← Back to Blog
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <time dateTime={post.publishedAt || post.createdAt}>
            {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {post.categories && post.categories.length > 0 && (
            <span>
              in{' '}
              {post.categories.map((cat, i) => (
                <span key={cat.id}>
                  <Link href={`/blog/category/${cat.slug}`} className="hover:text-blue-600">
                    {cat.name}
                  </Link>
                  {i < post.categories!.length - 1 && ', '}
                </span>
              ))}
            </span>
          )}
        </div>
      </header>

      <div className="prose prose-lg max-w-none">
        <BlockRenderer blocks={post.blocks} />
      </div>

      {post.tags && post.tags.length > 0 && (
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/blog/tag/${tag.slug}`}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}
