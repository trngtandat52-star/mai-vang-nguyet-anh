"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { GARDEN_INFO } from "@/data/maiData";
import { checkAdminSession, loginAdmin } from "@/lib/adminClient";
import {
  ArrowLeft,
  UploadCloud,
  Camera,
  RotateCcw,
  Loader2,
  Lock,
  AlertCircle,
  Eye,
} from "lucide-react";

export default function AdminBannerPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busySlot, setBusySlot] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const fileInputRefs = useRef({});
  const cameraInputRefs = useRef({});

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3200);
  };

  useEffect(() => {
    checkAdminSession()
      .then(setIsAuthenticated)
      .catch(() => {});

    fetch("/api/banners")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.banners)) {
          setBanners(data.banners);
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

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

  const handleUploadBanner = async (slot, file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn tệp ảnh (JPG, PNG, WEBP).");
      return;
    }

    setBusySlot(slot);
    try {
      const formData = new FormData();
      formData.append("slot", String(slot));
      formData.append("file", file);

      const res = await fetch("/api/banners", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Không đổi được ảnh banner.");
      }
      if (Array.isArray(result.banners)) {
        setBanners(result.banners);
      }
      showToast(`Đã cập nhật ảnh banner ${slot}!`);
    } catch (err) {
      alert(err.message || "Không đổi được ảnh banner.");
    } finally {
      setBusySlot(null);
    }
  };

  const handleResetSlot = async (slot) => {
    if (!confirm(`Đưa ảnh banner ${slot} về ảnh mặc định?`)) return;
    setBusySlot(slot);
    try {
      const res = await fetch("/api/banners", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slot }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Không đặt lại được ảnh.");
      }
      if (Array.isArray(result.banners)) {
        setBanners(result.banners);
      }
      showToast(`Đã đưa ảnh banner ${slot} về mặc định.`);
    } catch (err) {
      alert(err.message || "Không đặt lại được ảnh.");
    } finally {
      setBusySlot(null);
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
              Đổi ảnh Banner
            </h1>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-stone-700 text-xs sm:text-sm font-medium rounded-lg border border-stone-300 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Xem trang chủ</span>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-stone-900">
            3 ảnh trượt trên Banner trang chủ
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Nên dùng ảnh ngang (tỉ lệ 16:10, tối đa 4 MB) để hiển thị đẹp nhất trên cả máy tính và điện thoại.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="bg-white rounded-xl border border-stone-200 p-4 space-y-3 animate-pulse"
              >
                <div className="h-4 bg-stone-200 rounded w-1/3" />
                <div className="aspect-[16/10] bg-stone-200 rounded-lg" />
                <div className="h-9 bg-stone-100 rounded-lg" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {banners.map((banner) => {
              const isBusy = busySlot === banner.slot;
              return (
                <div
                  key={banner.slot}
                  className="bg-white rounded-xl border border-stone-200 p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-stone-900">
                        Ảnh Banner {banner.slot}
                      </span>
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                          banner.isCustom
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {banner.isCustom ? "Ảnh tự tải" : "Mặc định"}
                      </span>
                    </div>

                    <div className="aspect-[16/10] rounded-lg overflow-hidden bg-stone-100 border border-stone-200">
                      <img
                        src={banner.src}
                        alt={banner.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <input
                      ref={(el) => {
                        fileInputRefs.current[banner.slot] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        handleUploadBanner(banner.slot, e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                    <input
                      ref={(el) => {
                        cameraInputRefs.current[banner.slot] = el;
                      }}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        handleUploadBanner(banner.slot, e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => fileInputRefs.current[banner.slot]?.click()}
                        className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs font-medium"
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <UploadCloud className="w-3.5 h-3.5" />
                        )}
                        <span>{isBusy ? "Đang lưu..." : "Đổi ảnh"}</span>
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => cameraInputRefs.current[banner.slot]?.click()}
                        className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-stone-300 hover:bg-stone-50 disabled:opacity-50 text-stone-700 text-xs font-medium"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Chụp ảnh</span>
                      </button>
                    </div>

                    {banner.isCustom && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleResetSlot(banner.slot)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 text-xs font-medium transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Dùng lại ảnh mặc định</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
