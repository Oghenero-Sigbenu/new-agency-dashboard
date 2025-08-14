import type { Metadata } from "next";
import AppContext from "@/components/Provider"
import "./globals.css";


export const metadata: Metadata = {
  title: "Payrail Admin Dashboard 2.0",
  description: "Payrail Admin Dashboard 2.0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`h-screen border-[red] w-screen`}
      >
        <AppContext>
          {children}
        </AppContext>
      </body>
    </html>
  );
}
