export function FooterSection({ content }: { content: any }) {
  const bg = content?.bgColor || '#111827'
  const text = content?.textColor || '#ffffff'
  const accent = content?.accentColor || '#f97316'
  const muted = content?.mutedColor || '#9ca3af'

  return (
    <footer
      style={{
        backgroundColor: bg,
        color: text,
        paddingTop: `${content?.paddingTop || 80}px`,
        paddingBottom: `${content?.paddingBottom || 48}px`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            {content?.logoImage ? (
              <img
                src={content.logoImage}
                alt="Logo"
                className="h-10 w-auto"
              />
            ) : (
              <span
                className="text-xl font-bold"
                style={{ color: accent }}
              >
                {content?.brandName || 'Tourism Portal'}
              </span>
            )}

            {content?.description && (
              <p
                className="text-sm leading-relaxed"
                style={{ color: muted }}
              >
                {content.description}
              </p>
            )}

            {content?.address && (
              <p className="text-xs" style={{ color: muted }}>
                📍 {content.address}
              </p>
            )}

            {content?.phone && (
              <p className="text-xs" style={{ color: muted }}>
                📞 {content.phone}
              </p>
            )}

            {content?.email && (
              <p className="text-xs" style={{ color: muted }}>
                ✉️ {content.email}
              </p>
            )}

            {/* Social links */}
            {content?.socialLinks &&
              content.socialLinks.length > 0 && (
                <div className="flex gap-3 pt-2">
                  {content.socialLinks.map((s: any, idx: number) => (
                    <a
                      key={idx}
                      href={s.url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold hover:opacity-70 transition-opacity"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        color: text,
                      }}
                    >
                      {s.platform?.[0]?.toUpperCase() || '?'}
                    </a>
                  ))}
                </div>
              )}
          </div>

          {/* Link columns */}
          {content?.linkColumns?.map((col: any, colIdx: number) => (
            <div key={colIdx} className="space-y-4">
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: accent }}
              >
                {col.heading}
              </p>

              <ul className="space-y-2">
                {col.links?.map((link: any, linkIdx: number) => (
                  <li key={linkIdx}>
                    <a
                      href={link.href}
                      className="text-sm hover:opacity-80 transition-opacity"
                      style={{ color: muted }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs" style={{ color: muted }}>
            {content?.copyrightText ||
              `© ${new Date().getFullYear()} Tourism Portal. All rights reserved.`}
          </p>

          {content?.bottomLinks &&
            content.bottomLinks.length > 0 && (
              <div className="flex gap-4">
                {content.bottomLinks.map((link: any, idx: number) => (
                  <a
                    key={idx}
                    href={link.href}
                    className="text-xs hover:opacity-80"
                    style={{ color: muted }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
        </div>
      </div>
    </footer>
  )
}