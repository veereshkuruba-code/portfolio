import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { profileData } from '@/data/profile';
import './globals.css';

export const metadata: Metadata = {
  title: `${profileData.name} | ${profileData.title}`,
  description: profileData.bio,
  authors: [{ name: profileData.name }],
  keywords: [
    'Java',
    'Backend Engineer',
    'Full Stack',
    'Microservices',
    'Kafka',
    'Spring Boot',
    'AWS',
    'React',
    'Software Engineer',
    'Bengaluru',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://veeresh.dev',
    title: `${profileData.name} | ${profileData.title}`,
    description: profileData.bio,
    siteName: 'Veeresh K Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profileData.name} | ${profileData.title}`,
    description: profileData.bio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90' font-weight='bold' fill='%230ea5e9'>V</text></svg>" />
      </head>
      <body className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-slate-100">
        <a href="#main" className="skip-to-main">
          Skip to main content
        </a>
        <Navbar />
        <main id="main" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
