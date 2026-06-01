import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vincent Blue',
  description: 'Somewhere Between Dreams And Real Life',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
