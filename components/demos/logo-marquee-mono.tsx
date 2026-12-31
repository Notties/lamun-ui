import { LogoMarquee } from "@/components/arc/blocks/logo-marquee/logo-marquee"

const shapes = {
  Orbit: '<circle cx="12" cy="12" r="9"/>',
  Peak: '<path d="M12 3 23 21H1Z"/>',
  Facet: '<path d="m12 2 10 10-10 10L2 12Z"/>',
  Block: '<rect x="3" y="3" width="18" height="18" rx="4"/>',
}
const brands = Object.entries(shapes).map(([name, shape]) => ({
  name,
  icon: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shape}</svg>`)}`,
}))

export default function LogoMarqueeMonoDemo() {
  return (
    <LogoMarquee
      title="Trusted by small teams"
      description="Made-up names, for the example."
      tone="mono"
      brands={brands}
    />
  )
}
