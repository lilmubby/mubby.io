import LeetCodeLogo from "../ui/LeetCodeLogo";
import { email, resume, socials } from "../../data/links";

const links = [...socials, { name: 'Résumé', icon: 'fa-solid fa-file-lines', link: resume }];

function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <div className="rounded-3xl border border-line bg-surface p-7 sm:p-10 md:p-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">Contact</p>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
              </span>
              Taking orders
            </p>
          </div>

          <h2 className="mt-10 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:mt-16 lg:text-8xl">
            The kitchen's <span className="text-accent">open.</span>
          </h2>

          <div className="mt-12 grid gap-10 border-t border-line pt-8 md:mt-16 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <p className="max-w-sm text-lg leading-relaxed text-muted">
                If you have a problem worth solving, I'd like to hear about it.
              </p>
              <a
                href={`mailto:${email}`}
                className="group mt-5 inline-flex max-w-full items-baseline gap-2.5 font-display text-xl font-medium tracking-tight transition-colors duration-200 hover:text-accent sm:text-2xl"
              >
                <span className="link break-all">{email}</span>
                <i
                  className="fa-solid fa-arrow-right -rotate-45 text-[0.6em] text-accent transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                ></i>
              </a>
            </div>

            <ul className="flex flex-wrap gap-3 md:justify-end">
              {links.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="grid h-12 w-12 place-items-center rounded-full border border-line text-lg text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
                  >
                    {item.name === 'LeetCode' ? (
                      <LeetCodeLogo />
                    ) : (
                      <i className={item.icon} aria-hidden="true"></i>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact;
