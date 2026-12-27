// import casual from '../../assets/portrait-casual.jpg' // restore with the figure below
import { interests, layers, paragraphs } from '../../data/about'

const layerStyles = {
  done: 'border-line bg-surface text-ink',
  here: 'border-accent bg-accent/10 text-ink',
  next: 'border-dashed border-line text-muted',
}

function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
              <span className="block">Always one</span>
              <span className="block">layer deeper.</span>
            </h2>
          </div>

          {/* <figure className="hidden w-32 shrink-0 -rotate-3 sm:block md:w-40">
            <img
              src={casual}
              alt="Illustration of Mubarak Yahaya, off duty"
              width="683"
              height="1024"
              loading="lazy"
              className="aspect-square w-full rounded-xl border border-line object-cover"
            />
            <figcaption className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
              Off duty
            </figcaption>
          </figure> */}
        </div>

        <div className="mt-12 grid gap-14 border-t border-line pt-10 md:mt-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-20">
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph.map((part, partIndex) =>
                    typeof part === 'string' ? (
                      part
                    ) : (
                      <span key={partIndex} className="font-medium text-ink">
                        {part.strong}
                      </span>
                    ),
                  )}
                </p>
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span>Surface</span>
              <span aria-hidden="true">↓ depth</span>
            </p>

            <ol className="mt-4 space-y-2">
              {layers.map((layer, index) => (
                <li
                  key={layer.name}
                  style={{ marginLeft: `${index * 4.5}%` }}
                  className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3 ${layerStyles[layer.state]}`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-medium tracking-tight">
                      {layer.name}
                    </span>
                  </span>
                  {layer.state === 'here' && (
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                      I'm here
                    </span>
                  )}
                  {layer.state === 'next' && (
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em]">
                      Next
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
