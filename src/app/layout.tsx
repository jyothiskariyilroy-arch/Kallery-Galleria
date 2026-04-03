import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kallery Galleria — Premium Commercial Asset | Karuvannur, Thrissur",
  description:
    "12,000 sq ft institutional-grade commercial building at Puthenthodu, Karuvannur. Premium highway frontage, full regulatory clearance, ample parking. Available for lease at ₹3.5L/mo or outright sale at ₹8.5Cr.",
  keywords: [
    "Kallery Galleria",
    "commercial property Thrissur",
    "commercial building Irinjalakuda",
    "NRI investment Kerala",
    "property for lease Karuvannur",
    "commercial real estate Kerala",
  ],
  openGraph: {
    title: "Kallery Galleria — Premium Commercial Asset",
    description: "12,000 sq ft. Highway frontage. Fully compliant. Available for lease or sale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
