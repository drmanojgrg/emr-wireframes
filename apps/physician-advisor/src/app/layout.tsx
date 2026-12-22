import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { AuthProvider } from "@/contexts/AuthContext";
import { SMARTProvider } from "@/contexts/SMARTContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kent Hospital UR-PA Platform | AI-Powered Clinical Decision Support",
  description: "Revolutionary UR-PA workflow engine with real-time clinical decision support. Achieve 94% success rate, reduce review time to 2.3 minutes, and transform healthcare operations with intelligent automation.",
  keywords: [
    "Utilization Review",
    "Physician Advisor", 
    "Healthcare Technology",
    "Clinical Decision Support",
    "Epic EMR Integration",
    "Healthcare Analytics",
    "Revenue Cycle Management",
    "Medicare Compliance",
    "AI Healthcare",
    "Hospital Operations"
  ],
  authors: [{ name: "Kent Hospital UR-PA Team" }],
  creator: "Kent Hospital",
  publisher: "Kent Hospital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://kent-hospital-urpa.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Kent Hospital UR-PA Platform | AI-Powered Clinical Decision Support",
    description: "Revolutionary UR-PA workflow engine with real-time clinical decision support. Achieve 94% success rate and transform healthcare operations.",
    url: 'https://kent-hospital-urpa.vercel.app',
    siteName: 'Kent Hospital UR-PA Platform',
    images: [
      {
        url: '/social-preview.png',
        width: 1200,
        height: 630,
        alt: 'Kent Hospital UR-PA Platform - AI-Powered Clinical Decision Support',
      },
      {
        url: '/herofinalURPA.jpg',
        width: 1200,
        height: 630,
        alt: 'UR-PA Workflow Engine with Real-time Analytics',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kent Hospital UR-PA Platform | AI-Powered Clinical Decision Support',
    description: 'Revolutionary UR-PA workflow engine with 94% success rate. Transform healthcare operations with intelligent automation.',
    creator: '@KentHospital',
    images: ['/social-preview.png'],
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
  verification: {
    google: 'your-google-verification-code',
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
        suppressHydrationWarning={true}
      >
        <AuthProvider>
          <SMARTProvider>
            <ErrorBoundary>
              {children}
            </ErrorBoundary>
          </SMARTProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
