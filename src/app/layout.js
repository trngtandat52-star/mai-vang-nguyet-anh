import "./globals.css";

export const metadata = {
  title: "Mai Vàng Nguyệt Ánh - Tinh Hoa Mai Vàng Chợ Lách, Bến Tre",
  description: "Vườn Mai Nguyệt Ánh tại Chợ Lách, Bến Tre chuyên cung cấp mai giống và các loại mai ghép như Giảo Thủ Đức, Cúc Thọ Hương, Siêu Bông Sài Gòn; tư vấn chọn giống và hướng dẫn trồng mai.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className="h-full scroll-smooth antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-stone-900 selection:bg-amber-400 selection:text-amber-950 font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
