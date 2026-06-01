import { createFileRoute } from '@tanstack/react-router'
import { Facebook, Instagram, Mail, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: ParanMurmuPortfolio,
})

function ParanMurmuPortfolio() {
  const skills = [
    'Acting',
    'Graphic Design',
    'Digital Marketing',
    'Content Creation',
    'Video Editing',
    'Branding',
  ]

  const portfolioItems = [
    'Creator Campaigns',
    'Cinematic Reels',
    'Brand Promotions',
    'Acting Portfolio',
    'Visual Identity',
    'Social Storytelling',
  ]

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/paranmurmu0',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/paran.murmu1',
      icon: Instagram,
    },
    {
      name: 'Threads',
      href: 'https://www.threads.net',
      icon: Sparkles,
    },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#11100e] text-white">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#11100e]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="text-xl font-black tracking-tight text-[#f8c146] sm:text-2xl"
          >
            Paran Murmu
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-white/85 md:flex">
            <a href="#home" className="transition hover:text-[#f8c146]">
              Home
            </a>
            <a href="#about" className="transition hover:text-[#f8c146]">
              About
            </a>
            <a href="#portfolio" className="transition hover:text-[#f8c146]">
              Portfolio
            </a>
            <a href="#services" className="transition hover:text-[#f8c146]">
              Services
            </a>
            <a href="#contact" className="transition hover:text-[#f8c146]">
              Contact
            </a>
          </nav>
          <a
            href="mailto:contact@paranmurmu.com"
            className="inline-flex items-center gap-2 rounded-md bg-[#f8c146] px-4 py-2 text-sm font-bold text-[#11100e] shadow-[0_0_24px_rgba(248,193,70,0.18)] transition hover:-translate-y-0.5 hover:bg-[#ffd56b]"
          >
            <Mail className="size-4" aria-hidden="true" />
            Hire Me
          </a>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pt-24"
        >
          <div className="pointer-events-none absolute inset-x-0 top-24 h-72 bg-[radial-gradient(circle_at_28%_20%,rgba(248,193,70,0.18),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.08),transparent_26%)]" />
          <div className="relative max-w-2xl">
            <p className="mb-3 text-lg font-bold text-[#f8c146]">
              Hello, I'm
            </p>
            <h1 className="text-6xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Paran Murmu
            </h1>
            <h2 className="mt-5 text-xl font-semibold leading-snug text-white/80 sm:text-2xl">
              Actor | Artist | Entrepreneur | Influencer
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/62 sm:text-lg">
              Passionate digital creator and entrepreneur dedicated to inspiring
              people through creativity, innovation, and storytelling. Building
              brands, creating content, and turning ideas into reality.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="mailto:contact@paranmurmu.com"
                className="rounded-md bg-[#f8c146] px-8 py-3.5 font-black text-[#11100e] shadow-[0_0_30px_rgba(248,193,70,0.28)] transition hover:-translate-y-1 hover:bg-[#ffd56b]"
              >
                Hire Me
              </a>
              <a
                href="#portfolio"
                className="rounded-md border border-white/20 px-8 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:border-[#f8c146]/70 hover:text-[#f8c146]"
              >
                View Work
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="absolute -inset-5 rounded-[28px] border border-[#f8c146]/25 bg-[#f8c146]/5 blur-sm" />
            <img
              src="/headshot-on-white.jpg"
              alt="Paran Murmu"
              className="relative aspect-[4/5] w-full rounded-[20px] object-cover shadow-[0_0_40px_rgba(248,193,70,0.38)]"
            />
          </div>
        </section>

        <section id="about" className="border-y border-white/10 bg-[#171512] px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.22em] text-[#f8c146]">
                About
              </p>
              <h3 className="text-4xl font-black tracking-tight sm:text-5xl">
                Storytelling with a creator's edge.
              </h3>
            </div>
            <div className="space-y-7">
              <p className="text-lg leading-8 text-white/68">
                Paran Murmu brings together performance, visual design, digital
                marketing, and entrepreneurial energy to create modern content
                that feels personal, polished, and built for attention.
              </p>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-sm font-black uppercase tracking-[0.22em] text-[#f8c146]">
                  Portfolio
                </p>
                <h3 className="text-4xl font-black tracking-tight sm:text-5xl">
                  Creative work across screen, brand, and social.
                </h3>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {portfolioItems.map((item, index) => (
                <article
                  key={item}
                  className="group overflow-hidden rounded-lg border border-white/10 bg-[#1b1814] transition duration-300 hover:-translate-y-1 hover:border-[#f8c146]/50"
                >
                  <img
                    src="/headshot-on-white.jpg"
                    alt={item}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f8c146]">
                      0{index + 1}
                    </p>
                    <h4 className="mt-2 text-xl font-black">{item}</h4>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      Cinematic creator visuals shaped for recognition,
                      promotion, and audience connection.
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="bg-[#f8c146] px-5 py-18 text-[#11100e] sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
            {['Acting Projects', 'Brand Collaborations', 'Digital Promotions'].map(
              (service) => (
                <div key={service} className="border-l-4 border-[#11100e] pl-5">
                  <h3 className="text-2xl font-black">{service}</h3>
                  <p className="mt-3 leading-7 text-[#11100e]/72">
                    Available for focused creative work, campaign storytelling,
                    and social-first content partnerships.
                  </p>
                </div>
              ),
            )}
          </div>
        </section>

        <section id="contact" className="px-5 py-20 text-center sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.22em] text-[#f8c146]">
              Contact
            </p>
            <h3 className="text-4xl font-black tracking-tight sm:text-5xl">
              Let's work together
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/62">
              Available for collaborations, acting projects, digital promotions,
              and creative partnerships.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:contact@paranmurmu.com"
                className="rounded-md bg-[#f8c146] px-8 py-3.5 font-black text-[#11100e] transition hover:-translate-y-1 hover:bg-[#ffd56b]"
              >
                Contact Me
              </a>
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-bold text-white/86 transition hover:-translate-y-1 hover:border-[#f8c146]/70 hover:text-[#f8c146]"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {name}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
