import "./globals.css";

export const metadata = {
  title: "Azima Salon | Dunwoody's Trusted Salon Since 1994",
  description:
    "Premium haircuts, color, styling, keratin, and beauty services with a welcoming neighborhood feel in Dunwoody and Atlanta."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
