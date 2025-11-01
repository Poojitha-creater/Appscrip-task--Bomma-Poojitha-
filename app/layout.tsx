// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Frontend Assignment",
  description: "Created by Bomma Poojitha",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}