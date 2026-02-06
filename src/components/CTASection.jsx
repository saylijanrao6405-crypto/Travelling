import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="relative py-12 text-center bg-blue-600 text-white">
      {/* CONTENT */}
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-4">
          Start Planning Your Trip 🚀
        </h2>

        <p className="mb-6">
          Smart, simple and stress-free travel planning.
        </p>

        <Link href="/signup">
          <button
            type="button"
            className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Get Started
          </button>
        </Link>
      </div>
    </section>
  );
}