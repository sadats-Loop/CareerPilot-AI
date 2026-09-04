import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <section className="min-h-[calc(100vh-140px)] bg-white">
      <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="mb-5 inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700">
            Next.js + JavaScript Starter
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-6xl">
            Start building your next project faster.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            A clean, responsive and reusable foundation for dashboards,
            SaaS apps, portfolios, landing pages and more.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#features">Explore Starter</Button>
            <Link
              href="https://nextjs.org/docs"
              target="_blank"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
            >
              Next.js Docs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}