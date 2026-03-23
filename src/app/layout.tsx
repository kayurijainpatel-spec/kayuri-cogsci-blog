import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Kayuri | CogSci & AI",
    template: "%s | Kayuri CogSci AI",
  },
  description:
    "Weekly essays on cognitive science, artificial intelligence, behavioral economics, and the science of mind — by Kayuri.",
  openGraph: {
    siteName: "Kayuri CogSci AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-cream-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
