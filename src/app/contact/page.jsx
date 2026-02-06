'use client'

import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message sent successfully 🚀')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 px-4 py-20">
      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Have questions, feedback, or need support?  
            We’d love to hear from you.
          </p>
        </div>

        {/* CONTACT INFO */}
        <div className="grid gap-10 md:grid-cols-3 mb-20">
          {[
            {
              icon: <Mail className="w-6 h-6 text-blue-600" />,
              title: 'Email',
              text: 'support@travelbudgetplanner.com',
            },
            {
              icon: <Phone className="w-6 h-6 text-purple-600" />,
              title: 'Phone',
              text: '+91 9XXXX XXXXX',
            },
            {
              icon: <MapPin className="w-6 h-6 text-pink-600" />,
              title: 'Location',
              text: 'India',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group relative rounded-3xl bg-white/70 backdrop-blur border border-gray-200 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.text}
              </p>

              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>

        {/* CONTACT FORM */}
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl bg-white/80 backdrop-blur border border-gray-200 p-10 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg hover:opacity-90 transition"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  )
}