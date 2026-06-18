import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink-50 px-6 text-center">
      <p className="font-display text-5xl font-extrabold text-ink-800">404</p>
      <h1 className="mt-3 font-display text-lg font-semibold text-ink-800">页面不存在</h1>
      <p className="mt-1 max-w-sm text-sm text-ink-400">你访问的页面可能已被移动或删除，请返回工作台首页。</p>
      <Link
        href="/"
        className="focus-ring mt-6 rounded-lg bg-ink-800 px-5 py-2 text-sm font-medium text-white hover:bg-ink-900"
      >
        返回首页
      </Link>
    </div>
  );
}
