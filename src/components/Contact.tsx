
import { motion } from 'framer-motion'
import {
  Mail,
  ArrowUpRight,
  Send,
  Download,
} from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'keneeshayehaly@gmail.com',
    href: 'mailto:keneeshayehaly@gmail.com',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: null,
    label: 'GitHub',
    value: 'Keneesha-Perera',
    href: 'https://github.com/Keneesha-Perera',
    color: 'from-gray-500 to-slate-700',
  },
  {
    icon: null,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/keneesha-perera-14104b268',
    color: 'from-blue-500 to-cyan-500',
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#171525] px-6 py-24"
    >
      <div className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-pink-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              Great
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            I'm always interested in connecting with people, exploring
            opportunities, and working on exciting ideas. Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-12"
        >
          <div className="mb-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/20">
              <Send size={28} className="text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Have an opportunity in mind?
            </h3>

            <p className="mt-3 text-gray-400">
              I'd love to hear from you.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {contactLinks.map((link) => {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={link.label === 'Email' ? undefined : 'noreferrer'}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.06]"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${link.color}`}
                  >
                    {link.label === 'GitHub' ? (
                        <span className="text-sm font-bold text-white">GH</span>
                        ) : link.label === 'LinkedIn' ? (
                        <span className="text-sm font-bold text-white">in</span>
                        ) : (
                        <Mail size={21} className="text-white" />
                        )}
                    </div>

                  <p className="text-sm text-gray-400">{link.label}</p>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-white">
                      {link.value}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-gray-500 transition-colors group-hover:text-purple-400"
                    />
                  </div>
                </a>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:keneeshayehaly@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-500/20 transition-all hover:scale-105"
            >
              <Mail size={18} />
              Say Hello
            </a>

            <a
              href="/Keneesha-Perera-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition-all hover:border-purple-400/50 hover:bg-white/5"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
