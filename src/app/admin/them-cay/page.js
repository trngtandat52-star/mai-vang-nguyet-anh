"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { GARDEN_INFO } from "@/data/maiData";
import { checkAdminSession, loginAdmin } from "@/lib/adminClient";
import { prepareImageForUpload } from "@/lib/imageUpload";
import {
  ArrowLeft,
  Camera,
  UploadCloud,
  ImageIcon,
  Save,
  Loader2,
  Lock,
  AlertCircle,
  X,
} from "lucide-react";

function getNowDateTimeLocal() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function AddTreeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [imageMode, setImageMode] = useState("upload"); // "upload" | "url"

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [formData, setFormData] = useState({
    code: "",
    name: "",
    category: "mai-giao",
    price: "",
    height: "",
    trunkGirth: "",
    age: "",
    style: "",
    flowerType: "",
    potType: "",
    status: "in_stock",
    depositTime: "",
    depositUntil: "",
    image: "",
    gallery: [],
    description: "",
  });

  useEffect(() => {
    checkAdminSession()
      .then(setIsAuthenticated)
      .catch(() => {});

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          setProducts(data.products);
          if (editId) {
            const found = data.products.find((p) => p.id === editId);
            if (found) {
              setFormData({
                code: found.code || "",
                name: found.name || "",
                category: found.category === "giong-moi" ? "giong-moi" : "mai-giao",
                price: found.price ?? "",
                height: found.height || "",
                trunkGirth: found.trunkGirth || "",
                age: found.age || "",
                style: found.style || "",
                flowerType: found.flowerType || "",
                potType: found.potType || "",
                status: found.status || "in_stock",
                depositTime: found.depositTime || "",
                depositUntil: found.depositUntil || "",
                image: found.image || "",
                gallery: Array.isArray(found.gallery)
                  ? [...new Set([found.image, ...found.gallery].filter(Boolean))]
                  : found.image
                    ? [found.image]
                    : [],
                description: found.description || found.shortDesc || "",
              });
              return;
            }
          }
          if (!editId) {
            const nextNum = data.products.length + 1;
            setFormData((prev) => ({
              ...prev,
              code: `MV-${nextNum < 10 ? "0" + nextNum : nextNum}`,
            }));
          }
        }
      })
      .catch(() => {});
  }, [editId]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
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

  const processImageFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter(Boolean);
    if (files.length === 0) return;

    setIsUploading(true);
    const uploadedUrls = [];
    const errors = [];

    try {
      for (const rawFile of files) {
        try {
          const prepared = await prepareImageForUpload(rawFile);
          const data = new FormData();
          data.append("file", prepared);
          const res = await fetch("/api/upload", {
            method: "POST",
            body: data,
          });
          const result = await res.json();
          if (!res.ok || !result.success || !result.url) {
            throw new Error(result.error || "Không tải được ảnh lên.");
          }
          uploadedUrls.push(result.url);
        } catch (err) {
          errors.push(`${rawFile.name}: ${err.message || "Lỗi tải ảnh"}`);
        }
      }

      if (uploadedUrls.length > 0) {
        setFormData((prev) => {
          const nextGallery = [...new Set([...(prev.gallery || []), ...uploadedUrls])];
          return {
            ...prev,
            image: prev.image || uploadedUrls[0],
            gallery: nextGallery,
          };
        });
        showToast(
          uploadedUrls.length > 1
            ? `Đã tải ${uploadedUrls.length} ảnh lên thành công.`
            : "Đã tải ảnh lên thành công."
        );
      }

      if (errors.length > 0) {
        alert(errors.join("\n"));
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveGalleryImage = (urlToRemove) => {
    setFormData((prev) => {
      const nextGallery = (prev.gallery || []).filter((u) => u !== urlToRemove);
      const nextImage =
        prev.image === urlToRemove ? nextGallery[0] || "" : prev.image;
      return {
        ...prev,
        image: nextImage,
        gallery: nextGallery,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) {
      alert("Vui lòng nhập tên cây và giá bán.");
      return;
    }
    if (!formData.image.trim()) {
      alert("Vui lòng tải ảnh cây mai lên.");
      return;
    }

    setIsSaving(true);
    const priceNum = parseInt(formData.price, 10) || 0;
    const formattedPrice = new Intl.NumberFormat("vi-VN").format(priceNum) + " đ";
    const categoryName =
      formData.category === "giong-moi"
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
            code: formData.code.trim() || item.code,
            name: formData.name.trim(),
            category: formData.category,
            categories: [formData.category],
            categoryName,
            price: priceNum,
            priceFormatted: formattedPrice,
            originalPrice: "",
            height: formData.height.trim(),
            trunkGirth: formData.trunkGirth.trim(),
            age: formData.age.trim(),
            style: formData.style.trim(),
            flowerType: formData.flowerType.trim(),
            potType: formData.potType.trim(),
            status: formData.status,
            statusText,
            depositTime: formData.status === "reserved" ? formData.depositTime : "",
            depositUntil: formData.status === "reserved" ? formData.depositUntil : "",
            image: formData.image,
            gallery:
              formData.gallery && formData.gallery.length > 0
                ? [...new Set([formData.image, ...formData.gallery].filter(Boolean))]
                : formData.image
                  ? [formData.image]
                  : [],
            shortDesc: formData.description.trim() || formData.name.trim(),
            description: formData.description.trim() || formData.name.trim(),
          };
        }
        return item;
      });
    } else {
      const newProduct = {
        id: `mv-${Date.now()}`,
        code: formData.code.trim() || `MV-${products.length + 1}`,
        name: formData.name.trim(),
        category: formData.category,
        categories: [formData.category],
        categoryName,
        price: priceNum,
        priceFormatted: formattedPrice,
        originalPrice: "",
        height: formData.height.trim(),
        trunkGirth: formData.trunkGirth.trim(),
        age: formData.age.trim(),
        style: formData.style.trim(),
        flowerType: formData.flowerType.trim(),
        bloomRate: "",
        potType: formData.potType.trim(),
        status: formData.status,
        statusText,
        depositTime: formData.status === "reserved" ? formData.depositTime : "",
        depositUntil: formData.status === "reserved" ? formData.depositUntil : "",
        featured: false,
        image: formData.image,
        gallery:
          formData.gallery && formData.gallery.length > 0
            ? [...new Set([formData.image, ...formData.gallery].filter(Boolean))]
            : formData.image
              ? [formData.image]
              : [],
        shortDesc: formData.description.trim() || formData.name.trim(),
        description: formData.description.trim() || formData.name.trim(),
        fengShui: "",
        careNotes: "",
      };
      updatedList = [newProduct, ...products];
    }

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products: updatedList }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Không lưu được sản phẩm.");
      }
      try {
        localStorage.setItem("mai_products_data", JSON.stringify(updatedList));
      } catch {}
      router.push("/admin");
    } catch (err) {
      alert(err.message || "Không lưu được sản phẩm.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border border-stone-200 rounded-xl p-6">
          <h1 className="text-lg font-bold text-stone-900">Đăng nhập quản trị</h1>
          <p className="text-xs text-stone-500 mt-1 mb-5">{GARDEN_INFO.brandName}</p>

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
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 focus:border-stone-500 rounded-lg text-sm outline-none"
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
              className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg text-sm"
            >
              Đăng nhập
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-stone-100">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại quản trị</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 pb-16">
      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-50 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-md text-sm">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quản trị</span>
            </Link>
            <span className="text-stone-300">/</span>
            <h1 className="text-sm sm:text-base font-bold text-stone-900">
              {editId ? `Sửa cây ${formData.code}` : "Thêm cây mới"}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSaving || isUploading}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? "Đang lưu..." : "Lưu cây"}</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Image */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-stone-200 p-4 sm:p-5 space-y-4">
            <h2 className="text-sm font-semibold text-stone-900">Ảnh sản phẩm</h2>

            <div
              onClick={() => !formData.image && imageMode === "upload" && fileInputRef.current?.click()}
              className={`aspect-[4/3] rounded-lg overflow-hidden bg-stone-100 border flex items-center justify-center ${
                formData.image
                  ? "border-stone-200"
                  : "border-dashed border-stone-300 cursor-pointer hover:bg-stone-200/50 transition-colors"
              }`}
            >
              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Ảnh xem trước"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center px-4 text-stone-400">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-xs font-medium text-stone-500">Chưa có ảnh sản phẩm</p>
                  <p className="text-[11px] mt-0.5">Bấm chọn ảnh từ máy hoặc chụp ảnh</p>
                </div>
              )}
            </div>

            {formData.gallery && formData.gallery.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] text-stone-500">
                  Ảnh đã tải ({formData.gallery.length}) — bấm để chọn làm ảnh chính:
                </p>
                <div className="flex flex-wrap gap-2">
                  {formData.gallery.map((url) => (
                    <div
                      key={url}
                      className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 ${
                        formData.image === url
                          ? "border-stone-900"
                          : "border-stone-200"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, image: url }))}
                        className="w-full h-full block"
                        title="Đặt làm ảnh chính"
                      >
                        <img
                          src={url}
                          alt="Ảnh cây"
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(url)}
                        aria-label="Xóa ảnh"
                        className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Image Source Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg text-xs font-medium">
              {[
                { id: "upload", label: "Tải ảnh" },
                { id: "url", label: "Link ảnh" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setImageMode(tab.id)}
                  className={`py-1.5 rounded-md transition-colors ${
                    imageMode === tab.id
                      ? "bg-white text-stone-900 shadow-xs"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {imageMode === "upload" && (
              <div className="space-y-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    processImageFiles(e.target.files);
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
                    processImageFiles(e.target.files);
                    e.target.value = "";
                  }}
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs font-medium"
                  >
                    {isUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <UploadCloud className="w-4 h-4" />
                    )}
                    <span>{isUploading ? "Đang tải..." : "Chọn ảnh (nhiều)"}</span>
                  </button>

                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => cameraInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-stone-300 hover:bg-stone-50 disabled:opacity-50 text-stone-700 text-xs font-medium"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Chụp ảnh</span>
                  </button>
                </div>
                <p className="text-[11px] text-stone-500">
                  Hỗ trợ mọi định dạng ảnh, chọn nhiều ảnh cùng lúc và tự tối ưu dung lượng.
                </p>
              </div>
            )}

            {imageMode === "url" && (
              <div>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="Dán đường dẫn ảnh (https://... hoặc /uploads/...)"
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                />
              </div>
            )}
          </div>

          {/* Right: Fields */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-stone-200 p-4 sm:p-6 space-y-5">
            <h2 className="text-sm font-semibold text-stone-900">Thông tin cây mai</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Mã cây
                </label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="VD: MV-01"
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  Danh mục
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                >
                  <option value="mai-giao">Các loại Mai Giảo</option>
                  <option value="giong-moi">Mai Giống Mới & Đột Biến</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Tên cây mai <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="VD: Mai Giảo Thủ Đức để bàn"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Giá bán (VNĐ) <span className="text-rose-600">*</span>
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="VD: 1200000"
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500 font-semibold"
              />
              {formData.price && (
                <p className="text-xs text-amber-700 font-medium mt-1">
                  {new Intl.NumberFormat("vi-VN").format(parseInt(formData.price, 10) || 0)} đ
                </p>
              )}
            </div>

            {/* Status & Deposit Time */}
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Trạng thái
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "in_stock", label: "Còn hàng", active: "bg-emerald-600 text-white border-emerald-600" },
                  { id: "reserved", label: "Đang cọc", active: "bg-amber-600 text-white border-amber-600" },
                  { id: "sold", label: "Đã bán", active: "bg-stone-800 text-white border-stone-800" },
                ].map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        status: s.id,
                        depositTime:
                          s.id === "reserved"
                            ? formData.depositTime || getNowDateTimeLocal()
                            : "",
                        depositUntil: s.id === "reserved" ? formData.depositUntil : "",
                      })
                    }
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      formData.status === s.id
                        ? s.active
                        : "bg-white text-stone-700 border-stone-300 hover:bg-stone-50"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {formData.status === "reserved" && (
                <div className="mt-3 p-3.5 rounded-lg bg-amber-50 border border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      Thời gian cọc
                    </label>
                    <input
                      type="datetime-local"
                      value={formData.depositTime}
                      onChange={(e) =>
                        setFormData({ ...formData, depositTime: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      Hạn giữ cọc đến
                    </label>
                    <input
                      type="datetime-local"
                      value={formData.depositUntil}
                      onChange={(e) =>
                        setFormData({ ...formData, depositUntil: e.target.value })
                      }
                      className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded-lg"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Specs */}
            <div className="pt-3 border-t border-stone-100 space-y-3">
              <p className="text-xs font-medium text-stone-500">
                Thông số cây (tùy chọn)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Chiều cao</label>
                  <input
                    type="text"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    placeholder="VD: 45cm"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Hoành gốc</label>
                  <input
                    type="text"
                    value={formData.trunkGirth}
                    onChange={(e) =>
                      setFormData({ ...formData, trunkGirth: e.target.value })
                    }
                    placeholder="VD: Hoành 14cm"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Tuổi cây</label>
                  <input
                    type="text"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="VD: 5 năm"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Kiểu dáng</label>
                  <input
                    type="text"
                    value={formData.style}
                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                    placeholder="VD: Dáng trực lắc"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Giống hoa</label>
                  <input
                    type="text"
                    value={formData.flowerType}
                    onChange={(e) =>
                      setFormData({ ...formData, flowerType: e.target.value })
                    }
                    placeholder="VD: Giảo 10-12 cánh"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Loại chậu</label>
                  <input
                    type="text"
                    value={formData.potType}
                    onChange={(e) => setFormData({ ...formData, potType: e.target.value })}
                    placeholder="VD: Chậu gốm"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Mô tả thêm (tùy chọn)
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Ghi chú ngắn về cây, nụ hoa, cách chăm sóc..."
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500"
              />
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2.5">
              <Link
                href="/admin"
                className="px-4 py-2.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-medium"
              >
                Hủy
              </Link>
              <button
                type="submit"
                disabled={isSaving || isUploading}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-sm font-medium rounded-lg"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>{editId ? "Lưu cập nhật" : "Đăng cây"}</span>
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

export default function AddTreePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm text-stone-500">
          Đang tải...
        </div>
      }
    >
      <AddTreeForm />
    </Suspense>
  );
}
