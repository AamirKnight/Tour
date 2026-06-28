export function StoriesSection({ content }: { content: any }) {
  const stories = content?.stories || []
  if (stories.length === 0) return null

  const featuredStory = stories[0]
  const sideStories = stories.slice(1, 3)

  return (
    <div
      className="py-16 px-4"
      style={{ backgroundColor: content?.bgColor || '#F8F6F2' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          {content?.badge && (
            <p
              className="uppercase tracking-widest font-medium mb-4"
              style={{ color: content?.chapterColor || '#F59E0B', fontSize: '14px' }}
            >
              {content.badge}
            </p>
          )}
          <h2
            className="font-bold"
            style={{
              fontSize: `clamp(32px, 5vw, ${content?.titleSize || 56}px)`,
              color: content?.titleColor || '#1F2937',
            }}
          >
            {content?.title}
          </h2>
          {content?.subtitle && (
            <p className="mt-4 text-gray-600 text-lg">{content.subtitle}</p>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Featured */}
          {featuredStory && (
            <div
              className="lg:col-span-2 relative overflow-hidden group"
              style={{
                height: `${content?.largeCardHeight || 540}px`,
                borderRadius: `${content?.cardRadius || 28}px`,
              }}
            >
              <img
                src={featuredStory.image}
                alt={featuredStory.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, rgba(0,0,0,${content?.overlayOpacity || 0.75}), rgba(0,0,0,0.25), transparent)`,
                }}
              />
              <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                <p
                  className="uppercase tracking-widest font-semibold mb-3 text-sm"
                  style={{ color: content?.chapterColor || '#F59E0B' }}
                >
                  {featuredStory.chapter}
                </p>
                <h3 className="font-bold text-4xl mb-3 leading-tight">{featuredStory.title}</h3>
                <p className="text-white/80 text-lg">{featuredStory.description}</p>
              </div>
            </div>
          )}

          {/* Side stories */}
          <div className="flex flex-col gap-5">
            {sideStories.map((story: any, i: number) => (
              <div
                key={i}
                className="relative overflow-hidden group"
                style={{
                  height: `${content?.smallCardHeight || 260}px`,
                  borderRadius: `${content?.cardRadius || 28}px`,
                }}
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, rgba(0,0,0,${content?.overlayOpacity || 0.75}), transparent)`,
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <p
                    className="uppercase tracking-widest font-semibold mb-2 text-xs"
                    style={{ color: content?.chapterColor || '#F59E0B' }}
                  >
                    {story.chapter}
                  </p>
                  <h3 className="font-bold text-2xl mb-1 leading-tight">{story.title}</h3>
                  <p className="text-white/80 text-sm">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}