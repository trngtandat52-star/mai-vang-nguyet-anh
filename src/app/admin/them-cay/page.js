"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCTS, GARDEN_INFO } from "@/data/maiData";
import { checkAdminSession, loginAdmin } from "@/lib/adminClient";
import {
  ArrowLeft,
  Camera,
  UploadCloud,
  ImageIcon,
  Save,
  CheckCircle,
  Eye,
  Loader2,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  AlertCircle,
  Flower2,
  Tag,
  Ruler,
  Clock,
  ChevronRight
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
  { url: "/images/mai_nguyen_thuy.jpg", label: "Mai Giảo Thơm Ngát" }
];

function AddTreeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState(PRODUCTS);
  const [isUploading, setIsUploading] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [imageTab, setImageTab] = useState("device"); // "device" | "gallery" | "url"

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Form Fields
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    category: "mai-giao",
    categories: ["mai-giao"],
    price: "",
    originalPrice: "",
    height: "45cm",
    trunkGirth: "Hoành 14cm",
    age: "5 năm tuổi",
    style: "Bonsai Dáng Lắc Nghệ Thuật",
    flowerType: "Giảo Thủ Đức 10 - 12 cánh vàng óng",
    bloomRate: "Hơn 120 nụ tròn đều, nở rộ đúng Tết",
    potType: "Chậu gốm tráng men cao cấp",
    status: "in_stock",
    depositTime: "",
    depositUntil: "",
    image: "/images/mai_ghep_nho.jpg",
    shortDesc: "",
    description: "",
    fengShui: "Chiêu tài hút lộc, mang lại thịnh vượng và an khang cho gia chủ.",
    careNotes: "Tưới ẩm nhẹ mỗi sáng bằng 1 ly nước 200ml, đặt nơi có nắng dịu."
  });

  // Check login & load products
  useEffect(() => {
    checkAdminSession()
      .then(setIsAuthenticated)
      .catch((error) => console.error("Could not check admin session:", error));

    // Load products to know next code or populate edit data
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          setProducts(data.products);
          if (editId) {
            const found = data.products.find((p) => p.id === editId);
            if (found) {
              setFormData({
                code: found.code,
                name: found.name,
                category: found.category,
                categories: [found.category],
                price: found.price,
                originalPrice: found.originalPrice ? found.originalPrice.replace(/[^\d]/g, "") : "",
                height: found.height || "45cm",
                trunkGirth: found.trunkGirth || "Hoành 14cm",
                age: found.age || "5 năm tuổi",
                style: found.style || "Bonsai Dáng Lắc Nghệ Thuật",
                flowerType: found.flowerType || "Giảo Thủ Đức 10 - 12 cánh",
                bloomRate: found.bloomRate || "Nở rộ đúng Tết",
                potType: found.potType || "Chậu gốm tráng men cao cấp",
                status: found.status || "in_stock",
                depositTime: found.depositTime || "",
                depositUntil: found.depositUntil || "",
                image: found.image || "/images/mai_ghep_nho.jpg",
                shortDesc: found.shortDesc || "",
                description: found.description || "",
                fengShui: found.fengShui || "",
                careNotes: found.careNotes || ""
              });
              return;
            }
          }
          // Default code for new tree
          if (!editId) {
            const nextNum = data.products.length + 1;
            setFormData((prev) => ({
              ...prev,
              code: `MV-GIAO${nextNum < 10 ? "0" + nextNum : nextNum}`
            }));
          }
        }
      })
      .catch(() => {});
  }, [editId]);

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

  // Image Upload Handler
  const processImageFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP)!");
      return;
    }

    setIsUploading(true);

    // Instant local preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData((prev) => ({ ...prev, image: e.target.result }));
    };
    reader.readAsDataURL(file);

    // Upload to server
    try {
      const data = new FormData();
      data.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (!res.ok || !result.success || !result.url) {
        throw new Error(result.error || "Không tải được ảnh lên.");
      }
      setFormData((prev) => ({ ...prev, image: result.url }));
      showToast("Đã tải ảnh lên thành công!");
    } catch (err) {
      console.error("Lỗi khi tải ảnh lên:", err);
      alert(err.message || "Không tải được ảnh lên.");
    } finally {
      setIsUploading(false);
    }
  };

  // Save product (New or Edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) {
      alert("Vui lòng nhập tên cây và giá bán!");
      return;
    }

    const priceNum = parseInt(formData.price) || 0;
    const formattedPrice = new Intl.NumberFormat("vi-VN").format(priceNum) + " đ";
    const formattedOriginal = "";

    const categoryName = formData.category === "giong-moi"
      ? "Mai Giống Mới & Đột Biến"
      : "Các loại Mai Giảo";

    let statusText = "Còn hàng";
    if (formData.status === "reserved") statusText = "Đang cọc";
    if (formData.status === "sold") statusText = "Đã bán";

    let updatedList;
    if (editId) {
      updatedList = products.map((item) => {
        if (item.id === editId) {
          return {
            ...item,
            code: formData.code.trim(),
            name: formData.name.trim(),
            category: formData.category,
            categories: [formData.category],
            categoryName,
            price: priceNum,
            priceFormatted: formattedPrice,
            originalPrice: formattedOriginal,
            height: formData.height,
            trunkGirth: formData.trunkGirth,
            age: formData.age,
            style: formData.style,
            flowerType: formData.flowerType,
            bloomRate: formData.bloomRate,
            potType: formData.potType,
            status: formData.status,
            statusText,
            depositTime: formData.status === "reserved" ? formData.depositTime : "",
            depositUntil: formData.status === "reserved" ? formData.depositUntil : "",
            image: formData.image,
            shortDesc: formData.shortDesc || formData.name,
            description: formData.description || formData.shortDesc || formData.name,
            fengShui: formData.fengShui,
            careNotes: formData.careNotes
          };
        }
        return item;
      });
    } else {
      const newProduct = {
        id: `mv-custom-${Date.now()}`,
        code: formData.code.trim() || `MV-TREE-${products.length + 1}`,
        name: formData.name.trim(),
        category: formData.category,
        categories: [formData.category],
        categoryName,
        price: priceNum,
        priceFormatted: formattedPrice,
        originalPrice: formattedOriginal,
        height: formData.height,
        trunkGirth: formData.trunkGirth,
        age: formData.age,
        style: formData.style,
        flowerType: formData.flowerType,
        bloomRate: formData.bloomRate,
        potType: formData.potType,
        status: formData.status,
        statusText,
        depositTime: formData.status === "reserved" ? formData.depositTime : "",
        depositUntil: formData.status === "reserved" ? formData.depositUntil : "",
        featured: false,
        image: formData.image,
        gallery: formData.image ? [formData.image] : [],
        shortDesc: formData.shortDesc || formData.name,
        description: formData.description || formData.shortDesc || formData.name,
        fengShui: formData.fengShui,
        careNotes: formData.careNotes
      };
      updatedList = [newProduct, ...products];
    }

    // Save to API
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: updatedList })
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Không lưu được sản phẩm.");
      }
      try {
        localStorage.setItem("mai_products_data", JSON.stringify(updatedList));
      } catch {}
      alert(editId ? "Đã lưu cập nhật cây mai thành công!" : "Đã đăng cây mai mới lên website thành công!");
      router.push("/admin");
    } catch (err) {
      console.error("Lỗi khi lưu sản phẩm:", err);
      alert(err.message || "Đã xảy ra lỗi khi lưu sản phẩm!");
    }
  };

  // If not logged in, show login box
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-stone-950 border border-amber-500/30 rounded-3xl p-5 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-4 shadow-lg text-2xl border-2 border-amber-300">
              🌸
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              TRANG THÊM SẢN PHẨM MAI
            </h1>
            <p className="text-xs text-amber-300/80 font-medium mt-1">
              Vui lòng nhập mật mã quản trị vườn
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-amber-200 uppercase tracking-wider mb-2">
                Mật mã quản trị:
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Nhập mật khẩu quản trị"
                className="w-full px-4 py-3 bg-stone-900 border border-amber-500/40 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-400 font-mono tracking-widest text-center text-lg"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-400 font-semibold bg-rose-950/50 p-2.5 rounded-lg border border-rose-800">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-stone-950 font-black rounded-xl shadow-lg hover:from-amber-500 hover:to-amber-700 transition-all text-sm uppercase tracking-wider"
            >
              Đăng Nhập Thêm Cây
            </button>

            <div className="pt-2 text-center">
              <Link href="/admin" className="text-xs text-amber-300/70 hover:text-amber-200 underline">
                ← Về trang Quản Trị Vườn
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-stone-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-emerald-500/40 animate-in slide-in-from-top-2 text-xs font-bold">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-stone-950 text-white sticky top-0 z-30 border-b border-amber-500/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded-xl border border-stone-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-amber-400" />
              <span>Quay Lại Quản Trị</span>
            </Link>
            <div className="hidden sm:block">
              <span className="block text-base font-extrabold text-white tracking-tight">
                {editId ? "CHỈNH SỬA CÂY MAI VÀNG" : "TRANG THÊM CÂY MAI VÀNG MỚI"}
              </span>
              <span className="block text-[11px] text-amber-400 font-medium">
                {GARDEN_INFO.brandName} – Chợ Lách, Bến Tre
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded-xl border border-stone-700 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Xem Website</span>
            </Link>

            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span className="sm:hidden">Lưu</span>
              <span className="hidden sm:inline">{editId ? "Lưu Cập Nhật" : "Lưu & Đăng Cây"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Breadcrumb / Notice */}
        <div className="mb-6 p-4 bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent rounded-2xl border border-amber-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black text-stone-900">
                {editId ? `Chỉnh Sửa Thông Tin Cây [${formData.code}]` : "Thêm Tác Phẩm Mai Vàng Mới Vào Vườn"}
              </h1>
              <p className="text-xs text-stone-600 mt-0.5">
                Điền thông tin và tải ảnh bên dưới. Sau khi lưu, cây sẽ tự động hiển thị ngay trên website khách hàng.
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Đồng bộ tự động lên máy chủ</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Photo Upload & Preview & Feng Shui */}
            <div className="lg:col-span-5 space-y-6">
              {/* Photo Box Card */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/90 shadow-sm space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                    <Camera className="w-4 h-4 text-amber-600" />
                    <span>Hình Ảnh Cây Mai</span>
                  </div>
                  <span className="text-[11px] text-stone-400">Chụp hoặc chọn ảnh thực tế</span>
                </div>

                {/* Big Photo Preview */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-inner group">
                  <img
                    src={formData.image}
                    alt="Xem trước ảnh cây mai"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badges on preview */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-stone-900/90 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full font-mono border border-amber-400/30">
                      {formData.code || "MV-NEW"}
                    </span>
                    <span className="bg-amber-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      {formData.category === "giong-moi" ? "Mai Giống Mới" : "Mai Giảo"}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-stone-950/80 backdrop-blur-md text-amber-300 text-xs font-black px-3 py-1.5 rounded-xl border border-amber-400/30">
                    {formData.price
                      ? new Intl.NumberFormat("vi-VN").format(parseInt(formData.price)) + " đ"
                      : "Chưa đặt giá"}
                  </div>
                </div>

                {/* Photo Tabs: Device Upload / Sample Gallery / URL */}
                <div className="grid grid-cols-2 sm:flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl text-[11px] sm:text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setImageTab("device")}
                    className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      imageTab === "device"
                        ? "bg-white text-stone-900 shadow-sm"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-amber-600" />
                    <span>Tải Từ Máy / Chụp Ảnh</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setImageTab("gallery")}
                    className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      imageTab === "gallery"
                        ? "bg-white text-stone-900 shadow-sm"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Kho Ảnh Mẫu</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setImageTab("url")}
                    className={`py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
                      imageTab === "url"
                        ? "bg-white text-stone-900 shadow-sm"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    <span>Link</span>
                  </button>
                </div>

                {/* TAB 1: Device Upload & Camera */}
                {imageTab === "device" && (
                  <div className="space-y-3">
                    {/* Hidden Native File Inputs */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) processImageFile(file);
                        e.target.value = "";
                      }}
                    />

                    <input
                      ref={cameraInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) processImageFile(file);
                        e.target.value = "";
                      }}
                    />

                    {/* Action Buttons: Camera & Pick From Device */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        disabled={isUploading}
                        className="flex items-center justify-center gap-2.5 py-4 px-4 bg-gradient-to-br from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-2xl font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all"
                      >
                        <Camera className="w-5 h-5 text-amber-300 shrink-0 animate-pulse" />
                        <div className="text-left">
                          <span className="block font-bold">Chụp Ảnh Trực Tiếp</span>
                          <span className="block text-[11px] text-emerald-100 font-normal">Mở máy ảnh chụp tại vườn</span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="flex items-center justify-center gap-2.5 py-4 px-4 bg-white hover:bg-amber-50 text-stone-800 hover:text-amber-900 border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-2xl font-bold text-xs sm:text-sm shadow-sm active:scale-95 transition-all"
                      >
                        <UploadCloud className="w-5 h-5 text-amber-600 shrink-0" />
                        <div className="text-left">
                          <span className="block font-bold">Chọn Ảnh Thiết Bị</span>
                          <span className="block text-[11px] text-stone-500 font-normal">Từ máy tính hoặc album</span>
                        </div>
                      </button>
                    </div>

                    {isUploading && (
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs font-bold text-amber-900 flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />
                        <span>Đang tải và tối ưu hóa ảnh...</span>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: Sample Gallery */}
                {imageTab === "gallery" && (
                  <div>
                    <span className="block text-xs text-stone-500 mb-2">
                      Nhấp vào ảnh để chọn nhanh:
                    </span>
                    <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1">
                      {SAMPLE_IMAGES.map((sample, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, image: sample.url }))}
                          className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                            formData.image === sample.url
                              ? "border-amber-500 ring-2 ring-amber-400"
                              : "border-stone-200 hover:border-stone-400"
                          }`}
                        >
                          <img
                            src={sample.url}
                            alt={sample.label}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: URL input */}
                {imageTab === "url" && (
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Đường dẫn URL ảnh:
                    </label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                      placeholder="https://... hoặc /images/..."
                      className="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                    />
                  </div>
                )}
              </div>

              {/* Feng Shui & Care Card */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200/90 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-stone-900 pb-2 border-b border-stone-100">
                  Ý Nghĩa Phong Thủy & Chăm Sóc
                </h3>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Ý Nghĩa Phong Thủy Tài Lộc:
                  </label>
                  <textarea
                    rows={2}
                    value={formData.fengShui}
                    onChange={(e) => setFormData({ ...formData, fengShui: e.target.value })}
                    placeholder="VD: Chiêu tài đón lộc, đem lại vượng khí và may mắn cho gia chủ trong năm mới."
                    className="w-full px-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Lưu Ý Chăm Sóc Cây:
                  </label>
                  <textarea
                    rows={2}
                    value={formData.careNotes}
                    onChange={(e) => setFormData({ ...formData, careNotes: e.target.value })}
                    placeholder="VD: Tưới ẩm nhẹ mỗi sáng bằng 1 ly nước 200ml, đặt nơi có nắng dịu."
                    className="w-full px-3.5 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Full Product Fields */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-sm space-y-5">
                <h2 className="text-base font-extrabold text-stone-900 pb-3 border-b border-stone-100 flex items-center justify-between">
                  <span>Thông Tin Chi Tiết Cây Mai</span>
                  <span className="text-xs text-rose-500 font-normal">Các mục có dấu * là bắt buộc</span>
                </h2>

                {/* Row 1: Code & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      Mã Cây Mai <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="VD: MV-GIAO21"
                      className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1.5">
                      Dòng Mai Chính <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => {
                        const cat = e.target.value;
                        setFormData({ ...formData, category: cat, categories: [cat] });
                      }}
                      className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none font-bold text-stone-800"
                    >
                      <option value="mai-giao">Các loại Mai Giảo (Thủ Đức, Siêu Bông, Tân Châu...)</option>
                      <option value="giong-moi">Mai Giống Mới & Đột Biến (Thọ Hương, Cẩm Thạch, Cúc Hoàng Hậu...)</option>
                    </select>
                  </div>
                </div>

                {/* Tree Name */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Tên Cây Mai <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="VD: Mai Ghép Giảo Thủ Đức Chuẩn Nụ Để Bàn"
                    className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 font-extrabold text-stone-900"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Giá Bán (VNĐ) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="VD: 1250000"
                    className="w-full px-4 py-2.5 text-base bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 font-black text-amber-800"
                  />
                  {formData.price && (
                    <span className="text-xs text-amber-700 font-bold mt-1 block">
                      = {new Intl.NumberFormat("vi-VN").format(parseInt(formData.price))} đ
                    </span>
                  )}
                </div>

                {/* Status Toggle */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Tình Trạng Cây Hiện Tại
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "in_stock", label: "Còn hàng tại vườn" },
                      { id: "reserved", label: "Đang có cọc" },
                      { id: "sold", label: "Đã bán" }
                    ].map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => {
                          const now = new Date();
                          const pad = (n) => String(n).padStart(2, "0");
                          const nowStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
                          setFormData({
                            ...formData,
                            status: s.id,
                            depositTime: s.id === "reserved" ? (formData.depositTime || nowStr) : "",
                            depositUntil: s.id === "reserved" ? formData.depositUntil : "",
                          });
                        }}
                        className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all text-center ${
                          formData.status === s.id
                            ? "bg-amber-500 text-stone-950 border-amber-600 shadow-sm ring-2 ring-amber-400/50"
                            : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {formData.status === "reserved" && (
                    <div className="mt-3 p-4 rounded-xl bg-amber-50 border border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Thời gian cọc
                        </label>
                        <input
                          type="datetime-local"
                          value={formData.depositTime}
                          onChange={(e) => setFormData({ ...formData, depositTime: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Hạn giữ cọc đến (tùy chọn)
                        </label>
                        <input
                          type="datetime-local"
                          value={formData.depositUntil}
                          onChange={(e) => setFormData({ ...formData, depositUntil: e.target.value })}
                          className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Specs: Height, Trunk, Age */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Chiều Cao
                    </label>
                    <input
                      type="text"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                      placeholder="VD: 45cm"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Hoành Gốc & Đế
                    </label>
                    <input
                      type="text"
                      value={formData.trunkGirth}
                      onChange={(e) => setFormData({ ...formData, trunkGirth: e.target.value })}
                      placeholder="VD: Hoành 14cm"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Tuổi Cây
                    </label>
                    <input
                      type="text"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="VD: 5 năm tuổi"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Style, Flower Type, Bloom Rate, Pot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Kiểu Dáng Nghệ Thuật
                    </label>
                    <input
                      type="text"
                      value={formData.style}
                      onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                      placeholder="VD: Bonsai Mini Dáng Lắc"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Giống Hoa & Số Cánh
                    </label>
                    <input
                      type="text"
                      value={formData.flowerType}
                      onChange={(e) => setFormData({ ...formData, flowerType: e.target.value })}
                      placeholder="VD: Giảo Thủ Đức 10 - 12 cánh"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Tỉ Lệ Nở Hoa & Nụ
                    </label>
                    <input
                      type="text"
                      value={formData.bloomRate}
                      onChange={(e) => setFormData({ ...formData, bloomRate: e.target.value })}
                      placeholder="VD: Hơn 100 nụ tròn đều, nở rực rỡ Tết"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Loại Chậu Trồng
                    </label>
                    <input
                      type="text"
                      value={formData.potType}
                      onChange={(e) => setFormData({ ...formData, potType: e.target.value })}
                      placeholder="VD: Chậu gốm tráng men cao cấp"
                      className="w-full px-3.5 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Mô Tả Ngắn (Hiển thị ngoài danh mục):
                  </label>
                  <textarea
                    rows={2}
                    value={formData.shortDesc}
                    onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                    placeholder="Mô tả tóm tắt nét đẹp của cây mai..."
                    className="w-full px-4 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>

                {/* Long Description */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Mô Tả Nguồn Gốc & Vẻ Đẹp Chi Tiết:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Chi tiết về gốc mai, mắt ghép, cách chăm sóc..."
                    className="w-full px-4 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                  />
                </div>

                {/* Submit Action Buttons */}
                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <Link
                    href="/admin"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-stone-700 hover:bg-stone-100 font-bold text-xs text-center border border-stone-300 transition-colors"
                  >
                    Hủy & Quay Lại
                  </Link>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-700 hover:to-emerald-900 text-white font-extrabold text-sm rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editId ? "Lưu Cập Nhật Cây Mai" : "Lưu & Đăng Cây Lên Website"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddTreePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center font-bold">Đang tải trang...</div>}>
      <AddTreeForm />
    </Suspense>
  );
}
