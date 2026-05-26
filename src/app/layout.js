import "./globals.css";

export const metadata = {
  title: "N7 — The New Foundation of Modern Banking",
  description:
    "Future of Banking Products built with Focus to deliver ambient user experience and a customer-centric approach. Core Banking, Digital Banking, Open Banking solutions.",
  keywords: [
    "banking",
    "fintech",
    "core banking",
    "digital banking",
    "N7",
    "CB7",
    "open banking",
  ],
  openGraph: {
    title: "N7 — The New Foundation of Modern Banking",
    description:
      "Future of Banking Products built with Focus to deliver ambient user experience and a customer-centric approach.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
