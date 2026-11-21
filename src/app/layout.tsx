import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Grace Wood Service Villa | Pulpally, Wayanad, Kerala',
  description: 'Exclusive 3-bedroom private plantation villa in Pulpally, Wayanad. Complete privacy with 4 acres of coffee walks, evening campfire, kitchen, and authentic Kerala home-cooked dining.',
  icons: {
    icon: '/brand/logo.png',
  },
  openGraph: {
    title: 'Grace Wood Service Villa | Pulpally, Wayanad',
    description: 'Exclusive 3-bedroom private plantation villa in Pulpally, Wayanad.',
    images: ['/brand/logo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fbf9f5] text-[#151d18] antialiased selection:bg-emerald-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
