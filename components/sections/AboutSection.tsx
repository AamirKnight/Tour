export function AboutSection({ content }: { content: any }) {
  return (
    <div
      className="py-16 px-4"
      style={{ backgroundColor: content?.bgColor || '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <div>
            {content?.badge && (
              <p
                className="uppercase font-semibold mb-4 tracking-widest"
                style={{ color: content?.badgeColor || '#ea580c', fontSize: '14px' }}
              >
                {content.badge}
              </p>
            )}

            <h2
              className="font-bold mb-6"
              style={{
                fontSize: `clamp(32px, 5vw, ${content?.titleSize || 56}px)`,
                color: content?.titleColor || '#1f2937',
              }}
            >
              {content?.title}
            </h2>

            <p
              className="mb-4 leading-relaxed"
              style={{
                fontSize: `${content?.descriptionSize || 18}px`,
                color: content?.descriptionColor || '#4b5563',
              }}
            >
              {content?.description}
            </p>

            {content?.secondaryDescription && (
              <p
                className="mb-8 leading-relaxed"
                style={{
                  fontSize: `${content?.descriptionSize || 18}px`,
                  color: content?.descriptionColor || '#4b5563',
                }}
              >
                {content.secondaryDescription}
              </p>
            )}

            <div className="flex gap-4 mb-10">
              {content?.primaryButtonText && (
                <button
                  className="px-6 py-3 text-white font-medium hover:opacity-90 transition-opacity"
                  style={{
                    backgroundColor: content?.primaryButtonColor || '#ea580c',
                    borderRadius: `${content?.primaryButtonRadius || 12}px`,
                  }}
                >
                  {content.primaryButtonText}
                </button>
              )}
              {content?.secondaryButtonText && (
                <button
                  className="px-6 py-3 font-medium border-2 hover:opacity-80 transition-opacity"
                  style={{
                    borderColor: content?.secondaryButtonColor || '#ea580c',
                    color: content?.secondaryButtonColor || '#ea580c',
                    borderRadius: `${content?.secondaryButtonRadius || 12}px`,
                  }}
                >
                  {content.secondaryButtonText}
                </button>
              )}
            </div>

            {content?.stats && content.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-6 border-t pt-8">
                {content.stats.map((stat: any, i: number) => (
                  <div key={i}>
                    <h3
                      className="font-bold text-3xl"
                      style={{ color: content?.statValueColor || '#ea580c' }}
                    >
                      {stat.value}
                    </h3>
                    <p style={{ color: content?.statLabelColor || '#6b7280', fontSize: '14px' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right gallery */}
          {content?.galleryImages?.some((img: string) => img) && (
            <div className="grid grid-cols-2 gap-4">
              {content.galleryImages[0] && (
                <div className="col-span-1 row-span-2">
                  <img
                    src={content.galleryImages[0]}
                    alt="Gallery 1"
                    className="w-full h-full object-cover rounded-2xl"
                    style={{ minHeight: '300px', maxHeight: '500px' }}
                  />
                </div>
              )}
              {content.galleryImages[1] && (
                <img
                  src={content.galleryImages[1]}
                  alt="Gallery 2"
                  className="w-full object-cover rounded-2xl"
                  style={{ height: '240px' }}
                />
              )}
              {content.galleryImages[2] && (
                <img
                  src={content.galleryImages[2]}
                  alt="Gallery 3"
                  className="w-full object-cover rounded-2xl"
                  style={{ height: '240px' }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}