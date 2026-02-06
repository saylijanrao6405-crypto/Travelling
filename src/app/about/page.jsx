import { Globe, Target, Heart, Sparkles } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      title: 'Our Mission',
      description:
        'To help travelers plan smarter, track expenses easily, and enjoy stress-free journeys.',
      icon: <Target className="w-6 h-6 text-blue-600" />,
    },
    {
      title: 'Our Vision',
      description:
        'To become the most trusted travel budget planner for students, solo travelers, and families.',
      icon: <Globe className="w-6 h-6 text-purple-600" />,
    },
    {
      title: 'Why We Care',
      description:
        'Travel should be about memories, not money stress. We simplify budgeting so you can focus on experiences.',
      icon: <Heart className="w-6 h-6 text-pink-600" />,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 px-4 py-20">
      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Us
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Travel Budget Planner is built to help travelers manage expenses,
            stay within budget, and travel with confidence.
          </p>
        </div>

        {/* INFO CARDS */}
        <div className="grid gap-10 md:grid-cols-3 mb-24">
          {values.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-3xl bg-white/70 backdrop-blur border border-gray-200 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* ICON */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                {item.title}
              </h3>

              {/* TEXT */}
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>

              {/* GLOW */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>

        {/* STORY SECTION */}
        <div className="grid gap-12 md:grid-cols-2 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Travel Budget Planner was created after realizing how difficult
              it is to track expenses while traveling. From scattered notes
              to forgotten expenses — budgeting was stressful.
            </p>
            <p className="text-gray-600 leading-relaxed">
              This platform brings everything into one simple, clean dashboard
              so anyone can plan trips confidently and stay in control of their money.
            </p>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-blue-200 via-purple-200 to-indigo-200 p-10 shadow-2xl">
            <div className="text-center">
              <Sparkles className="w-10 h-10 mx-auto text-purple-700 mb-4" />
              <p className="text-xl font-semibold text-gray-900">
                Built for travelers who value
              </p>
              <p className="mt-2 text-gray-700">
                simplicity • clarity • smart planning
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to plan smarter?
          </h3>
          <p className="text-gray-600 mb-8">
            Join thousands of travelers using Travel Budget Planner.
          </p>
          <a
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg hover:opacity-90 transition"
          >
            Get Started →
          </a>
        </div>

      </div>
    </div>
  )
}