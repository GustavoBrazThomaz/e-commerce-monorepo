import { DM_Sans, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import "@workspace/ui/globals.css";
import { cn } from "@workspace/ui/lib/utils";

const dmSans = DM_Sans({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

import { CartSheet } from "../components/cart/CartSheet";
import { Header } from "../components/layout/Header";
import { CartProvider } from "../providers/CartContext";
import { QueryProvider } from "../providers/QueryProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", dmSans.variable)}
    >
      <body className="min-h-screen bg-background text-foreground">
        <QueryProvider>
          <CartProvider>
            <ThemeProvider>
              <Header />
              <main>{children}</main>
              <CartSheet />
            </ThemeProvider>
          </CartProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
