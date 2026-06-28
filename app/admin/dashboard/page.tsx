'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

const SECTIONS = [
  { key: 'header', name: 'Header', description: 'Logo, navigation, sign in button', icon: '🔝' },
  { key: 'hero', name: 'Hero', description: 'Main banner, headline, CTA button', icon: '🖼' },
  { key: 'about', name: 'About', description: 'Story, description, gallery images', icon: 'ℹ️' },
  { key: 'destinations', name: 'Destinations', description: 'Cards, titles, descriptions, images', icon: '📍' },
  { key: 'stories', name: 'Stories', description: 'Story cards and chapter content', icon: '📖' },
  { key: 'footer', name: 'Footer', description: 'Links, contact info, social media', icon: '🔻' },
  { key: 'explore', name: 'Explore Page', description: 'The /explore page full content', icon: '🗺️' },
  { key: 'navPages', name: 'Nav Pages', description: 'Content for navigation link pages', icon: '📄' },
]

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)

  const handleLogout = async () => {
    setLoggingOut(true)

    await fetch('/api/auth', {
      method: 'DELETE',
    })

    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-gray-900">
            Website Admin
          </h1>
          <p className="text-xs text-gray-500">
            Manage your website content
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-green-700 hover:text-green-900 font-medium"
          >
            View Site →
          </a>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <p className="text-sm text-gray-500 mb-6">
          Select a section to edit its content. Changes are saved immediately.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECTIONS.map((section) => (
            <button
              key={section.key}
              onClick={() => router.push(`/admin/sections/${section.key}`)}
              className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-green-400 hover:shadow-md transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl">{section.icon}</div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 group-hover:text-green-800 transition-colors">
                    {section.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {section.description}
                  </p>
                </div>

                <span className="text-gray-300 group-hover:text-green-500 transition-colors text-lg">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}