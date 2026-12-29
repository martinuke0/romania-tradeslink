import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradesLink RO | Meseriași de încredere",
  description: "Găsește electricieni, instalatori și meseriași disponibili rapid în România.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
