import portrait from "../../assets/portrait.jpg";
import { resume } from "../../data/links";

function Hero() {
  return (
    <section className="shell flex flex-col pb-14 pt-10 md:min-h-[calc(100svh-4rem)] md:pb-12 md:pt-12">
      <div className="flex items-center justify-between gap-6 font-mono text-xs uppercase tracking-[0.18em]">
        <p className="text-accent">Mubarak Yahaya · Software Engineer</p>
        <p className="hidden items-center gap-2.5 text-muted sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
          </span>
          Now cooking at Doftwerks · Nigeria
        </p>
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
        <figure className="hero-pin group">
          <img
            src={portrait}
            alt="Illustrated portrait of Mubarak Yahaya"
            width="683"
            height="1024"
            className="aspect-[4/5] w-full rotate-3 rounded-xl border border-line object-cover object-top shadow-2xl shadow-black/30 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-0"
          />
          <figcaption className="mt-5 text-center font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            The cook
          </figcaption>
        </figure>
        </div>
      </div>

      <div className="hero-rise mt-12 grid gap-8 border-t border-line pt-8 md:mt-0 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16" style={{ animationDelay: '0.3s' }}>
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          Hand me a messy problem and I'll take it to the kitchen. I boil it
          down to the essentials and serve it back simple. These days I'm
          also lifting the lid on what runs underneath it all, the layers
          most software takes for granted.
        </p>

        <div className="flex flex-wrap gap-3 md:justify-end">
          <a href="#work" className="btn-solid">
            See my work
            <i className="fa-solid fa-arrow-down text-xs" aria-hidden="true"></i>
          </a>
          <a href={resume} target="_blank" rel="noreferrer" className="btn-ghost">
            Résumé
            <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero;
