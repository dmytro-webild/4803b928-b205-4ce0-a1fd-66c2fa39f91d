import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sphère Restaurant - Exquisite Dining Experience',
  description: 'Indulge in culinary artistry at Sphère. A modern restaurant offering seasonal menus, elegant ambiance, and exceptional service in a unique setting.',
  keywords: ["Sphère, restaurant, fine dining, gourmet, seasonal menu, luxury restaurant, culinary, reservation, private dining, Paris restaurant"],
  openGraph: {
    "title": "Sphère Restaurant - Exquisite Dining Experience",
    "description": "Indulge in culinary artistry at Sphère. A modern restaurant offering seasonal menus, elegant ambiance, and exceptional service in a unique setting.",
    "url": "https://www.sphere.com",
    "siteName": "Sphère",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/tasty-breaded-fish-with-puree-grilled-vegetables_651396-1447.jpg",
        "alt": "Elegant restaurant interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Sphère Restaurant - Exquisite Dining Experience",
    "description": "Indulge in culinary artistry at Sphère. A modern restaurant offering seasonal menus, elegant ambiance, and exceptional service in a unique setting.",
    "images": [
      "http://img.b2bpic.net/free-photo/tasty-breaded-fish-with-puree-grilled-vegetables_651396-1447.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
