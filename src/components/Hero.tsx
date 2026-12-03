
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden
      bg-[#171525] flex items-center"
    >
      {/* Background decorations */}
      <div className="absolute top-20 -left-32 w-96 h-96
        bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-10 right-0 w-96 h-96
        bg-pink-500/20 rounded-full blur-[120px]" />

      <div className="absolute top-40 right-20 w-72 h-72
        bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto
        px-6 w-full pt-28 pb-20">

        <div className="grid md:grid-cols-2 gap-12
          items-center">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="inline-flex items-center gap-2
              px-4 py-2 rounded-full border border-purple-400/30
              bg-purple-500/10 text-purple-300 text-sm mb-8">
              <Sparkles size={16} />
              Welcome to my portfolio
            </div>

            <p className="text-gray-300 text-lg mb-3">
              Hello, I'm
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl
              font-bold tracking-tight leading-tight">
              Keneesha
              <span className="block bg-gradient-to-r
                from-purple-400 via-pink-400 to-orange-300
                bg-clip-text text-transparent">
                Perera.
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl
              text-gray-200 font-medium mt-6">
              Graduate Software Engineer
            </h2>

            <p className="text-gray-400 text-base
              leading-relaxed max-w-lg mt-6">
              Passionate about building meaningful digital
              experiences through software development,
              creative problem-solving and exploring
              artificial intelligence.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <a
                href="#projects"
                className="inline-flex items-center gap-2
                  px-7 py-3.5 rounded-full
                  bg-gradient-to-r from-purple-600 to-pink-500
                  text-white font-medium shadow-lg
                  shadow-purple-500/20
                  hover:scale-105 transition-transform"
              >
                View My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2
                  px-7 py-3.5 rounded-full
                  border border-white/20 text-white
                  hover:bg-white/10 transition"
              >
                Get In Touch
              </a>

            </div>

            <div className="flex items-center gap-5 mt-12">
            <span className="text-sm text-gray-500">
                Explore my work
            </span>

            <motion.a
                href="#about"
                animate={{ y: [0, 7, 0] }}
                transition={{
                duration: 1.5,
                repeat: Infinity,
                }}
                className="text-purple-400 cursor-pointer"
                aria-label="Scroll to About section"
            >
                <ArrowDown size={20} />
            </motion.a>
            </div>

          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute w-72 h-72 md:w-96 md:h-96
                rounded-full border border-dashed
                border-purple-400/30"
            />

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-64 h-64 md:w-80 md:h-80
                rounded-[3rem] rotate-6
                bg-gradient-to-br from-purple-500
                via-pink-500 to-orange-400
                p-1 shadow-2xl shadow-purple-500/20"
            >
              <div className="w-full h-full rounded-[2.8rem]
                bg-[#201C35] -rotate-6
                flex flex-col items-center justify-center
                gap-4">

                <p className="text-white text-xs">
  Image path: {import.meta.env.BASE_URL}profile.webp
</p>
                <img
                src={`${import.meta.env.BASE_URL}profile.webp`}
                alt="Keneesha Perera"
                className="h-36 w-36 md:h-44 md:w-44 rounded-full object-cover object-center border-4 border-white/20 shadow-xl"
                />

                <h3 className="text-2xl font-bold text-white">
                  Hello, World!
                </h3>

                <p className="text-purple-300 text-sm">
                  Building • Learning • Creating
                </p>

                <div className="flex gap-2 mt-2">
                  <span className="w-3 h-3 rounded-full bg-purple-400" />
                  <span className="w-3 h-3 rounded-full bg-pink-400" />
                  <span className="w-3 h-3 rounded-full bg-orange-300" />
                </div>

              </div>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-2 right-0 md:right-5
                bg-[#29243F] border border-purple-400/30
                rounded-xl px-4 py-3 shadow-xl"
            >
              <span className="text-sm text-purple-300">
                ✨ Creative Thinker
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
              className="absolute bottom-2 left-0 md:left-0
                bg-[#29243F] border border-pink-400/30
                rounded-xl px-4 py-3 shadow-xl"
            >
              <span className="text-sm text-pink-300">
                💻 Software Developer
              </span>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
