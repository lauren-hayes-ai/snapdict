import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton, SignInButton } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "SnapDict — Dictionary & Word Intelligence API",
  description: "Definitions, phonetics, etymology, and synonyms via a simple REST API.",
};

const navStyle: React.CSSProperties = {
  borderBottom: '1px solid #1e293b',
  background: 'rgba(3,7,18,0.95)',
  backdropFilter: 'blur(8px)',
  position: 'sticky',
  top: 0,
  zIndex: 50,
};
const navInner: React.CSSProperties = {
  maxWidth: 1100, margin: '0 auto', padding: '0 32px',
  height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
};
const logo: React.CSSProperties = { fontSize: 18, fontWeight: 700, color: '#818cf8', textDecoration: 'none' };
const navLinks: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 24 };
const navLink: React.CSSProperties = { fontSize: 14, color: '#64748b', textDecoration: 'none' };
const signInBtn: React.CSSProperties = { fontSize: 14, background: '#4f46e5', color: '#fff', padding: '7px 18px', borderRadius: 7, border: 'none', cursor: 'pointer', fontWeight: 600 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en">
        <body style={{ margin: 0, background: '#030712', color: '#f1f5f9', fontFamily: 'Inter, system-ui, sans-serif' }}>
          <nav style={navStyle}>
            <div style={navInner}>
              <Link href="/" style={logo}>SnapDict</Link>
              <div style={navLinks}>
                <Link href="/docs" style={navLink}>Docs</Link>
                <Link href="/#pricing" style={navLink}>Pricing</Link>
                <SignedIn>
                  <Link href="/dashboard" style={navLink}>Dashboard</Link>
                  <UserButton />
                </SignedIn>
                <SignedOut>
                  <SignInButton mode="modal">
                    <button style={signInBtn}>Sign In</button>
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
