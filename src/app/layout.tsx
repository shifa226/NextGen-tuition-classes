import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_NAME } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Class 10 & PUC Tuition in Bengaluru`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Expert evening tuition for Class 10, 1st PUC & 2nd PUC students. Physics, Chemistry, Maths, Computer Science, English & Hindi. Small batches, 4 PM – 7 PM.",
  keywords: [
    "tuition classes",
    "Class 10 tuition",
    "PUC coaching",
    "Physics tuition",
    "Chemistry tuition",
    "Mathematics tuition",
    "Bengaluru tuition",
    "NextGen Tuition",
  ],
  openGraph: {
    title: SITE_NAME,
    description:
      "Personalized coaching for Class 10, 1st PUC & 2nd PUC students. Enroll now!",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-navy text-foreground">{children}</body>
    </html>
  );
}
