const users = [
  {
    icon: '🎓',
    title: 'Students',
    description:
      'Plan trips without breaking your budget while enjoying your college years',
    bgGradient: 'from-blue-100 to-blue-50',
  },
  {
    icon: '🌍',
    title: 'Individual Travelers',
    description:
      'Explore the world independently with complete control over your finances',
    bgGradient: 'from-purple-100 to-purple-50',
  },
  {
    icon: '💸',
    title: 'Budget-Conscious Tourists',
    description:
      'Make the most of your vacation while keeping every penny in check',
    bgGradient: 'from-teal-100 to-teal-50',
  },
];

export default function TargetUsers() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl text-balance">
            Perfect For Everyone
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Whether you're a student, solo traveler, or budget-conscious tourist
          </p>
        </div>

        {/* Users Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {users.map((user, index) => (
            <div
              key={index}
              className={`
                rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300
                bg-gradient-to-br ${user.bgGradient}
                dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900
              `}
            >
              {/* Icon */}
              <div className="mb-4 text-5xl">{user.icon}</div>

              {/* Title */}
              <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
                {user.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {user.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
