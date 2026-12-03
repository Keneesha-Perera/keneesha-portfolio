
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Award,
  Code2,
  Lightbulb,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'

const achievements = [
  {
    icon: GraduationCap,
    title: 'Bachelor of IT',
    subtitle: 'Software Engineering',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Award,
    title: 'Distinction',
    subtitle: 'Academic Achievement',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Sparkles,
    title: 'Dean’s List',
    subtitle: '5 Consecutive Semesters',
    color: 'from-orange-400 to-amber-500',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    subtitle: 'Frontend & Backend',
    color: 'from-cyan-400 to-blue-500',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 px-6 bg-[#1B192B] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-80 h-80
        bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 font-medium
            uppercase tracking-[0.25em] text-sm mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl
            font-bold text-white">
            A little about{' '}
            <span className="bg-gradient-to-r
              from-purple-400 via-pink-400 to-orange-300
              bg-clip-text text-transparent">
              me.
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2
              text-pink-300 bg-pink-500/10
              border border-pink-400/20
              rounded-full px-4 py-2 text-sm mb-7">
              <Lightbulb size={16} />
              A curious mind with a passion for technology
            </div>

            <h3 className="text-2xl md:text-3xl
              font-semibold text-white leading-relaxed mb-6">
              Turning curiosity into
              <span className="text-purple-400"> creativity</span>
              {' '}and ideas into
              <span className="text-pink-400"> solutions.</span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Keneesha Perera, a Graduate Software Engineer
              with a Bachelor of Information Technology,
              majoring in Software Engineering, from Curtin
              University.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              I enjoy building web applications and exploring
              different areas of software development, from
              designing user-friendly interfaces to developing
              backend functionality and working with databases.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              I'm also interested in Artificial Intelligence
              and enjoy learning about emerging technologies.
              I'm always looking for opportunities to develop
              my skills, take on new challenges and turn ideas
              into practical solutions.
            </p>

            <a
              href="#projects"
              className="inline-flex items-center gap-2
                text-purple-300 hover:text-pink-400
                transition-colors font-medium"
            >
              Explore my projects
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* Achievement cards */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {achievements.map((item) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -7, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#252238] border border-white/5
                    rounded-2xl p-6 hover:border-purple-400/30
                    transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl
                    bg-gradient-to-br ${item.color}
                    flex items-center justify-center mb-6`}>
                    <Icon size={24} className="text-white" />
                  </div>

                  <h4 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm">
                    {item.subtitle}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
