import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/contexts/LanguageContext';

export const metadata: Metadata = {
  title: 'شركة التوصيل مصر | Delivery Company Egypt',
  description: 'خدمة توصيل سريعة وآمنة لجميع أنحاء مصر - Fast and secure delivery service across Egypt',
  keywords: 'delivery, shipping, Egypt, توصيل, شحن, مصر',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}