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
      className="
        relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24 
        bg-white dark:bg-slate-900 
        transition-colors duration-300
      "
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl text-balance">
            Powerful Features for Smart Travelers
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Everything you need to manage your travel budget effortlessly
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                group rounded-2xl border 
                border-gray-100 dark:border-slate-700
                bg-gradient-to-br from-slate-50 to-gray-50 
                dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900
                p-8 shadow-sm hover:shadow-lg 
                hover:border-blue-200 dark:hover:border-blue-500/40
                transition-all duration-300
              "
            >
              {/* Icon */}
              <div
                className="
                  mb-4 flex h-14 w-14 items-center justify-center rounded-xl text-2xl
                  bg-gradient-to-br from-blue-100 to-purple-100
                  dark:bg-gradient-to-br dark:from-slate-700 dark:to-slate-800
                  group-hover:from-blue-200 group-hover:to-purple-200
                  dark:group-hover:from-slate-600 dark:group-hover:to-slate-700
                  transition
                "
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
