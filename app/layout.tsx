import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Broadway Musical',
  description: 'Create Broadway musical concepts with story, audience, music style, and cultural relevance.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
