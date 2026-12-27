import portrait from '../../assets/portrait.jpg'
import Button from '../ui/Button'
import Label from '../ui/Label'
import Polaroid from '../ui/Polaroid'
import StatusDot from '../ui/StatusDot'
import { hero } from '../../data/hero'
import { resume } from '../../data/links'

function Hero() {
  return (
    <section className="shell flex flex-col pb-14 pt-10 md:min-h-[calc(100svh-4rem)] md:pb-12 md:pt-12">
      <div className="flex items-center justify-between gap-6">
        <Label tone="accent">
          {hero.name} · {hero.role}
        </Label>
        <Label className="hidden items-center gap-2.5 sm:flex">
          <StatusDot />
          {hero.status}
        </Label>
      </div>

      <div className="mt-10 grid gap-10 md:my-auto md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12 md:py-8">
        <h1 className="-ml-[0.04em] font-display text-[clamp(4.5rem,17vw,14rem)] font-semibold leading-[0.84] tracking-[-0.045em] md:text-[clamp(4.5rem,min(15vw,27vh),14rem)]">
          <span className="hero-rise block">Let Him</span>
          <span className="hero-rise block text-accent" style={{ animationDelay: '0.12s' }}>
            Cook
            {[0, 1, 2].map((mark) => (
              <span
                key={mark}
                className="hero-shout"
                style={{ animationDelay: `${0.75 + mark * 0.12}s` }}
              >
                !
              </span>
            ))}
          </span>
        </h1>

        <div className="w-44 md:mr-3 md:w-[min(19rem,30vh)]">
          <Polaroid
            src={portrait}
            alt="Illustrated portrait of Mubarak Yahaya"
            caption="The cook"
            className="hero-pin"
          />
        </div>
      </div>

      <div
        className="hero-rise mt-12 grid gap-8 border-t border-line pt-8 md:mt-0 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16"
        style={{ animationDelay: '0.3s' }}
      >
        <p className="max-w-xl text-lg leading-relaxed text-muted">{hero.description}</p>

        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button href="#work" icon="arrow-down">
            See my work
          </Button>
          <Button href={resume} variant="ghost" icon="external" external>
            Résumé
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
