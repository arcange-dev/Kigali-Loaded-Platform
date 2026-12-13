import KigaliPlatform from '@/components/KigaliPlatform'
import { getPublicSettings } from '@/lib/content'

export default async function HomePage() {
  const settings = await getPublicSettings()
  return <KigaliPlatform siteSettings={settings} />
}
