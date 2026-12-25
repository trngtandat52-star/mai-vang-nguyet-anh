import { Suspense } from "react";
import TreeDetailClient from "./TreeDetailClient";

export function generateStaticParams() {
  return [{ code: "MV-GIAO01" }];
}

export default function TreeDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-sm text-stone-500">
          Đang tải thông tin cây mai...
        </div>
      }
    >
      <TreeDetailClient paramsPromise={params} />
    </Suspense>
  );
}
