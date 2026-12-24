"use client";

import { useState, useMemo, useRef } from "react";
import { CATEGORIES, GARDEN_INFO } from "@/data/maiData";
import ProductCard from "./ProductCard";
import {
  Search,
  X,
  RotateCcw,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProductCatalog({
  products = [],
  isLoading = false,
  onViewDetails,
  wishlist = [],
  onToggleWishlist,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const sliderRef = useRef(null);

  const priceOptions = [
    { id: "all", label: "Tất cả mức giá" },
    { id: "under-1.5m", label: "Dưới 1.5 triệu" },
    { id: "1.5m-3m", label: "1.5 triệu – 3 triệu" },
    { id: "3m-6m", label: "3 triệu – 6 triệu" },
    { id: "above-6m", label: "Trên 6 triệu" },
  ];

  const statusOptions = [
    { id: "all", label: "Tất cả trạng thái" },
    { id: "in_stock", label: "Còn hàng" },
    { id: "reserved", label: "Đang có cọc" },
    { id: "sold", label: "Đã bán" },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        if (selectedCategory !== "all") {
          const matchPrimary = item.category === selectedCategory;
          const matchSecondary =
            Array.isArray(item.categories) &&
            item.categories.includes(selectedCategory);
          if (!matchPrimary && !matchSecondary) return false;
        }

        if (statusFilter !== "all" && item.status !== statusFilter) {
          return false;
        }

        if (priceFilter === "under-1.5m" && item.price >= 1500000) return false;
        if (
          priceFilter === "1.5m-3m" &&
          (item.price < 1500000 || item.price > 3000000)
        )
          return false;
        if (
          priceFilter === "3m-6m" &&
          (item.price < 3000000 || item.price > 6000000)
        )
          return false;
        if (priceFilter === "above-6m" && item.price <= 6000000) return false;

        if (searchQuery.trim() !== "") {
          const query = searchQuery.toLowerCase().trim();
          const matchName = (item.name || "").toLowerCase().includes(query);
          const matchCode = (item.code || "").toLowerCase().includes(query);
          const matchStyle = (item.style || "").toLowerCase().includes(query);
          const matchDesc = (item.shortDesc || "").toLowerCase().includes(query);
          if (!matchName && !matchCode && !matchStyle && !matchDesc) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "age-desc") {
          return (parseInt(b.age) || 0) - (parseInt(a.age) || 0);
        }
        return 0;
      });
  }, [products, selectedCategory, searchQuery, priceFilter, statusFilter, sortBy]);

  const getCategoryCount = (catId) => {
    if (catId === "all") return products.length;
    return products.filter(
      (p) =>
        p.category === catId ||
        (Array.isArray(p.categories) && p.categories.includes(catId))
    ).length;
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setPriceFilter("all");
    setStatusFilter("all");
    setSortBy("featured");
    if (sliderRef.current) sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
  };

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const distance = Math.max(sliderRef.current.clientWidth * 0.85, 300);
    sliderRef.current.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const hasActiveFilter =
    selectedCategory !== "all" ||
    priceFilter !== "all" ||
    statusFilter !== "all" ||
    searchQuery.trim() !== "";

  return (
    <section id="products" className="py-10 sm:py-14 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Category Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
              Danh sách cây mai
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              {filteredProducts.length} sản phẩm · Lướt sang phải để xem thêm
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    if (sliderRef.current) sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-stone-900 text-white"
                      : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-50"
                  }`}
                >
                  {cat.name} ({getCategoryCount(cat.id)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl border border-stone-200 p-3 sm:p-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
            <div className="sm:col-span-2 lg:col-span-5 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên cây, mã cây..."
                className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 text-stone-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-3 relative">
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full py-2 px-3 pr-8 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 text-stone-700 appearance-none cursor-pointer"
              >
                {priceOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="lg:col-span-2 relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2 px-3 pr-8 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 text-stone-700 appearance-none cursor-pointer"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="lg:col-span-2 relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-2 px-3 pr-8 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-stone-400 text-stone-700 appearance-none cursor-pointer"
              >
                <option value="featured">Mặc định</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
                <option value="age-desc">Tuổi cây cao nhất</option>
              </select>
              <ChevronDown className="w-4 h-4 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {hasActiveFilter && (
            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
              <span>Đang lọc {filteredProducts.length} kết quả</span>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-amber-700 font-medium hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>

        {/* 2-Row Horizontal Product Slider */}
        {isLoading ? (
          <div className="grid grid-rows-2 grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] md:auto-cols-[31%] lg:auto-cols-[23.8%] gap-3 sm:gap-4 overflow-x-auto pb-3">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-stone-200 overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-stone-200" />
                <div className="p-4 space-y-2.5">
                  <div className="h-3 bg-stone-200 rounded w-1/3" />
                  <div className="h-4 bg-stone-200 rounded w-5/6" />
                  <div className="h-4 bg-stone-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div>
            {/* Scroll Controls */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-stone-500">
                Vuốt ngang hoặc bấm mũi tên để xem thêm cây
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollSlider("left")}
                  aria-label="Lướt sang trái"
                  className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider("right")}
                  aria-label="Lướt sang phải"
                  className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={sliderRef}
              className={`grid ${
                filteredProducts.length > 1 ? "grid-rows-2" : "grid-rows-1"
              } grid-flow-col auto-cols-[68%] sm:auto-cols-[44%] md:auto-cols-[31%] lg:auto-cols-[23.8%] gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth`}
            >
              {filteredProducts.map((product) => (
                <div key={product.id} className="snap-start h-full">
                  <ProductCard
                    product={product}
                    onViewDetails={onViewDetails}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={onToggleWishlist}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl p-10 text-center max-w-md mx-auto border border-stone-200">
            <h3 className="text-base font-semibold text-stone-900 mb-1.5">
              {products.length === 0
                ? "Chưa có sản phẩm nào"
                : "Không tìm thấy cây phù hợp"}
            </h3>
            <p className="text-sm text-stone-500 mb-5">
              {products.length === 0
                ? "Nhà vườn đang cập nhật cây mới. Bạn có thể nhắn Zalo để xem cây trực tiếp tại vườn."
                : "Thử thay đổi bộ lọc hoặc nhắn Zalo để nhà vườn tìm cây đúng ý bạn."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {products.length > 0 && (
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-medium"
                >
                  Đặt lại bộ lọc
                </button>
              )}
              <a
                href={GARDEN_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#0068FF] hover:bg-[#0057d6] text-white text-sm font-medium"
              >
                Nhắn Zalo nhà vườn
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
