"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { PRODUCTS, CATEGORIES, GARDEN_INFO } from "@/data/maiData";
import { checkAdminSession, loginAdmin, logoutAdmin } from "@/lib/adminClient";
import {
  Lock,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  Ban,
  Search,
  Filter,
  ArrowLeft,
  RefreshCw,
  LogOut,
  Save,
  X,
  Sparkles,
  TreePine,
  DollarSign,
  Package,
  Layers,
  Eye,
  ShieldCheck,
  AlertCircle,
  Camera,
  UploadCloud,
  ImageIcon,
  Loader2
} from "lucide-react";

const SAMPLE_IMAGES = [
  { url: "/images/mai_ghep_nho.jpg", label: "Mai Ghép Nhỏ Để Bàn" },
  { url: "/images/mai_cuc_thohuong.jpg", label: "Mai Cúc Thọ Hương" },
  { url: "/images/mai_cam_thach.jpg", label: "Mai Đột Biến Cẩm Thạch" },
  { url: "/images/mai_giao_thuduc.jpg", label: "Mai Giảo Siêu Bông" },
  { url: "/images/mai_mini_table.jpg", label: "Mai Mini Để Bàn" },
  { url: "/images/mai_bonsai_bay.jpg", label: "Mai Bonsai Dáng Bay" },
  { url: "/images/mai_bonsai_long.jpg", label: "Mai Dáng Long Mini" },
  { url: "/images/mai_the_nghe_thuat.jpg", label: "Mai Thế Nghệ Thuật" },
  { url: "/images/mai_nguyen_thuy.jpg", label: "Mai Nguyên Thủy 5 Cánh" }
];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toastMessage, setToastMessage] = useState("");



  // Check login session on mount
  useEffect(() => {
    checkAdminSession()
      .then(setIsAuthenticated)
      .catch((error) => console.error("Could not check admin session:", error));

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
      .catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
    await loginAdmin(pinInput);
    setIsAuthenticated(true);
    setPinInput("");
    setLoginError("");
    } catch (error) {
    setLoginError(error.message);
    }
  };

  const handleLogout = async () => {
    try {
    await logoutAdmin();
    setIsAuthenticated(false);
    } catch (error) {
    showToast(error.message);
    }
  };

  // Save products to both API and localStorage
  const persistProducts = async (newList) => {
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: newList })
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Không lưu được sản phẩm.");
      }

      setProducts(newList);
      try {
        localStorage.setItem("mai_products_data", JSON.stringify(newList));
      } catch {}
      return true;
    } catch (err) {
      console.error("Lỗi khi ghi lên máy chủ:", err);
      showToast(err.message || "Không lưu được sản phẩm.");
      return false;
    }
  };

  // Quick Status Toggle
  const handleQuickStatusChange = async (productId, newStatus) => {
    const updated = products.map((item) => {
      if (item.id === productId) {
        let statusText = "Còn hàng";
        if (newStatus === "reserved") statusText = "Đang cọc";
        if (newStatus === "sold") statusText = "Đã bán";
        return { ...item, status: newStatus, statusText };
      }
      return item;
    });
    if (await persistProducts(updated)) showToast("Đã cập nhật trạng thái cây!");
  };

  // Delete Product
  const handleDeleteProduct = async (product) => {
    if (confirm(`Bạn có chắc chắn muốn xóa cây [${product.code}] ${product.name}?`)) {
      const updated = products.filter((item) => item.id !== product.id);
      if (await persistProducts(updated)) showToast(`Đã xóa cây [${product.code}] thành công!`);
    }
  };

  // Reset to default sample
  const handleResetToDefault = async () => {
    if (confirm("Khôi phục toàn bộ danh sách sản phẩm về mẫu mặc định ban đầu?")) {
      if (await persistProducts(PRODUCTS)) showToast("Đã khôi phục danh sách sản phẩm gốc!");
    }
  };



  // Metrics
  const metrics = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.status === "in_stock").length;
    const reserved = products.filter((p) => p.status === "reserved").length;
    const sold = products.filter((p) => p.status === "sold").length;
    const totalValue = products.reduce((sum, p) => sum + p.price, 0);
    return {
      total,
      inStock,
      reserved,
      sold,
      totalValueFormatted: new Intl.NumberFormat("vi-VN").format(totalValue) + " đ"
    };
  }, [products]);

  // Filtered products list in table
  const displayedList = useMemo(() => {
    return products.filter((item) => {
      if (categoryFilter !== "all") {
        const matchPrimary = item.category === categoryFilter;
        const matchSecondary = Array.isArray(item.categories) && item.categories.includes(categoryFilter);
        if (!matchPrimary && !matchSecondary) return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchCode = item.code?.toLowerCase().includes(q);
        const matchName = item.name?.toLowerCase().includes(q);
        const matchStyle = item.style?.toLowerCase().includes(q);
        if (!matchCode && !matchName && !matchStyle) return false;
      }
      return true;
    });
  }, [products, categoryFilter, statusFilter, searchQuery]);

  // If not logged in, show login form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-stone-950 border border-amber-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-44 h-44 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center mb-8 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-4 shadow-lg text-2xl border-2 border-amber-300">
              🌸
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              TRANG QUẢN TRỊ VƯỜN MAI
            </h1>
            <p className="text-xs text-amber-300/80 font-medium mt-1">
              {GARDEN_INFO.brandName} (Bến Tre)
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 relative z-10">
            <div>
              <label className="block text-xs font-bold text-stone-300 uppercase mb-2">
                Mật mã quản trị
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Nhập mật khẩu quản trị"
                  className="w-full pl-10 pr-4 py-3 bg-stone-900 border border-stone-700 focus:border-amber-500 rounded-xl text-white text-sm outline-none transition-colors"
                  autoFocus
                />
              </div>
              {loginError && (
                <p className="text-xs text-rose-400 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {loginError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-black rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-95"
            >
              Đăng Nhập Quản Trị
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-800 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay về trang bán hàng</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-stone-900 font-sans pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-900 text-amber-300 px-5 py-3 rounded-2xl shadow-2xl border border-amber-400/40 text-sm font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Navigation */}
      <header className="bg-stone-950 text-white sticky top-0 z-30 border-b border-amber-500/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-lg text-stone-950 font-bold border border-amber-300">
              🌸
            </div>
            <div>
              <span className="block text-sm sm:text-base font-extrabold text-white tracking-tight">
                {GARDEN_INFO.name} – QUẢN TRỊ VƯỜN
              </span>
              <span className="block text-[11px] text-amber-400 font-medium">
                Cập nhật cây, giá bán & tình trạng tức thì
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-2">
            <Link
              href="/admin/them-cay"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Cây</span>
            </Link>

            <Link
              href="/admin/up-hinh"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Thư Viện Ảnh</span>
              <span className="sm:hidden">Ảnh</span>
            </Link>

            <Link
              href="/"
              target="_blank"
              title="Xem Trang Web"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded-xl border border-stone-700 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Xem Trang Web</span>
            </Link>

            <button
              onClick={handleResetToDefault}
              title="Khôi phục danh sách gốc nếu cần"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium rounded-xl border border-stone-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-stone-400" />
              <span className="hidden md:inline">Khôi Phục Gốc</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs font-bold rounded-xl border border-rose-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Thoát</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
          <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 mb-2">
              <span className="text-xs font-bold uppercase">Tổng cây</span>
              <Package className="w-4 h-4 text-stone-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-stone-900">
              {metrics.total}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-sm">
            <div className="flex items-center justify-between text-emerald-700 mb-2">
              <span className="text-xs font-bold uppercase">Còn hàng</span>
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700">
              {metrics.inStock}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-sm">
            <div className="flex items-center justify-between text-amber-700 mb-2">
              <span className="text-xs font-bold uppercase">Đang cọc</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-700">
              {metrics.reserved}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-sm">
            <div className="flex items-center justify-between text-stone-500 mb-2">
              <span className="text-xs font-bold uppercase">Đã bán</span>
              <Ban className="w-4 h-4 text-stone-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-stone-500">
              {metrics.sold}
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 p-4 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-stone-950/80 mb-2">
              <span className="text-xs font-bold uppercase">Tổng giá trị</span>
              <DollarSign className="w-4 h-4 text-stone-950" />
            </div>
            <div className="text-xl sm:text-2xl font-black">
              {metrics.totalValueFormatted}
            </div>
          </div>
        </div>

        {/* Action Bar: Search, Filters & Add Tree */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm mã cây (MV-GIAO01), tên cây, dáng..."
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>

            {/* Category Filter */}
            <div className="w-full md:w-56">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none"
              >
                <option value="all">Tất cả danh mục</option>
                <option value="mai-giao">Các loại Mai Giảo</option>
                <option value="giong-moi">Mai Giống Mới & Đột Biến</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="w-full md:w-44">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="in_stock">Còn hàng</option>
                <option value="reserved">Đang cọc</option>
                <option value="sold">Đã bán</option>
              </select>
            </div>

            {/* Add New Tree Link to Page */}
            <Link
              href="/admin/them-cay"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-700 hover:to-emerald-900 text-white font-extrabold text-sm rounded-xl shadow-md transition-all active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Trang Thêm Cây Mới</span>
            </Link>
          </div>
        </div>

        {/* Product List: Responsive Mobile Cards & Desktop Table */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm overflow-hidden">
          {/* Mobile Card View (Screens < 768px) */}
          <div className="block md:hidden divide-y divide-stone-100">
            {displayedList.map((item) => (
              <div key={item.id} className="p-4 hover:bg-amber-50/40 transition-colors">
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-stone-200 shadow-sm shrink-0 bg-stone-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900 text-amber-300 font-mono">
                        {item.code}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 truncate">
                        {item.categoryName || item.category}
                      </span>
                    </div>
                    <div className="font-bold text-stone-900 text-sm leading-snug line-clamp-2">
                      {item.name}
                    </div>
                    <div className="text-xs font-black text-amber-800 mt-1">
                      {item.priceFormatted || new Intl.NumberFormat("vi-VN").format(item.price) + " đ"}
                      {item.originalPrice && (
                        <span className="ml-2 text-[10px] text-stone-400 line-through font-normal">
                          {item.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quick 1-tap Status Buttons & Actions on Mobile */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
                  <div className="inline-flex rounded-xl p-0.5 bg-stone-100 border border-stone-200 gap-1 flex-1">
                    <button
                      onClick={() => handleQuickStatusChange(item.id, "in_stock")}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold text-center transition-all ${
                        item.status === "in_stock"
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "text-stone-600 hover:text-emerald-700"
                      }`}
                    >
                      Còn hàng
                    </button>
                    <button
                      onClick={() => handleQuickStatusChange(item.id, "reserved")}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold text-center transition-all ${
                        item.status === "reserved"
                          ? "bg-amber-600 text-white shadow-sm"
                          : "text-stone-600 hover:text-amber-700"
                      }`}
                    >
                      Đang cọc
                    </button>
                    <button
                      onClick={() => handleQuickStatusChange(item.id, "sold")}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold text-center transition-all ${
                        item.status === "sold"
                          ? "bg-stone-600 text-white shadow-sm"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Đã bán
                    </button>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Link
                      href={`/admin/them-cay?id=${item.id}`}
                      className="p-2 text-stone-700 hover:text-amber-700 hover:bg-amber-100 bg-stone-100 rounded-xl transition-colors inline-flex items-center justify-center"
                      title="Chỉnh sửa cây"
                      aria-label="Chỉnh sửa"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(item)}
                      className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 bg-stone-100 rounded-xl transition-colors"
                      title="Xóa cây mai"
                      aria-label="Xóa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {displayedList.length === 0 && (
              <div className="py-12 text-center text-stone-500 text-xs sm:text-sm">
                Không tìm thấy cây mai nào phù hợp với bộ lọc hiện tại.
              </div>
            )}
          </div>

          {/* Desktop Table View (Screens >= 768px) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 text-stone-600 uppercase text-[11px] font-bold border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">Cây Mai</th>
                  <th className="py-3 px-4">Giống & Kiểu Dáng</th>
                  <th className="py-3 px-4">Giá Bán</th>
                  <th className="py-3 px-4">Tình Trạng (Bấm Đổi)</th>
                  <th className="py-3 px-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {displayedList.map((item) => (
                  <tr key={item.id} className="hover:bg-amber-50/40 transition-colors">
                    {/* Column 1: Image & Code & Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-xl object-cover border border-stone-200 shadow-sm shrink-0"
                        />
                        <div>
                          <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900 text-amber-300 font-mono mb-1">
                            {item.code}
                          </span>
                          <div className="font-bold text-stone-900 max-w-xs leading-tight line-clamp-2">
                            {item.name}
                          </div>
                          <span className="text-[11px] text-stone-500">
                            Cao: {item.height} | {item.trunkGirth}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Column 2: Category & Flower */}
                    <td className="py-3 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 mb-1">
                        {item.categoryName || item.category}
                      </span>
                      <div className="text-[11px] text-stone-600 line-clamp-1">
                        {item.flowerType}
                      </div>
                      <div className="text-[11px] text-stone-400">
                        {item.style}
                      </div>
                    </td>

                    {/* Column 3: Price */}
                    <td className="py-3 px-4 font-bold text-amber-800">
                      <div className="text-sm sm:text-base font-black">
                        {item.priceFormatted || new Intl.NumberFormat("vi-VN").format(item.price) + " đ"}
                      </div>
                      {item.originalPrice && (
                        <div className="text-[11px] text-stone-400 line-through">
                          {item.originalPrice}
                        </div>
                      )}
                    </td>

                    {/* Column 4: Quick Status Toggle */}
                    <td className="py-3 px-4">
                      <div className="inline-flex rounded-xl p-1 bg-stone-100 border border-stone-200 gap-1">
                        <button
                          onClick={() => handleQuickStatusChange(item.id, "in_stock")}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                            item.status === "in_stock"
                              ? "bg-emerald-600 text-white shadow-sm"
                              : "text-stone-600 hover:text-emerald-700"
                          }`}
                        >
                          Còn hàng
                        </button>
                        <button
                          onClick={() => handleQuickStatusChange(item.id, "reserved")}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                            item.status === "reserved"
                              ? "bg-amber-600 text-white shadow-sm"
                              : "text-stone-600 hover:text-amber-700"
                          }`}
                        >
                          Đang cọc
                        </button>
                        <button
                          onClick={() => handleQuickStatusChange(item.id, "sold")}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                            item.status === "sold"
                              ? "bg-stone-600 text-white shadow-sm"
                              : "text-stone-600 hover:text-stone-900"
                          }`}
                        >
                          Đã bán
                        </button>
                      </div>
                    </td>

                    {/* Column 5: Edit & Delete */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/them-cay?id=${item.id}`}
                          className="p-2 text-stone-600 hover:text-amber-700 hover:bg-amber-100 rounded-xl transition-colors inline-flex items-center justify-center"
                          title="Chỉnh sửa thông tin"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(item)}
                          className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                          title="Xóa cây mai này"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {displayedList.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-stone-500">
                      Không tìm thấy cây mai nào phù hợp với bộ lọc hiện tại.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
