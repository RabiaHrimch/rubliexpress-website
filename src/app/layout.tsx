import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'RubliExpress',
  description:
    'تحويل آمن وسهل من الدرهم المغربي إلى الروبل للطلبة المغاربة في روسيا',
  manifest: '/manifest.webmanifest',
  keywords: [
    'تحويل أموال',
    'المغرب',
    'روسيا',
    'درهم مغربي',
    'روبل روسي',
    'طلبة مغاربة',
    'سعر الصرف',
    'إرسال أموال',
    'RubliExpress',
    'mad to rub',
    'روبل روسي to درهم مغربي',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
