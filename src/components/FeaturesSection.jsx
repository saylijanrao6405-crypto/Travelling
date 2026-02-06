const features = [
  {
    icon: '🔐',
    title: 'Secure Login',
    description: 'Safe authentication powered by Supabase Auth',
  },
  {
    icon: '✈️',
    title: 'Create & Manage Trips',
    description: 'Organize multiple trips and keep track of them',
  },
  {
    icon: '💼',
    title: 'Budget Planning',
    description: 'Set budgets for your trips and stay on track',
  },
  {
    icon: '💸',
    title: 'Expense Tracking',
    description: 'Log every expense and categorize them easily',
  },
  {
    icon: '📊',
    title: 'Expense Analytics',
    description: 'Visualize spending patterns with detailed charts',
  },
  {
    icon: '💚',
    title: 'Remaining Budget',
    description: 'Always know how much you have left to spend',
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-white"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl text-balance">
            Powerful Features for Smart Travelers
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Everything you need to manage your travel budget effortlessly
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-gray-100 bg-gradient-to-br from-slate-50 to-gray-50 p-8 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-2xl group-hover:from-blue-200 group-hover:to-purple-200 transition">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}