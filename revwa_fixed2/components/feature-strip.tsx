import { Award, Frame, Gift, PackageCheck, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Maisto Craftsmanship',
    body: 'Trusted diecast model quality with crisp proportions, trim, wheels, and display detail.',
  },
  {
    icon: Frame,
    title: 'Wall-Ready Display',
    body: 'A 3D hanging shadow-box frame turns each car into automotive wall art.',
  },
  {
    icon: ShieldCheck,
    title: 'Alloy Metal Build',
    body: 'A high-quality 1:32 scale metal model made for collectors and enthusiasts.',
  },
  {
    icon: Gift,
    title: 'Gift-Ready Display',
    body: 'A polished display piece for collectors, car fans, and thoughtful gift buyers.',
  },
  {
    icon: PackageCheck,
    title: 'Protected Shipping',
    body: 'Compact packaging measures 34 x 28 x 12 cm and weighs about 1.20 kg.',
  },
]

export function FeatureStrip() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-px px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        {features.map((feature) => (
          <div key={feature.title} className="flex min-h-36 flex-col gap-3 py-4">
            <feature.icon className="size-6 text-accent" aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
