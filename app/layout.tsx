import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton, SignInButton } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SnapDict — Dictionary & Word Intelligence API",
  description: "Definitions, phonetics, etymology, and synonyms via a simple REST API. Built for developers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en" className="dark">
        <body className={`${inter.className} bg-gray-950 text-gray-100 min-h-screen`}>
          <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                SnapDict
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/docs" className="text-sm text-gray-400 hover:text-white transition">Docs</Link>
                <Link href="/#pricing" className="text-sm text-gray-400 hover:text-white transition">Pricing</Link>
                <SignedIn>
                  <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white transition">Dashboard</Link>
                  <UserButton />
                </SignedIn>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="text-sm bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg transition">
                      Sign In
                    </button>
                  </SignInButton>
                </SignedOut>
              </div>
            </div>
          </nav>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
