import Link from 'next/link';

export default function CTASection() {
  return (
    <section
      className="
        relative py-12 text-center 
        bg-blue-600 
        dark:bg-gradient-to-r dark:from-blue-700 dark:to-purple-800
        text-white 
        transition-colors duration-300
      "
    >
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-4">
          Start Planning Your Trip 🚀
        </h2>

        <p className="mb-6 text-blue-100 dark:text-blue-200">
          Smart, simple and stress-free travel planning.
        </p>

        <Link href="/signup">
          <button
            type="button"
            className="
              px-6 py-3 
              bg-white text-blue-600 
              dark:bg-slate-900 dark:text-white
              rounded-lg font-semibold 
              hover:bg-blue-50 dark:hover:bg-slate-800
              transition
            "
          >
            Get Started
          </button>
        </Link>
      </div>
    </section>
  );
}
