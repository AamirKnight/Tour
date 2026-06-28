import { prisma } from '@/lib/db'
import { HeaderSection } from '@/components/sections/HeaderSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { DestinationSection } from '@/components/sections/DestinationSection'
import { StoriesSection } from '@/components/sections/StoriesSection'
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

export default async function HomePage() {
  const [header, hero, about, destinations, stories, footer] = await Promise.all([
    getSectionContent('header'),
    getSectionContent('hero'),
    getSectionContent('about'),
    getSectionContent('destinations'),
    getSectionContent('stories'),
    getSectionContent('footer'),
  ])

  return (
    <main>
      <div className="relative">
        <HeaderSection content={header} />
        <HeroSection content={hero} />
      </div>
      <AboutSection content={about} />
      <DestinationSection content={destinations} />
      <StoriesSection content={stories} />
      <FooterSection content={footer} />
    </main>
  )
}