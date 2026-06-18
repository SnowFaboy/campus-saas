"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="zh-CN">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-ink-50 px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-danger-50 text-danger-500">
            <AlertTriangle size={22} />
          </div>
          <h1 className="mt-4 text-lg font-semibold text-ink-800">出了点问题</h1>
          <p className="mt-1 max-w-sm text-sm text-ink-400">页面加载时发生错误，请重试，或稍后再访问。</p>
          <button
            onClick={reset}
            className="mt-6 rounded-lg bg-ink-800 px-5 py-2 text-sm font-medium text-white hover:bg-ink-900"
          >
            重新加载
          </button>
        </div>
      </body>
    </html>
  );
}
