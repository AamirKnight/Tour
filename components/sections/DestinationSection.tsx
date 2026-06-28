export function DestinationSection({ content }: { content: any }) {
  if (!content?.cards || content.cards.length === 0) return null

  return (
    <div
      className="py-16 px-4"
      style={{ backgroundColor: content?.bgColor || '#F7F3ED' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-6">
          <div>
            {content?.badge && (
              <p
                className="uppercase tracking-widest font-semibold mb-3"
                style={{ fontSize: '14px', color: content?.badgeColor || '#ea580c' }}
              >
                {content.badge}
              </p>
            )}
            <h2
              className="font-bold mb-4"
              style={{
                fontSize: `clamp(32px, 5vw, ${content?.titleSize || 56}px)`,
                color: content?.titleColor || '#1F2937',
              }}
            >
              {content?.title}
            </h2>
            <p style={{ color: content?.descriptionColor || '#4B5563', fontSize: '18px' }}>
              {content?.description}
            </p>
          </div>
          {content?.viewAllText && (
            <button
              className="px-6 py-3 border-2 font-medium whitespace-nowrap"
              style={{
                borderRadius: `${content?.viewAllRadius || 18}px`,
                borderColor: content?.viewAllBorderColor || '#ea580c',
                color: content?.viewAllBorderColor || '#ea580c',
              }}
            >
              {content.viewAllText}
            </button>
          )}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.cards.map((card: any, idx: number) => (
            <div
              key={idx}
              className="relative overflow-hidden group"
              style={{
                height: `${content?.cardHeight || 480}px`,
                borderRadius: `${content?.cardRadius || 28}px`,
              }}
            >
              <img
                src={card?.image || '/placeholder.jpg'}
                alt={card?.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, rgba(0,0,0,${content?.overlayOpacity || 0.75}), rgba(0,0,0,0.2), transparent)`,
                }}
              />
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                {card?.category && (
                  <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-medium">
                    {card.category}
                  </span>
                )}
                {card?.rating && (
                  <span className="bg-white px-3 py-1 rounded-full text-black font-medium text-sm">
                    ⭐ {card.rating}
                  </span>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                {card?.location && (
                  <p className="text-orange-400 uppercase tracking-wider text-sm mb-1">
                    📍 {card.location}
                  </p>
                )}
                <h3 className="font-bold text-2xl mb-2 leading-tight">{card?.title}</h3>
                {card?.description && (
                  <p className="text-white/85 text-sm line-clamp-2 mb-2">{card.description}</p>
                )}
                <div className="flex gap-4 text-sm text-white/80">
                  {card?.duration && <span>⏱ {card.duration}</span>}
                  {card?.season && <span>{card.season}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}