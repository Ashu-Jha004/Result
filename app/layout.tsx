import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'AKTU OneView – Student Login | Dr. A.P.J. Abdul Kalam Technical University',
  description: 'Official AKTU Student Portal (OneView). Check results, attendance, and more. Enter your roll number and date of birth to access your dashboard.',
  keywords: 'AKTU, AKTU OneView, AKTU student login, AKTU results, Dr. A.P.J. Abdul Kalam Technical University, Lucknow, student portal',
  authors: [{ name: 'AKTU' }],
  openGraph: {
    title: 'AKTU OneView – Student Login',
    description: 'Official student portal of Dr. A.P.J. Abdul Kalam Technical University, Lucknow.',
    url: 'https://yourdomain.com',
    siteName: 'AKTU OneView',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg', // create a branded OG image
        width: 1200,
        height: 630,
        alt: 'AKTU OneView Login',
      },
    ],
    locale: 'hi_IN', // or en_IN
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AKTU OneView – Student Login',
    description: 'Official AKTU student portal for results and updates.',
    images: ['https://yourdomain.com/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://yourdomain.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
