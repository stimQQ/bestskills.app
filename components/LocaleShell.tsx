import '@/app/globals.css';
import { Roboto_Slab, Roboto_Mono } from 'next/font/google';
import { HTML_LANG, type Locale } from '@/lib/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const robotoSlab = Roboto_Slab({
  variable: '--font-roboto-slab',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
});

export function LocaleShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={HTML_LANG[locale]} className="dark">
      <body
        className={`${robotoSlab.variable} ${robotoMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
