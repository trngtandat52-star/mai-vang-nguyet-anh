"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { GARDEN_INFO } from "@/data/maiData";
import { checkAdminSession, loginAdmin, logoutAdmin } from "@/lib/adminClient";
import {
  Lock,
  Plus,
  Edit2,
  Trash2,
  Search,
  ArrowLeft,
  LogOut,
  Eye,
  AlertCircle,
  UploadCloud,
  Link2,
  Image as ImageIcon,
} from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toastMessage, setToastMessage] = useState("");
  const [editingDepositId, setEditingDepositId] = useState(null);
  const [depositTimeInput, setDepositTimeInput] = useState("");
  const [depositUntilInput, setDepositUntilInput] = useState("");

  const getNowDateTimeLocal = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const formatDepositDisplay = (value) => {
    if (!value) return "";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isDepositExpired = (value) => {
    if (!value) return false;
    const d = new Date(value);
    return !Number.isNaN(d.getTime()) && d.getTime() < Date.now();
  };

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
            categoryName:
              p.category === "giong-moi"
                ? "Mai Giống Mới & Đột Biến"
                : "Các loại Mai Giảo",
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
    setTimeout(() => setToastMessage(""), 3200);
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

  const persistProducts = async (newList) => {
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: newList }),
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

  const handleQuickStatusChange = async (productId, newStatus) => {
    const nowStr = getNowDateTimeLocal();
    const targetItem = products.find((item) => item.id === productId);
    const updated = products.map((item) => {
      if (item.id === productId) {
        let statusText = "Còn hàng";
        if (newStatus === "reserved") statusText = "Đang cọc";
        if (newStatus === "sold") statusText = "Đã bán";
        return {
          ...item,
          status: newStatus,
          statusText,
          depositTime: newStatus === "reserved" ? item.depositTime || nowStr : "",
          depositUntil: newStatus === "reserved" ? item.depositUntil || "" : "",
        };
      }
      return item;
    });

    if (await persistProducts(updated)) {
      if (newStatus === "reserved") {
        setEditingDepositId(productId);
        setDepositTimeInput(targetItem?.depositTime || nowStr);
        setDepositUntilInput(targetItem?.depositUntil || "");
        showToast("Đã chuyển sang Đang cọc.");
      } else {
        if (editingDepositId === productId) setEditingDepositId(null);
        showToast("Đã cập nhật trạng thái.");
      }
    }
  };

  const openDepositEditor = (item) => {
    setEditingDepositId(item.id);
    setDepositTimeInput(item.depositTime || getNowDateTimeLocal());
    setDepositUntilInput(item.depositUntil || "");
  };

  const handleSaveDepositTime = async (productId) => {
    const updated = products.map((item) => {
      if (item.id === productId) {
        return {
          ...item,
          status: "reserved",
          statusText: "Đang cọc",
          depositTime: depositTimeInput || getNowDateTimeLocal(),
          depositUntil: depositUntilInput || "",
        };
      }
      return item;
    });
    if (await persistProducts(updated)) {
      setEditingDepositId(null);
      showToast("Đã lưu thời gian cọc.");
    }
  };

  const handleDeleteProduct = async (product) => {
    if (confirm(`Xóa cây [${product.code}] ${product.name}?`)) {
      const updated = products.filter((item) => item.id !== product.id);
      if (await persistProducts(updated)) {
        showToast(`Đã xóa [${product.code}].`);
      }
    }
  };

  const handleCopyProductLink = (product) => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/cay/${encodeURIComponent(product.code || product.id)}`;
    navigator.clipboard.writeText(url).then(() => {
      showToast(`Đã copy link cây ${product.code}!`);
    });
  };

  const metrics = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.status === "in_stock").length;
    const reserved = products.filter((p) => p.status === "reserved").length;
    const sold = products.filter((p) => p.status === "sold").length;
    const totalValue = products.reduce((sum, p) => sum + (Number(p.price) || 0), 0);
    return {
      total,
      inStock,
      reserved,
      sold,
      totalValueFormatted: new Intl.NumberFormat("vi-VN").format(totalValue) + " đ",
    };
  }, [products]);

  const displayedList = useMemo(() => {
    return products.filter((item) => {
      if (categoryFilter !== "all") {
        const matchPrimary = item.category === categoryFilter;
        const matchSecondary =
          Array.isArray(item.categories) && item.categories.includes(categoryFilter);
        if (!matchPrimary && !matchSecondary) return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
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

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border border-stone-200 rounded-xl p-6 sm:p-7">
          <div className="mb-6">
            <h1 className="text-lg font-bold text-stone-900">
              Đăng nhập quản trị
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              {GARDEN_INFO.brandName}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Mật khẩu quản trị
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Nhập mật khẩu..."
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 focus:border-stone-500 rounded-lg text-stone-900 text-sm outline-none"
                  autoFocus
                />
              </div>
              {loginError && (
                <p className="text-xs text-rose-600 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{loginError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg text-sm transition-colors"
            >
              Đăng nhập
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-stone-100">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay về trang chủ</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 pb-14">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-50 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-md text-sm">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-bold text-stone-900">
              Quản trị vườn mai
            </h1>
            <p className="text-xs text-stone-500">
              {GARDEN_INFO.brandName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/them-cay"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm cây</span>
            </Link>

            <Link
              href="/admin/banner"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-50 text-stone-700 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 transition-colors"
            >
              <ImageIcon className="w-4 h-4" />
              <span>Đổi ảnh bìa</span>
            </Link>

            <Link
              href="/admin/up-hinh"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-50 text-stone-700 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 transition-colors"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Thư viện ảnh</span>
            </Link>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-50 text-stone-700 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">Xem web</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-stone-600 hover:text-rose-600 hover:bg-rose-50 text-xs sm:text-sm font-medium rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Thoát</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-5">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="bg-white p-4 rounded-xl border border-stone-200">
            <p className="text-xs text-stone-500">Tổng cây</p>
            <p className="text-2xl font-bold text-stone-900 mt-1">{metrics.total}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200">
            <p className="text-xs text-stone-500">Còn hàng</p>
            <p className="text-2xl font-bold text-emerald-700 mt-1">{metrics.inStock}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200">
            <p className="text-xs text-stone-500">Đang cọc</p>
            <p className="text-2xl font-bold text-amber-700 mt-1">{metrics.reserved}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-stone-200">
            <p className="text-xs text-stone-500">Đã bán</p>
            <p className="text-2xl font-bold text-stone-500 mt-1">{metrics.sold}</p>
          </div>
          <div className="col-span-2 lg:col-span-1 bg-white p-4 rounded-xl border border-stone-200">
            <p className="text-xs text-stone-500">Tổng giá trị</p>
            <p className="text-lg sm:text-xl font-bold text-stone-900 mt-1 truncate">
              {metrics.totalValueFormatted}
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl p-3 sm:p-4 border border-stone-200">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm mã cây, tên cây, dáng..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-stone-400"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full py-2 px-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:border-stone-400"
              >
                <option value="all">Tất cả danh mục</option>
                <option value="mai-giao">Các loại Mai Giảo</option>
                <option value="giong-moi">Mai Giống Mới & Đột Biến</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2 px-3 bg-white border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:border-stone-400"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="in_stock">Còn hàng</option>
                <option value="reserved">Đang cọc</option>
                <option value="sold">Đã bán</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
          {/* Mobile View */}
          <div className="block md:hidden divide-y divide-stone-200">
            {displayedList.map((item) => (
              <div key={item.id} className="p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-stone-500">
                      {item.code} · {item.categoryName}
                    </p>
                    <p className="text-sm font-semibold text-stone-900 line-clamp-2 mt-0.5">
                      {item.name}
                    </p>
                    <p className="text-sm font-bold text-amber-700 mt-1">
                      {item.priceFormatted ||
                        new Intl.NumberFormat("vi-VN").format(item.price) + " đ"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex rounded-lg p-0.5 bg-stone-100 border border-stone-200 gap-0.5 flex-1">
                    {[
                      { id: "in_stock", label: "Còn hàng", active: "bg-emerald-600 text-white" },
                      { id: "reserved", label: "Đang cọc", active: "bg-amber-600 text-white" },
                      { id: "sold", label: "Đã bán", active: "bg-stone-700 text-white" },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => handleQuickStatusChange(item.id, st.id)}
                        className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          item.status === st.id
                            ? st.active
                            : "text-stone-600 hover:text-stone-900"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleCopyProductLink(item)}
                      className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg border border-stone-200"
                      title="Copy link cây"
                    >
                      <Link2 className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/admin/them-cay?id=${item.id}`}
                      className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg border border-stone-200"
                      title="Sửa"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(item)}
                      className="p-2 text-stone-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg border border-stone-200"
                      title="Xóa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {item.status === "reserved" && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs space-y-2">
                    {editingDepositId === item.id ? (
                      <div className="space-y-2">
                        <div>
                          <label className="block text-[11px] text-stone-600 mb-0.5">
                            Thời gian cọc
                          </label>
                          <input
                            type="datetime-local"
                            value={depositTimeInput}
                            onChange={(e) => setDepositTimeInput(e.target.value)}
                            className="w-full px-2 py-1.5 text-xs bg-white border border-stone-300 rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-stone-600 mb-0.5">
                            Hạn giữ cọc đến
                          </label>
                          <input
                            type="datetime-local"
                            value={depositUntilInput}
                            onChange={(e) => setDepositUntilInput(e.target.value)}
                            className="w-full px-2 py-1.5 text-xs bg-white border border-stone-300 rounded-md"
                          />
                        </div>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => handleSaveDepositTime(item.id)}
                            className="px-3 py-1 bg-stone-900 text-white rounded-md font-medium"
                          >
                            Lưu
                          </button>
                          <button
                            onClick={() => setEditingDepositId(null)}
                            className="px-3 py-1 bg-white border border-stone-300 text-stone-700 rounded-md"
                          >
                            Đóng
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <p>
                            <span className="text-stone-500">Cọc lúc:</span>{" "}
                            <span className="font-medium text-stone-900">
                              {formatDepositDisplay(item.depositTime) || "Chưa ghi"}
                            </span>
                          </p>
                          {item.depositUntil && (
                            <p
                              className={
                                isDepositExpired(item.depositUntil)
                                  ? "text-rose-600 font-medium"
                                  : ""
                              }
                            >
                              <span className="text-stone-500">Hạn cọc:</span>{" "}
                              <span className="font-medium">
                                {formatDepositDisplay(item.depositUntil)}
                              </span>
                              {isDepositExpired(item.depositUntil) && " (Quá hạn)"}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => openDepositEditor(item)}
                          className="text-amber-800 font-medium underline shrink-0"
                        >
                          Sửa giờ
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {displayedList.length === 0 && (
              <div className="py-10 text-center text-stone-500 text-sm">
                Chưa có cây mai nào phù hợp.
              </div>
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-stone-500 text-xs font-medium border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4">Sản phẩm</th>
                  <th className="py-3 px-4">Danh mục</th>
                  <th className="py-3 px-4">Giá bán</th>
                  <th className="py-3 px-4">Trạng thái & thời gian cọc</th>
                  <th className="py-3 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {displayedList.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/70">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-stone-400 font-mono">
                            {item.code}
                          </p>
                          <p className="font-medium text-stone-900 max-w-xs line-clamp-1">
                            {item.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {item.height}
                            {item.age ? ` · ${item.age}` : ""}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <p className="text-xs font-medium text-stone-800">
                        {item.categoryName}
                      </p>
                      <p className="text-xs text-stone-500 line-clamp-1">
                        {item.style}
                      </p>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="font-semibold text-stone-900">
                        {item.priceFormatted ||
                          new Intl.NumberFormat("vi-VN").format(item.price) + " đ"}
                      </p>
                    </td>

                    <td className="py-3 px-4">
                      <div className="inline-flex rounded-lg p-0.5 bg-stone-100 border border-stone-200 gap-0.5">
                        {[
                          { id: "in_stock", label: "Còn hàng", active: "bg-emerald-600 text-white" },
                          { id: "reserved", label: "Đang cọc", active: "bg-amber-600 text-white" },
                          { id: "sold", label: "Đã bán", active: "bg-stone-700 text-white" },
                        ].map((st) => (
                          <button
                            key={st.id}
                            onClick={() => handleQuickStatusChange(item.id, st.id)}
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                              item.status === st.id
                                ? st.active
                                : "text-stone-600 hover:text-stone-900"
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>

                      {item.status === "reserved" && (
                        <div className="mt-2 bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs max-w-[260px]">
                          {editingDepositId === item.id ? (
                            <div className="space-y-1.5">
                              <div>
                                <label className="block text-[11px] text-stone-600 mb-0.5">
                                  Thời gian cọc
                                </label>
                                <input
                                  type="datetime-local"
                                  value={depositTimeInput}
                                  onChange={(e) => setDepositTimeInput(e.target.value)}
                                  className="w-full px-2 py-1 text-xs bg-white border border-stone-300 rounded-md"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] text-stone-600 mb-0.5">
                                  Hạn giữ cọc đến
                                </label>
                                <input
                                  type="datetime-local"
                                  value={depositUntilInput}
                                  onChange={(e) => setDepositUntilInput(e.target.value)}
                                  className="w-full px-2 py-1 text-xs bg-white border border-stone-300 rounded-md"
                                />
                              </div>
                              <div className="flex gap-1.5 pt-0.5">
                                <button
                                  onClick={() => handleSaveDepositTime(item.id)}
                                  className="px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded-md font-medium"
                                >
                                  Lưu
                                </button>
                                <button
                                  onClick={() => setEditingDepositId(null)}
                                  className="px-2.5 py-1 bg-white border border-stone-300 text-stone-700 rounded-md"
                                >
                                  Đóng
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-0.5">
                                <p>
                                  <span className="text-stone-500">Cọc:</span>{" "}
                                  <span className="font-medium text-stone-900">
                                    {formatDepositDisplay(item.depositTime) || "Chưa ghi"}
                                  </span>
                                </p>
                                {item.depositUntil && (
                                  <p
                                    className={
                                      isDepositExpired(item.depositUntil)
                                        ? "text-rose-600 font-medium"
                                        : ""
                                    }
                                  >
                                    <span className="text-stone-500">Hạn:</span>{" "}
                                    <span className="font-medium">
                                      {formatDepositDisplay(item.depositUntil)}
                                    </span>
                                    {isDepositExpired(item.depositUntil) && " (Quá hạn)"}
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => openDepositEditor(item)}
                                className="text-amber-800 hover:underline font-medium shrink-0"
                              >
                                Sửa
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => handleCopyProductLink(item)}
                          className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Copy link cây gửi khách"
                        >
                          <Link2 className="w-4 h-4" />
                        </button>
                        <Link
                          href={`/admin/them-cay?id=${item.id}`}
                          className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(item)}
                          className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {displayedList.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-10 text-center text-stone-500 text-sm">
                      Chưa có cây mai nào phù hợp.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
