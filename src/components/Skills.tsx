
import { motion } from 'framer-motion'
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  Brain,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-purple-500 to-pink-500',
    skills: ['Java', 'Python', 'C', 'Kotlin'],
  },
  {
    title: 'Frontend Development',
    icon: Monitor,
    color: 'from-pink-500 to-orange-400',
    skills: ['React', 'Vue.js', 'HTML', 'CSS', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    color: 'from-cyan-500 to-blue-500',
    skills: ['Python', 'Django REST Framework', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-emerald-400 to-cyan-500',
    skills: ['MySQL', 'PostgreSQL', 'Firebase'],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-orange-400 to-yellow-500',
    skills: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'Figma'],
  },
  {
    title: 'Interests',
    icon: Brain,
    color: 'from-violet-500 to-indigo-500',
    skills: ['Artificial Intelligence', 'Problem Solving', 'Continuous Learning'],
  },
]

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#171525] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            What I work with
          </p>
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">Technical Skills</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Technologies and tools I have worked with through my academic projects
            and software development experience.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-purple-400/40 hover:bg-white/[0.07]"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${group.color}`}>
                  <Icon size={23} className="text-white" />
                </div>

                <h3 className="mb-5 text-lg font-semibold text-white">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
