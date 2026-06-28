export function HeroSection({ content }: { content: any }) {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      {content?.backgroundType === 'video' && content?.backgroundVideo ? (
        <video
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={content.backgroundVideo}
        />
      ) : content?.backgroundImage ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.backgroundImage})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 to-green-700" />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: content?.overlayColor || '#000000',
          opacity: content?.overlayOpacity || 0.4,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1
          className="mb-4"
          style={{
            color: content?.headlineColor || '#ffffff',
            fontFamily: content?.headlineFont || 'inherit',
            fontSize: content?.headlineSize || '3rem',
            fontWeight: content?.headlineWeight || 'bold',
          }}
        >
          {content?.headline || 'Welcome'}
        </h1>

        <p
          className="mb-8 max-w-2xl mx-auto"
          style={{
            color: content?.subheadlineColor || '#ffffff',
            fontFamily: content?.subheadlineFont || 'inherit',
            fontSize: content?.subheadlineSize || '1.125rem',
            opacity: 0.9,
          }}
        >
          {content?.subheadline || 'Explore the beauty'}
        </p>

        {content?.ctaLabel && (
          <a href={content?.ctaLink || '#'}>
            <button
              className="px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              style={{
                backgroundColor: content?.ctaBgColor || '#ffffff',
                color: content?.ctaTextColor || '#000000',
                borderRadius: content?.ctaBorderRadius || '0.5rem',
              }}
            >
              {content.ctaLabel}
            </button>
          </a>
        )}
      </div>
    </div>
  )
}