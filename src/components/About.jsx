import casual from "../assets/portrait-casual.jpg";

const interests = [
  'Operating systems',
  'Distributed systems',
  'Cloud',
  'Golang · Java · C · TypeScript',
  'Readable code',
  'Games',
];

// How far down the stack I've gone, top to bottom.
const layers = [
  { name: 'Markup & styles', state: 'done' },
  { name: 'JavaScript & TypeScript', state: 'done' },
  { name: 'Interfaces', state: 'done' },
  { name: 'APIs', state: 'done' },
  { name: 'Services & data', state: 'Here' },
  { name: 'How it really works', state: 'next' },
  { name: 'Infrastructure', state: 'next' },
  { name: 'Operating systems', state: 'next' },
];

const layerStyles = {
  done: 'border-line bg-surface text-ink',
  here: 'border-accent bg-accent/10 text-ink',
  next: 'border-dashed border-line text-muted',
};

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
              <p>
                I like problems. Not the quick fix, the actual problem. I keep
                asking why{' '}
                <span className="font-medium text-ink">until I reach the root</span>,
                because that's usually where the simple answer is hiding.
              </p>
              <p>
                The same habit has pulled me down the stack. I started at the
                surface with markup and styles, moved to the API behind the
                interface, then to the service behind that. Whatever I'm building,
                I want to understand it down to the lowest part.
              </p>
              <p>
                What comes back up should be simple. My test is to hand it to
                someone who has never thought about how software works. If they
                can use it without asking, it's done.{' '}
                <span className="font-medium text-ink">Simple is harder than clever</span>,
                and worth it.
              </p>
              <p>
                The next layer down is systems: operating systems, distributed
                systems, the cloud. I don't just want to build on them. I want to
                help build them.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item} className="chip">{item}</li>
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
                    <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="font-display text-lg font-medium tracking-tight">{layer.name}</span>
                  </span>
                  {layer.state === 'here' && (
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                      I'm here
                    </span>
                  )}
                  {layer.state === 'next' && (
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em]">Next</span>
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

export default About;
