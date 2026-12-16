import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Infuse Fragrance",
  description: "Infuse Fragrance",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {/* Header goes here */}
        <main className="flex-1">{children}</main>
        {/* Footer goes here */}
      </body>
    </html>
  );
}
