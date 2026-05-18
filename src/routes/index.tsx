import { createFileRoute } from '@tanstack/react-router'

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

  const socialLinks: [string, string][] = [
    ['Facebook', 'https://www.facebook.com/paranmurmu0'],
    ['Instagram', 'https://www.instagram.com/paran.murmu1'],
    ['Threads', 'https://www.threads.net'],
    ['Twitter/X', 'https://x.com'],
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide">Paran Murmu</h1>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-gray-500 transition">
              About
            </a>
            <a href="#portfolio" className="hover:text-gray-500 transition">
              Portfolio
            </a>
            <a href="#social" className="hover:text-gray-500 transition">
              Social
            </a>
            <a href="#contact" className="hover:text-gray-500 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-28 text-center bg-gradient-to-b from-gray-50 to-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#000_1px,_transparent_1px)] bg-[size:24px_24px]"></div>

        <img
          src="/headshot-on-white.jpg"
          alt="Paran Murmu"
          className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white"
        />

        <h2 className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tight">
          PARAN MURMU
        </h2>

        <p className="mt-4 text-lg md:text-2xl text-gray-600 max-w-2xl leading-relaxed">
          Actor • Artist • Entrepreneur • Influencer
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="https://www.facebook.com/paranmurmu0"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-2xl bg-black text-white shadow-lg hover:scale-105 transition"
          >
            Facebook
          </a>
          <a
            href="https://www.instagram.com/paran.murmu1"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 transition"
          >
            Instagram
          </a>
          <a
            href="https://www.threads.net"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 transition"
          >
            Threads
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-bold mb-6">About Me</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              I am Paran Murmu — an actor, artist, entrepreneur, and digital
              creator. Passionate about creativity, storytelling, and building a
              powerful digital identity. I create impactful social media
              content, cinematic visuals, and modern digital experiences.
            </p>
          </div>

          <div className="bg-gray-50 rounded-3xl p-8 shadow-xl">
            <h4 className="text-2xl font-semibold mb-4">Skills</h4>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white rounded-full shadow text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-14">Portfolio</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <img
                  src="/headshot-on-white.jpg"
                  alt={`Portfolio project ${item}`}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-semibold">
                    Creative Project {item}
                  </h4>
                  <p className="text-gray-500 mt-2 text-sm">
                    Cinematic social media branding and modern creator visuals.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section
        id="social"
        className="max-w-5xl mx-auto py-24 px-6 text-center"
      >
        <h3 className="text-4xl font-bold mb-8">Connect With Me</h3>
        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-2xl bg-black text-white hover:scale-105 transition shadow-xl"
            >
              {name}
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-black text-white py-20 px-6 text-center"
      >
        <h3 className="text-4xl font-bold mb-4">Let's Work Together</h3>
        <p className="text-gray-300 max-w-xl mx-auto mb-8">
          Available for collaborations, acting projects, digital promotions, and
          creative partnerships.
        </p>
        <a
          href="mailto:contact@paranmurmu.com"
          className="inline-block px-8 py-4 bg-white text-black rounded-2xl font-semibold hover:scale-105 transition shadow-xl"
        >
          Contact Me
        </a>
      </section>
    </div>
  )
}
