"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { checkAdminSession, loginAdmin, logoutAdmin } from "@/lib/adminClient";
import { prepareImageForUpload } from "@/lib/imageUpload";
import {
  ArrowLeft,
  Upload,
  Camera,
  ImageIcon,
  Trash2,
  Copy,
  CheckCircle,
  Loader2,
  FolderOpen,
  Lock,
  LogOut,
  X,
  RefreshCw,
  Eye,
  Download,
  Images,
} from "lucide-react";

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return "—";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

export default function UpHinhPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState("upload"); // "upload" | "thu-vien"
  const [subTab, setSubTab] = useState("uploads"); // "uploads" | "builtin"
  const [images, setImages] = useState({ uploads: [], builtin: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState([]);
  const [toastMsg, setToastMsg] = useState("");
  const [preview, setPreview] = useState(null); // { url, name, size }
  const [copiedUrl, setCopiedUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const dropRef = useRef(null);

  // ── Auth ──────────────────────────────────────────────────────────
  useEffect(() => {
    checkAdminSession()
      .then(setIsAuthenticated)
      .catch((error) => console.error("Could not check admin session:", error));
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

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      setIsAuthenticated(false);
    } catch (error) {
      showToast(error.message);
    }
  };

  // ── Toast ─────────────────────────────────────────────────────────
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3200);
  };

  // ── Load images ───────────────────────────────────────────────────
  const loadImages = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/images");
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Không tải được danh sách ảnh.");
      }
      setImages({ uploads: data.uploads || [], builtin: data.builtin || [] });
    } catch (error) {
      showToast(error.message || "Không tải được danh sách ảnh.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) loadImages();
  }, [isAuthenticated, loadImages]);

  // ── Upload single file ────────────────────────────────────────────
  const uploadFile = async (file) => {
    const prepared = await prepareImageForUpload(file);
    const formData = new FormData();
    formData.append("file", prepared);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || "Không tải được ảnh lên.");
    }
    return data;
  };

  const handleFiles = async (files) => {
    if (!files || files.length === 0) return;
    const fileArr = Array.from(files).filter(Boolean);
    if (fileArr.length === 0) {
      showToast("Vui lòng chọn file ảnh.");
      return;
    }

    setIsUploading(true);
    setUploadProgress(fileArr.map((f) => ({ name: f.name, status: "pending" })));
    setTab("thu-vien");
    setSubTab("uploads");

    const results = [];
    for (let i = 0; i < fileArr.length; i++) {
      setUploadProgress((prev) =>
        prev.map((p, idx) => (idx === i ? { ...p, status: "uploading" } : p))
      );
      try {
        const data = await uploadFile(fileArr[i]);
        if (data.success) {
          results.push({ name: fileArr[i].name, url: data.url, ok: true });
          setUploadProgress((prev) =>
            prev.map((p, idx) =>
              idx === i ? { ...p, status: "done", url: data.url } : p
            )
          );
        } else {
          results.push({ name: fileArr[i].name, error: data.error, ok: false });
          setUploadProgress((prev) =>
            prev.map((p, idx) =>
              idx === i ? { ...p, status: "error", error: data.error } : p
            )
          );
        }
      } catch (err) {
        results.push({ name: fileArr[i].name, error: err.message, ok: false });
        setUploadProgress((prev) =>
          prev.map((p, idx) =>
            idx === i ? { ...p, status: "error", error: err.message } : p
          )
        );
      }
    }

    setIsUploading(false);
    await loadImages();
    const ok = results.filter((r) => r.ok).length;
    const fail = results.filter((r) => !r.ok).length;
    if (ok > 0 && fail === 0) showToast(`✅ Đã upload ${ok} ảnh thành công!`);
    else if (ok > 0) showToast(`✅ ${ok} ảnh thành công, ❌ ${fail} ảnh lỗi.`);
    else showToast(`❌ Upload thất bại (${fail} ảnh).`);
  };

  // ── Drag & Drop ───────────────────────────────────────────────────
  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = () => setIsDragging(false);
  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  // ── Copy URL ──────────────────────────────────────────────────────
  const copyUrl = (url) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrl(url);
      showToast("✅ Đã copy link ảnh!");
      setTimeout(() => setCopiedUrl(""), 2000);
    });
  };

  // ── Delete ────────────────────────────────────────────────────────
  const deleteImage = async (img) => {
    if (!confirm(`Xóa ảnh "${img.name}"?`)) return;
    try {
      const res = await fetch("/api/images", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: img.url }),
      });
      const data = await res.json();
      if (data.success) {
        showToast("🗑️ Đã xóa ảnh.");
        await loadImages();
      } else {
        showToast("❌ " + data.error);
      }
    } catch {
      showToast("❌ Lỗi khi xóa ảnh.");
    }
  };

  // ── UI: Login ─────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-8 w-full max-w-sm border border-amber-100">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Images className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-stone-800">Thư Viện Ảnh</h1>
            <p className="text-stone-500 text-sm mt-1">Upload & quản lý ảnh mai vàng</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                <Lock className="inline w-3.5 h-3.5 mr-1" />Mật mã Admin
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Nhập mật khẩu quản trị..."
                className="w-full border border-stone-200 rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                autoFocus
              />
            </div>
            {loginError && (
              <p className="text-red-500 text-sm bg-red-50 rounded-lg px-3 py-2">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              Đăng nhập
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link href="/admin" className="text-amber-600 hover:text-amber-800 text-sm font-medium">
              ← Về trang Admin
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayList = subTab === "uploads" ? images.uploads : images.builtin;

  // ── UI: Main ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-800 text-white px-6 py-3 rounded-2xl shadow-xl text-sm font-medium animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* Preview modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative bg-white rounded-2xl overflow-hidden shadow-2xl max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreview(null)}
              className="absolute top-3 right-3 z-10 bg-black/40 hover:bg-black/70 text-white rounded-full p-1.5"
            >
              <X className="w-4 h-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.url} alt={preview.name} className="w-full max-h-[70vh] object-contain bg-stone-100" />
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-stone-800 text-sm truncate">{preview.name}</p>
                <p className="text-xs text-stone-500">{formatBytes(preview.size)} · {formatDate(preview.mtime)}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => copyUrl(preview.url)}
                  className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                >
                  {copiedUrl === preview.url ? <CheckCircle className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  Copy link
                </button>
                <a
                  href={preview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-stone-700 hover:bg-stone-800 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Mở gốc
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-amber-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-xl hover:bg-amber-50 text-stone-500 hover:text-amber-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl items-center justify-center shadow-md">
                <Images className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-stone-800 text-base leading-tight">Thư Viện Ảnh Mai</h1>
                <p className="text-xs text-stone-400">
                  {images.uploads.length} ảnh upload · {images.builtin.length} ảnh gốc
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadImages}
              disabled={isLoading}
              className="p-2 rounded-xl hover:bg-amber-50 text-stone-400 hover:text-amber-700 transition-colors"
              title="Tải lại"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-red-600 px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </div>

        {/* Tab nav */}
        <div className="max-w-5xl mx-auto px-4 pb-0 flex gap-1">
          {[
            { id: "upload", label: "Upload ảnh", icon: Upload },
            { id: "thu-vien", label: `Thư viện (${images.uploads.length + images.builtin.length})`, icon: FolderOpen },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 border-b-2 transition-colors ${
                tab === id
                  ? "border-amber-500 text-amber-700"
                  : "border-transparent text-stone-500 hover:text-stone-700"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* ── UPLOAD TAB ── */}
        {tab === "upload" && (
          <div className="space-y-6">
            {/* Drop zone */}
            <div
              ref={dropRef}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-3xl p-5 sm:p-12 text-center cursor-pointer transition-all select-none ${
                isDragging
                  ? "border-amber-500 bg-amber-50 scale-[1.01]"
                  : "border-amber-200 hover:border-amber-400 hover:bg-amber-50/50 bg-white"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <div className="flex flex-col items-center gap-4">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
                  isDragging ? "bg-amber-500" : "bg-gradient-to-br from-amber-400 to-orange-400"
                }`}>
                  {isUploading ? (
                    <Loader2 className="w-10 h-10 text-white animate-spin" />
                  ) : (
                    <Upload className="w-10 h-10 text-white" />
                  )}
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-stone-700">
                    {isDragging ? "Thả ảnh vào đây!" : "Kéo & thả ảnh vào đây"}
                  </p>
                  <p className="text-stone-400 mt-1 text-sm">hoặc nhấn để chọn từ máy tính · Hỗ trợ JPG, PNG, WEBP, GIF</p>
                </div>
                {!isUploading && (
                  <div className="flex flex-wrap gap-3 justify-center">
                    <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
                      Chọn nhiều ảnh cùng lúc
                    </span>
                    <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
                      Tự động đặt tên file
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Camera button */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-stone-200 hover:border-amber-400 hover:bg-amber-50 text-stone-700 font-semibold py-4 rounded-2xl transition-all shadow-sm hover:shadow-md"
              >
                <Camera className="w-5 h-5 text-amber-600" />
                Chụp ảnh từ điện thoại
              </button>
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <button
                onClick={() => { fileInputRef.current?.click(); }}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-4 rounded-2xl transition-all shadow-md hover:shadow-lg"
              >
                <ImageIcon className="w-5 h-5" />
                Chọn từ thư viện
              </button>
            </div>

            {/* Upload progress */}
            {uploadProgress.length > 0 && (
              <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
                  <h3 className="font-semibold text-stone-700 text-sm">Tiến trình upload</h3>
                  {!isUploading && (
                    <button onClick={() => setUploadProgress([])} className="text-stone-400 hover:text-stone-600 p-1">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="divide-y divide-stone-50">
                  {uploadProgress.map((p, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        p.status === "done" ? "bg-green-100" :
                        p.status === "error" ? "bg-red-100" :
                        p.status === "uploading" ? "bg-amber-100" : "bg-stone-100"
                      }`}>
                        {p.status === "done" && <CheckCircle className="w-4 h-4 text-green-600" />}
                        {p.status === "error" && <X className="w-4 h-4 text-red-600" />}
                        {p.status === "uploading" && <Loader2 className="w-4 h-4 text-amber-600 animate-spin" />}
                        {p.status === "pending" && <ImageIcon className="w-4 h-4 text-stone-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-stone-700 truncate">{p.name}</p>
                        {p.status === "done" && p.url && (
                          <button onClick={() => copyUrl(p.url)} className="text-xs text-amber-600 hover:text-amber-800 font-medium mt-0.5 flex items-center gap-1">
                            <Copy className="w-3 h-3" /> {p.url}
                          </button>
                        )}
                        {p.status === "error" && (
                          <p className="text-xs text-red-500 mt-0.5">{p.error}</p>
                        )}
                      </div>
                      <span className={`text-xs font-semibold shrink-0 ${
                        p.status === "done" ? "text-green-600" :
                        p.status === "error" ? "text-red-600" :
                        p.status === "uploading" ? "text-amber-600" : "text-stone-400"
                      }`}>
                        {p.status === "done" ? "Xong" :
                         p.status === "error" ? "Lỗi" :
                         p.status === "uploading" ? "Đang up..." : "Chờ"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hướng dẫn */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
              <h3 className="font-semibold text-amber-800 text-sm mb-3 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Hướng dẫn sử dụng
              </h3>
              <ol className="space-y-2 text-sm text-amber-900">
                <li className="flex gap-2"><span className="font-bold text-amber-600 shrink-0">1.</span> Upload ảnh mai vàng bạn muốn bán lên đây.</li>
                <li className="flex gap-2"><span className="font-bold text-amber-600 shrink-0">2.</span> Vào tab <strong>Thư viện</strong>, nhấn <strong>Copy link</strong> trên ảnh vừa upload.</li>
                <li className="flex gap-2"><span className="font-bold text-amber-600 shrink-0">3.</span> Vào trang <strong>Thêm cây</strong>, dán link vào ô &quot;Link URL ảnh&quot; để gắn ảnh cho sản phẩm.</li>
              </ol>
            </div>
          </div>
        )}

        {/* ── THƯ VIỆN TAB ── */}
        {tab === "thu-vien" && (
          <div className="space-y-4">
            {/* Sub-tab */}
            <div className="flex gap-2">
              <button
                onClick={() => setSubTab("uploads")}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-colors ${
                  subTab === "uploads"
                    ? "bg-amber-500 text-white shadow-md"
                    : "bg-white text-stone-600 hover:bg-amber-50 border border-stone-200"
                }`}
              >
                Ảnh đã upload ({images.uploads.length})
              </button>
              <button
                onClick={() => setSubTab("builtin")}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-colors ${
                  subTab === "builtin"
                    ? "bg-amber-500 text-white shadow-md"
                    : "bg-white text-stone-600 hover:bg-amber-50 border border-stone-200"
                }`}
              >
                Ảnh gốc ({images.builtin.length})
              </button>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              </div>
            ) : displayList.length === 0 ? (
              <div className="text-center py-20">
                <ImageIcon className="w-12 h-12 text-stone-200 mx-auto mb-4" />
                <p className="text-stone-400 font-medium">
                  {subTab === "uploads" ? "Chưa có ảnh nào được upload." : "Không có ảnh gốc."}
                </p>
                {subTab === "uploads" && (
                  <button
                    onClick={() => setTab("upload")}
                    className="mt-4 text-amber-600 hover:text-amber-800 text-sm font-semibold underline"
                  >
                    Upload ảnh ngay →
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {displayList.map((img, i) => (
                  <div
                    key={i}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md hover:border-amber-200 transition-all"
                  >
                    {/* Thumbnail */}
                    <div
                      className="relative aspect-square bg-stone-100 cursor-pointer overflow-hidden"
                      onClick={() => setPreview(img)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <Eye className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>

                    {/* Info + Actions */}
                    <div className="p-2.5">
                      <p className="text-xs text-stone-600 font-medium truncate mb-1" title={img.name}>
                        {img.name}
                      </p>
                      <p className="text-xs text-stone-400 mb-2">{formatBytes(img.size)}</p>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => copyUrl(img.url)}
                          className={`flex-1 flex items-center justify-center gap-1 text-xs font-semibold py-1.5 rounded-lg transition-colors ${
                            copiedUrl === img.url
                              ? "bg-green-500 text-white"
                              : "bg-amber-100 hover:bg-amber-200 text-amber-800"
                          }`}
                        >
                          {copiedUrl === img.url ? (
                            <><CheckCircle className="w-3 h-3" /> Copied!</>
                          ) : (
                            <><Copy className="w-3 h-3" /> Copy link</>
                          )}
                        </button>
                        {subTab === "uploads" && (
                          <button
                            onClick={() => deleteImage(img)}
                            className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa ảnh"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
