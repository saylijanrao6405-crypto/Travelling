const steps = [
  {
    number: '1',
    icon: '👤',
    title: 'Register / Login',
    description: 'Create your account securely',
  },
  {
    number: '2',
    icon: '✈️',
    title: 'Create a Trip',
    description: 'Start planning your next adventure',
  },
  {
    number: '3',
    icon: '💰',
    title: 'Set Budget',
    description: 'Define your spending limit',
  },
  {
    number: '4',
    icon: '📊',
    title: 'Add Expenses & Track',
    description: 'Monitor spending in real-time',
  },
];

export default function HowItWorks() {
  return (
    <section
      className="
        relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24
        bg-gradient-to-b from-gray-50 to-white
        dark:bg-gradient-to-b dark:from-slate-900 dark:to-black
        transition-colors duration-300
      "
    >
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl text-balance">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Get started in just 4 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center"
            >
              {/* Number Circle */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-2xl font-bold text-white shadow-lg">
                {step.number}
              </div>

              {/* Icon */}
              <div className="mb-4 text-4xl">{step.icon}</div>

              {/* Title */}
              <h3 className="mb-2 text-center text-lg font-semibold text-gray-900 dark:text-white">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-center text-sm text-gray-600 dark:text-gray-300">
                {step.description}
              </p>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className="
                    pointer-events-none mt-8 hidden h-1 w-12 lg:block
                    bg-gradient-to-r from-blue-300 to-purple-300
                    dark:from-slate-600 dark:to-slate-500
                  "
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
