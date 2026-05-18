import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Harry | Full-stack Developer Portfolio",
  description:
    "Portfolio of Harry, a full-stack developer. Experience at Webcyst Softwares building React Native, Node.js, and Laravel applications. Projects across mobile apps, e-commerce, and real-time systems.",
  keywords: [
    "Full Stack Developer",
    "React Native",
    "React.js",
    "Node.js",
    "Laravel",
    "Harry",
  ],
  authors: [{ name: "Harry" }],
  openGraph: {
    title: "Harry | Full-stack Developer Portfolio",
    description:
      "Full-stack developer specializing in React, React Native, Node.js, and Laravel.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-[#f4f4f5] dark:bg-[#0a0a0a] text-[#18181b] dark:text-[#fafafa] font-sans antialiased transition-colors duration-300 selection:bg-amber-600 selection:text-white min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
