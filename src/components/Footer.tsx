
import { ArrowUp, Heart } from 'lucide-react'

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#12111f] px-6 py-12">
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-bold text-white">
              Keneesha<span className="text-purple-400">.</span>
            </a>

            <p className="mt-2 text-sm text-gray-400">
              Graduate Software Engineer
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-gray-400 transition-colors hover:text-purple-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Keneesha-Perera"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-purple-400/50 hover:text-purple-400"
            >
              <span className="text-sm font-bold">GH</span>
            </a>

            <a
              href="https://www.linkedin.com/in/keneesha-perera-14104b268"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-purple-400/50 hover:text-purple-400"
            >
              <span className="text-xs font-bold">in</span>
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white transition-transform hover:-translate-y-1"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="flex flex-wrap items-center justify-center gap-1 text-sm text-gray-500">
            © {new Date().getFullYear()} Keneesha Perera. Made with
            <Heart size={14} className="mx-1 fill-pink-500 text-pink-500" />
            and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
