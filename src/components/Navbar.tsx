
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-[#171525]/85 backdrop-blur-xl
      border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4
        flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold tracking-tight">
          Keneesha<span className="text-purple-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-300
                hover:text-purple-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social links and contact */}
        <div className="hidden lg:flex items-center gap-4">

          <a
            href="https://github.com/Keneesha-Perera"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-300 hover:text-purple-400 transition"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/keneesha-perera-14104b268"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-300 hover:text-pink-400 transition"
          >
            LinkedIn ↗
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 px-4 py-2.5
              rounded-full bg-gradient-to-r
              from-purple-600 to-pink-500
              text-white text-sm font-medium
              hover:scale-105 transition-transform whitespace-nowrap"
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Tablet and Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Tablet and Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden px-6 pb-6
          flex flex-col gap-5 border-t border-white/10 pt-5">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-purple-400 transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-pink-400 font-medium"
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <div className="flex gap-6 pt-2 border-t border-white/10">
            <a
              href="https://github.com/Keneesha-Perera"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-purple-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/keneesha-perera-14104b268"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-300 hover:text-pink-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
