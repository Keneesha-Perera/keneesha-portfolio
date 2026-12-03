
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Award,
  Medal,
  Trophy,
  BookOpen,
} from 'lucide-react'

const achievements = [
  {
    icon: GraduationCap,
    title: 'Graduated with Distinction',
    subtitle: 'Bachelor of Information Technology',
    description:
      'Completed my degree in Software Engineering at Curtin University with Distinction.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Award,
    title: "Dean's List",
    subtitle: '5 Consecutive Semesters',
    description:
      'Recognised for consistent academic excellence across five consecutive semesters.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Medal,
    title: 'Duke of Edinburgh Award',
    subtitle: 'Silver Standard',
    description:
      'Successfully achieved the Silver Standard of the Duke of Edinburgh International Award.',
    color: 'from-orange-400 to-amber-500',
  },
  {
    icon: Trophy,
    title: '21st ICSQCC',
    subtitle: 'International Participation',
    description:
      'Participated in the 21st International Convention on Students’ Quality Control Circles in Bangladesh.',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: BookOpen,
    title: 'National Mathematics Olympiad',
    subtitle: 'Provincial Level – 2016',
    description:
      'Selected to participate in the Sri Lanka National Mathematics Olympiad at provincial level.',
    color: 'from-emerald-400 to-teal-500',
  },
]

function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#171525] px-6 py-24"
    >
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-pink-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Milestones & Recognition
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Achievements &{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              Awards
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            A few milestones that reflect my academic journey, dedication,
            and continuous learning.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon

            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-purple-400/40 hover:bg-white/[0.07]"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${achievement.color} shadow-lg`}
                >
                  <Icon size={27} className="text-white" />
                </div>

                <h3 className="mb-2 text-xl font-bold text-white">
                  {achievement.title}
                </h3>

                <p className="mb-4 text-sm font-semibold text-purple-300">
                  {achievement.subtitle}
                </p>

                <p className="text-sm leading-7 text-gray-400">
                  {achievement.description}
                </p>

                <div
                  className={`mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${achievement.color} transition-all duration-300 group-hover:w-20`}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements
