'use client'

import { useState } from 'react'

export function HeaderSection({ content }: { content: any }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div
      className="absolute top-0 left-0 right-0 z-50"
      style={
        !content?.isTransparent
          ? { backgroundColor: content?.backgroundColor || '#ffffff' }
          : {}
      }
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div>
            {content?.logoImage ? (
              <img
                src={content.logoImage}
                alt="Logo"
                className="h-12"
              />
            ) : (
              <span
                className="text-xl font-bold"
                style={{
                  color: content?.navColor || '#ffffff',
                }}
              >
                {content?.logoText || 'Tourism Portal'}
              </span>
            )}
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {content?.navLinks?.map((link: any, idx: number) => (
              <a
                key={idx}
                href={link.url}
                className="transition-colors duration-200"
                style={{
                  color: content?.navColor || '#ffffff',
                  fontWeight: content?.navFontWeight || '500',
                  fontSize: content?.navFontSize || '16px',
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Sign in button */}
          {content?.showSignInButton !== false && (
            <a
              href={content?.signInLink || '/signin'}
              className="hidden lg:block px-4 py-2 rounded-lg text-white transition-all"
              style={{
                backgroundColor: content?.signInBgColor || '#ea580c',
              }}
            >
              {content?.signInText || 'Sign in'}
            </a>
          )}

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ color: content?.navColor || '#ffffff' }}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  menuOpen
                    ? 'M6 18L18 6M6 6l12 12'
                    : 'M4 6h16M4 12h16M4 18h16'
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-4">
            {content?.navLinks?.map((link: any, idx: number) => (
              <a
                key={idx}
                href={link.url}
                className="text-lg font-medium"
                style={{ color: content?.navColor || '#ffffff' }}
              >
                {link.label}
              </a>
            ))}

            {content?.showSignInButton !== false && (
              <a
                href={content?.signInLink || '/signin'}
                className="inline-block rounded-lg px-4 py-2 text-center text-white"
                style={{
                  backgroundColor: content?.signInBgColor || '#ea580c',
                }}
              >
                {content?.signInText || 'Sign in'}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}