import { prisma } from '@/lib/db'
import { HeaderSection } from '@/components/sections/HeaderSection'
import { FooterSection } from '@/components/sections/FooterSection'

async function getSectionContent(key: string) {
  try {
    const row = await prisma.siteContent.findUnique({
      where: { sectionKey: key },
    })
    return row?.content ?? {}
  } catch {
    return {}
  }
}

// Renders the explore page layout
function ExplorePage({ data }: { data: any }) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {data.heroBackgroundImage ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${data.heroBackgroundImage})` }}
          />
        ) : (
          <div className="absolute inset-0" style={{ backgroundColor: data.secondaryColor || '#1a2e1a' }} />
        )}
        <div className="absolute inset-0" style={{ backgroundColor: data.heroOverlayColor || '#000000', opacity: 0.6 }} />
        <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
  {data.heroSubtitle}
</p>

<a
  href={data.ctaButtonLink || '/'}
  className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium"
  style={{ backgroundColor: data.accentColor || '#f59e0b' }}
>
  {data.ctaButtonText || 'Start Exploring'}
</a>
      </section>

      {/* Stats */}
      {data.stats && data.stats.length > 0 && (
        <section className="py-12" style={{ backgroundColor: data.secondaryColor || '#0d2818' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
              {data.stats.map((stat: any, i: number) => (
                <div key={i}>
                  <div className="text-3xl font-bold" style={{ color: data.accentColor || '#f59e0b' }}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      {data.categories && data.categories.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">{data.categoriesTitle}</h2>
              <p className="text-lg text-gray-500">{data.categoriesSubtitle}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {data.categories.map((cat: any) => (
                <div key={cat.id} className="bg-white rounded-2xl p-6 text-center border hover:shadow-lg transition-shadow">
                  <div
                    className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
                    style={{ backgroundColor: (cat.color || '#000') + '20' }}
                  >
                    <span className="text-2xl">🗺️</span>
                  </div>
                  <p className="font-semibold text-sm">{cat.name}</p>
                  <p className="text-xs text-gray-400">{cat.count} places</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      {data.features && data.features.length > 0 && (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">{data.featuresTitle}</h2>
              <p className="text-lg text-gray-500">{data.featuresSubtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.features.map((feature: any) => (
                <div key={feature.id} className="p-6 rounded-2xl border hover:shadow-lg transition-shadow bg-white">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: (data.primaryColor || '#1a4a2e') + '20' }}
                  >
                    <span className="text-xl">✨</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights */}
      {data.highlights && data.highlights.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">{data.highlightsTitle}</h2>
              <p className="text-lg text-gray-500">{data.highlightsSubtitle}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {data.highlights.map((h: any) => (
                <div key={h.id} className="bg-white rounded-2xl overflow-hidden shadow-md">
                  {h.image ? (
                    <img src={h.image} alt={h.title} className="w-full h-48 object-cover" />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                      No image
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold mb-1">{h.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">📍 {h.location} · ⭐ {h.rating}</p>
                    <p className="text-sm text-gray-600">{h.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
     <h2 className="text-3xl font-bold mb-4">{data.ctaTitle}</h2>
<p className="text-white/80 mb-8">{data.ctaSubtitle}</p>

<a
  href={data.ctaButtonLink || '/'}
  className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-medium"
  style={{ backgroundColor: data.accentColor || '#f59e0b', color: '#fff' }}
>
  {data.ctaButtonText || 'Plan Your Trip'}
</a>
    </div>
  )
}

// Renders a standard nav page (experiences, contact, etc.)
function NavPage({ page, slug }: { page: any; slug: string }) {
  const titleColor = page?.titleColor || '#1a1a1a'
  const bodyColor = page?.bodyColor || '#4b5563'
  const bgColor = page?.bgColor || '#ffffff'

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: bgColor }}>
      {/* Hero banner */}
      <div
        className="px-8 py-16 md:py-24"
        style={{
          background: `linear-gradient(135deg, ${titleColor}18 0%, ${bgColor} 60%)`,
          borderBottom: `1px solid ${titleColor}15`,
        }}
      >
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-widest text-sm font-semibold mb-4" style={{ color: titleColor, opacity: 0.6 }}>
            Discover
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4" style={{ color: titleColor }}>
            {page?.title || slug}
          </h1>
          <p className="text-xl md:text-2xl" style={{ color: bodyColor }}>
            {page?.subtitle}
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 max-w-6xl mx-auto px-4 md:px-8 py-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Body text */}
          <div>
            <p className="text-lg leading-relaxed whitespace-pre-line" style={{ color: bodyColor }}>
              {page?.body || `Welcome to the ${slug} page.`}
            </p>
          </div>

          {/* Images */}
          <div className="space-y-6">
            {page?.image1 ? (
              <figure className="rounded-2xl overflow-hidden shadow-md">
                <img src={page.image1} alt={page.image1Caption || 'Image 1'} className="w-full h-64 object-cover" />
                {page.image1Caption && (
                  <figcaption className="px-4 py-2 text-sm" style={{ color: bodyColor, opacity: 0.7 }}>
                    {page.image1Caption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <div className="rounded-2xl h-64 flex items-center justify-center border-2 border-dashed"
                style={{ borderColor: `${titleColor}30` }}>
                <p className="text-sm" style={{ color: bodyColor, opacity: 0.4 }}>No image added</p>
              </div>
            )}

            {page?.image2 && (
              <figure className="rounded-2xl overflow-hidden shadow-md">
                <img src={page.image2} alt={page.image2Caption || 'Image 2'} className="w-full h-48 object-cover" />
                {page.image2Caption && (
                  <figcaption className="px-4 py-2 text-sm" style={{ color: bodyColor, opacity: 0.7 }}>
                    {page.image2Caption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [header, footer, exploreContent, navPagesContent] = await Promise.all([
    getSectionContent('header'),
    getSectionContent('footer'),
    getSectionContent('explore'),
    getSectionContent('navPages'),
  ])

  // Get the specific nav page for this slug
  const pages = (navPagesContent as any)?.pages ?? {}
  const navPage = pages[slug] ?? null

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Header */}
      <div className="relative">
        <HeaderSection content={header} />
        <div className="h-20" />
      </div>

      {/* Page content — explore gets special layout, everything else gets nav page layout */}
      {slug === 'explore' ? (
        <ExplorePage data={exploreContent} />
      ) : (
        <NavPage page={navPage} slug={slug} />
      )}

      {/* Footer */}
      <FooterSection content={footer} />
    </div>
  )
}