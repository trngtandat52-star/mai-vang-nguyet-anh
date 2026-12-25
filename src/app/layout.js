import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://maivangnguyetanh.vercel.app"),
  title: "Mai Vàng Nguyệt Ánh - Vườn Mai Chợ Lách, Bến Tre",
  description:
    "Chuyên cung cấp sỉ và lẻ các loại mai vàng Nguyệt Ánh tại Chợ Lách, Bến Tre: Mai ghép Giảo Thủ Đức, Cúc Thọ Hương, mai bonsai mini để bàn.",
  openGraph: {
    title: "Mai Vàng Nguyệt Ánh - Vườn Mai Chợ Lách, Bến Tre",
    description:
      "Chuyên cung cấp sỉ và lẻ mai giống, mai ghép Giảo Thủ Đức, Cúc Thọ Hương, mai bonsai để bàn tại Chợ Lách, Bến Tre.",
    url: "https://maivangnguyetanh.vercel.app",
    siteName: "Mai Vàng Nguyệt Ánh",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/hero_garden.jpg",
        width: 1200,
        height: 630,
        alt: "Vườn Mai Vàng Nguyệt Ánh - Chợ Lách, Bến Tre",
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-stone-900 selection:bg-amber-400 selection:text-amber-950 font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
