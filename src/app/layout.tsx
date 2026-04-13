import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kitchen Land — Plan Meals Around What You Already Have',
  description:
    'An inventory-first, expiration-aware meal planning app. Track what\'s in your kitchen, get meal plans that pull from recipes you\'ve collected, prioritize perishables, and generate the shopping lists you need.',
  openGraph: {
    title: 'Kitchen Land',
    description: 'Meal planning that starts with what\'s already in your kitchen.',
    url: 'https://kitchen.land',
    siteName: 'Kitchen Land',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-cream-50 text-umber-900">
        {children}
      </body>
    </html>
  );
}
