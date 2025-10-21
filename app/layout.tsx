import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import { blogMetadata } from '@/data/posts';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: blogMetadata.title,
    template: `%s | ${blogMetadata.title}`,
  },
  description: blogMetadata.description,
  keywords: ['前端开发', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  authors: [{ name: blogMetadata.author }],
  creator: blogMetadata.author,
  themeColor: '#3b82f6',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: blogMetadata.title,
    title: blogMetadata.title,
    description: blogMetadata.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: blogMetadata.title,
    description: blogMetadata.description,
    creator: blogMetadata.author,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header 
          title={blogMetadata.title} 
          description={blogMetadata.description} 
        />
        <main className="flex-1">
          {children}
        </main>
        <Footer 
          author={blogMetadata.author}
          socialLinks={blogMetadata.socialLinks}
        />
      </body>
    </html>
  );
}