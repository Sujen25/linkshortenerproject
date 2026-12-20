import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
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

export const metadata: Metadata = {
  title: "Shortly | Short links, clear direction",
  description:
    "Turn long URLs into neat, memorable links. Share them anywhere, then see how they make their way out in the world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider
          appearance={{
            theme: shadcn,
            variables: {
              colorBackground: "#09090b",
              colorForeground: "#fafafa",
              colorInput: "#18181b",
              colorInputForeground: "#fafafa",
              colorMuted: "#18181b",
              colorMutedForeground: "#a1a1aa",
              colorNeutral: "#a1a1aa",
              colorBorder: "#27272a",
              colorPrimary: "#fafafa",
              colorPrimaryForeground: "#09090b",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}