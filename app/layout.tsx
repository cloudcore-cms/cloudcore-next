import type { Metadata } from 'next';
import Link from 'next/link';
import { getSetting } from '@/lib/api';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const siteName = await getSetting<string>('siteName').catch(() => null);
  const siteDescription = await getSetting<string>('siteDescription').catch(() => null);

  return {
    title: {
      default: siteName || 'Cloudcore Site',
      template: `%s | ${siteName || 'Cloudcore Site'}`,
    },
    description: siteDescription || '',
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteName = await getSetting<string>('siteName').catch(() => null);

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <header className="border-b border-gray-200">
          <nav className="max-w-5xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-xl font-bold">
                {siteName || 'Cloudcore Site'}
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/" className="hover:text-gray-600">
                  Home
                </Link>
                <Link href="/blog" className="hover:text-gray-600">
                  Blog
                </Link>
              </div>
            </div>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="border-t border-gray-200 mt-16">
          <div className="max-w-5xl mx-auto px-4 py-8">
            <p className="text-center text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} {siteName || 'Cloudcore Site'}. Powered
              by Cloudcore CMS.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
