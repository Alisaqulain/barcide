import './globals.css';

export const metadata = {
  title: 'La Maison | Fine Dining',
  description: 'QR Menu & Table Ordering',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-cream text-charcoal">
        {children}
      </body>
    </html>
  );
}
