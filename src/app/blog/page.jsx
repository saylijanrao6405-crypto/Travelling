import { BookOpen, TrendingUp } from 'lucide-react'

export default function BlogPage() {
  const posts = [
    {
      title: 'How to Travel on a Budget',
      description:
        'Smart tips to reduce travel costs and plan trips without overspending.',
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
    },
    {
      title: 'Best Expense Tracking Tips',
      description:
        'Simple habits and tools to track expenses efficiently during travel.',
      icon: <BookOpen className="w-6 h-6 text-purple-600" />,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 px-4 py-20">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Travel Blog
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Expert tips, guides, and insights to help you travel smarter and spend wisely.
          </p>
        </div>

        {/* BLOG CARDS */}
        <div className="grid gap-10 md:grid-cols-2">
          {posts.map((post, index) => (
            <div
              key={index}
              className="group relative rounded-3xl bg-white/70 backdrop-blur border border-gray-200 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* ICON BADGE */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100">
                {post.icon}
              </div>

              {/* TITLE */}
              <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                {post.title}
              </h2>

              {/* DESCRIPTION */}
              <p className="text-gray-600 mb-8 leading-relaxed">
                {post.description}
              </p>

              {/* CTA */}
              <button className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:opacity-90 transition">
                Read Article →
              </button>

              {/* GLOW EFFECT */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}