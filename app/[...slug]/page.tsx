import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/lib/api';
import { BlockRenderer } from '@/components/BlockRenderer';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const slugPath = slug.join('/');
  const page = await getPageBySlug(slugPath).catch(() => null);

  if (!page) {
    return { title: 'Page Not Found' };
  }

  return {
    title: page.title,
  };
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;
  const slugPath = slug.join('/');
  const page = await getPageBySlug(slugPath).catch(() => null);

  if (!page) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{page.title}</h1>
      <div className="prose prose-lg max-w-none">
        <BlockRenderer blocks={page.blocks} />
      </div>
    </div>
  );
}
