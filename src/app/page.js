"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import ProductCatalog from "@/components/ProductCatalog";
import GardenIntro from "@/components/GardenIntro";
import ProductDetailModal from "@/components/ProductDetailModal";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WishlistDrawer from "@/components/WishlistDrawer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  // Chỉ lấy sp từ API (do admin thêm) — không dùng data tĩnh mặc định
  useEffect(() => {
    // Luôn fetch lại từ server để lấy data mới nhất từ admin
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          const cleaned = data.products.map((p) => ({
            ...p,
            category: p.category === "giong-moi" ? "giong-moi" : "mai-giao",
            categories: [p.category === "giong-moi" ? "giong-moi" : "mai-giao"],
            categoryName: p.category === "giong-moi" ? "Mai Giống Mới & Đột Biến" : "Các loại Mai Giảo"
          }));
          setProducts(cleaned);
          try {
            localStorage.setItem("mai_products_data", JSON.stringify(cleaned));
          } catch {}
        }
      })
      .catch(() => {})
      .finally(() => setIsLoadingProducts(false));

    // Lắng nghe khi admin thêm/sửa/xóa sp ở tab khác
    const handleStorageChange = (e) => {
      if (e.key === "mai_products_data" && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          const cleaned = parsed.map((p) => ({
            ...p,
            category: p.category === "giong-moi" ? "giong-moi" : "mai-giao",
            categories: [p.category === "giong-moi" ? "giong-moi" : "mai-giao"],
            categoryName: p.category === "giong-moi" ? "Mai Giống Mới & Đột Biến" : "Các loại Mai Giảo"
          }));
          setProducts(cleaned);
        } catch {}
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Save wishlist to localStorage
  const saveWishlist = (newList) => {
    setWishlist(newList);
    try {
      localStorage.setItem("mai_wishlist", JSON.stringify(newList));
    } catch {
      // Fallback
    }
  };

  const handleToggleWishlist = (product) => {
    const exists = wishlist.includes(product.id);
    let updated;
    if (exists) {
      updated = wishlist.filter((id) => id !== product.id);
    } else {
      updated = [...wishlist, product.id];
    }
    saveWishlist(updated);
  };

  const handleRemoveFromWishlist = (productId) => {
    const updated = wishlist.filter((id) => id !== productId);
    saveWishlist(updated);
  };

  const handleClearWishlist = () => {
    saveWishlist([]);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 selection:bg-amber-400 selection:text-amber-950 font-sans">
      {/* Fixed/Sticky Header */}
      <Header
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setWishlistDrawerOpen(true)}
      />

      {/* Hero Banner Section */}
      <HeroBanner />

      {/* Main Product Catalog Section */}
      <ProductCatalog
        products={products}
        isLoading={isLoadingProducts}
        onViewDetails={(product) => setSelectedProduct(product)}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Garden Introduction */}
      <GardenIntro />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Contact Form & Google Maps Section */}
      <ContactSection />

      {/* Full Footer */}
      <Footer />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isWishlisted={wishlist.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        wishlist={wishlist}
        products={products}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onClearWishlist={handleClearWishlist}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      {/* Floating Call & Zalo Quick Contact Buttons */}
      <FloatingContact />
    </main>
  );
}
