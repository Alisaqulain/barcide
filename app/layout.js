import './globals.css';

export const metadata = {
  title: 'La Maison | Fine Dining',
  description: 'An experience of refined flavours and impeccable service. Browse our menu and order from your table.',
  openGraph: {
    title: 'La Maison | Fine Dining',
    description: 'An experience of refined flavours and impeccable service.',
    url: 'https://barcide.vercel.app',
  },
  metadataBase: new URL('https://barcide.vercel.app'),
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'La Maison',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#2C2C2C',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="antialiased min-h-screen bg-cream text-charcoal">
        {children}
      </body>
    </html>
  );
}
