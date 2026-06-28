'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'

const SECTION_LABELS: Record<string, string> = {
  header:       'Header',
  hero:         'Hero Section',
  about:        'About Section',
  destinations: 'Destinations',
  stories:      'Stories',
  footer:       'Footer',
  explore:      'Explore Page',
  navPages:     'Nav Pages',
}

const EDITABLE_FIELDS: Record<string, { field: string; label: string; type: string }[]> = {
  hero: [
    { field: 'headline',    label: 'Headline',         type: 'text'     },
    { field: 'subheadline', label: 'Subheadline',      type: 'textarea' },
    { field: 'ctaLabel',    label: 'CTA Button Text',  type: 'text'     },
    { field: 'ctaLink',     label: 'CTA Button Link',  type: 'text'     },
  ],
  about: [
    { field: 'badge',        label: 'Badge Text',   type: 'text'     },
    { field: 'title',        label: 'Title',        type: 'text'     },
    { field: 'description',  label: 'Description',  type: 'textarea' },
    { field: 'secondaryDescription', label: 'Secondary Description', type: 'textarea' },
    { field: 'primaryButtonText',   label: 'Primary Button Text',   type: 'text' },
    { field: 'secondaryButtonText', label: 'Secondary Button Text', type: 'text' },
  ],
  footer: [
    { field: 'brandName',     label: 'Brand Name',     type: 'text'     },
    { field: 'description',   label: 'Description',    type: 'textarea' },
    { field: 'copyrightText', label: 'Copyright Text', type: 'text'     },
    { field: 'address',       label: 'Address',        type: 'text'     },
    { field: 'phone',         label: 'Phone',          type: 'text'     },
    { field: 'email',         label: 'Email',          type: 'text'     },
  ],
  explore: [
    { field: 'heroTitle',    label: 'Hero Title',    type: 'text'     },
    { field: 'heroSubtitle', label: 'Hero Subtitle', type: 'textarea' },
    { field: 'ctaTitle',     label: 'CTA Title',     type: 'text'     },
    { field: 'ctaSubtitle',  label: 'CTA Subtitle',  type: 'textarea' },
    { field: 'ctaButtonText','label': 'CTA Button',  type: 'text'     },
  ],
}

export default function SectionEditorPage() {
  const router = useRouter()
  const params = useParams()
  const key = params.key as string

  const [content, setContent] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/content/${key}`)
        const data = await res.json()
        setContent(data.content || {})
      } catch {
        setError('Failed to load content')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [key])

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)
    setError('')

    try {
      const res = await fetch(`/api/content/${key}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })

      if (res.status === 401) {
        router.push('/admin/login')
        return
      }

      if (!res.ok) throw new Error('Save failed')

      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      setError('Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const updateField = (field: string, value: string) => {
    setContent((prev: any) => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  const fields = EDITABLE_FIELDS[key] || []

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Back
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              {SECTION_LABELS[key] || key}
            </h1>
            <p className="text-xs text-gray-500">Edit section content</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-sm text-green-600 font-medium">✓ Saved</span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-green-800 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {fields.length > 0 ? (
          // Structured editor for known sections
          fields.map(({ field, label, type }) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {label}
              </label>
              {type === 'textarea' ? (
                <textarea
                  value={content[field] || ''}
                  onChange={(e) => updateField(field, e.target.value)}
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
                />
              ) : (
                <input
                  type="text"
                  value={content[field] || ''}
                  onChange={(e) => updateField(field, e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              )}
            </div>
          ))
        ) : (
          // Raw JSON editor for complex sections (header, destinations, stories, navPages)
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Content (JSON)
            </label>
            <p className="text-xs text-gray-400 mb-3">
              This section has complex content. Edit carefully — must be valid JSON.
            </p>
            <textarea
              value={JSON.stringify(content, null, 2)}
              onChange={(e) => {
                try {
                  const parsed = JSON.parse(e.target.value)
                  setContent(parsed)
                  setError('')
                } catch {
                  setError('Invalid JSON — fix before saving')
                }
              }}
              rows={30}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
            />
          </div>
        )}

        <div className="pt-4 border-t">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-green-800 text-white rounded-lg py-3 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}