import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl font-bold font-display text-gradient mb-4">
          404
        </div>
        <h1 className="text-2xl font-semibold text-white mb-2">
          Page Not Found
        </h1>
        <p className="text-zinc-400 mb-8 max-w-sm mx-auto">
          Looks like this page went viral in the wrong direction. Let&apos;s get you back on track.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-peach text-[#242F40] font-medium text-sm"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
