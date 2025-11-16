export const metadata = {
  title: 'Cyber Cafe Nigeria ? Fast, Reliable Internet & Services',
  description: 'Premium cyber cafe services in Nigeria: high-speed internet, printing, scanning, gaming, and co-working. Affordable, reliable, and secure.',
  openGraph: {
    title: 'Cyber Cafe Nigeria',
    description: 'Premium cyber cafe services in Nigeria',
    url: 'https://agentic-5f376259.vercel.app',
    siteName: 'Cyber Cafe Nigeria',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyber Cafe Nigeria',
    description: 'Premium cyber cafe services in Nigeria'
  }
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
