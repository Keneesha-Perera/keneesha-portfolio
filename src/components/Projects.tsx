
import { motion } from 'framer-motion'
import {
  Code2,
  Smartphone,
  Plane,
  Database,
  Monitor,
  BrainCircuit,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Java Extensible Maze Game Engine',
    category: 'Software Engineering',
    description:
      'Developed a modular 2D maze game engine in Java using a plugin-based architecture, reflection-based dynamic plugin loading and event-driven APIs. Implemented custom scripting and DSL functionality, internationalisation, and game plugins including Teleport, Reveal and Prize.',
    technologies: [
      'Java',
      'Gradle',
      'Jython',
      'ANTLR / JavaCC',
      'Reflection',
      'PMD',
    ],
    icon: Code2,
    preview: 'maze',
    gradient: 'from-purple-500 to-pink-500',
    githubLink:
      'https://github.com/Keneesha-Perera/java-extensible-maze-game-engine',
    liveLink: '',
  },
  {
    number: '02',
    title: 'Air Traffic Simulation System',
    category: 'Multithreaded Java Application',
    description:
      'Developed a multithreaded Java application to simulate real-time aircraft movement between airports. Implemented ExecutorService, BlockingQueue and thread-safe resource management to handle concurrent flight operations and prevent race conditions. Built a graphical interface to visualise aircraft movements in real time.',
    technologies: [
      'Java',
      'Multithreading',
      'ExecutorService',
      'BlockingQueue',
      'JavaFX / Swing',
    ],
    icon: Plane,
    preview: 'flight',
    gradient: 'from-cyan-500 to-blue-500',
    githubLink:
      'https://github.com/Keneesha-Perera/air-traffic-simulation-system',
    liveLink: '',
  },
  {
    number: '03',
    title: 'Mobile Calorie Management Application',
    category: 'Android Application',
    description:
      'Developed an Android application for meal logging and calorie tracking using external REST APIs. Integrated Firebase Cloud Storage to upload food images, retrieve download URLs and associate them with meal records. Implemented food logging, calorie tracking and daily nutrition summaries.',
    technologies: [
      'Java',
      'Android Studio',
      'REST APIs',
      'Firebase',
    ],
    icon: Smartphone,
    preview: 'calorie',
    gradient: 'from-orange-400 to-pink-500',
    githubLink:
      'https://github.com/Keneesha-Perera/Calorie-Management-Mobile-Application-',
    liveLink: '',
  },
  {
    number: '04',
    title: 'Medical Student Database System',
    category: 'Full-Stack Capstone Project',
    description:
      'Developed a full-stack web application to manage and analyse medical student records. Contributed to secure user authentication, advanced filtering, backend database operations, REST API integration and testing. Collaborated using Agile project management practices.',
    technologies: [
      'Vue.js',
      'Python',
      'Django REST Framework',
      'SQL',
      'Jira',
      'Bitbucket',
      'MoSCoW',
    ],
    icon: Database,
    preview: 'medical',
    gradient: 'from-emerald-400 to-cyan-500',
    githubLink: '',
    liveLink: '',
  },
  {
    number: '05',
    title: 'Teleprompter',
    category: 'Web Application',
    description:
      'Built a mobile-first teleprompter application that helps users read scripts while recording videos, presenting or delivering speeches. Includes adjustable scrolling speed and text size, mirror mode, a reading guide, play and pause controls, and full-screen support.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'LocalStorage',
    ],
    icon: Monitor,
    preview: 'teleprompter',
    gradient: 'from-violet-500 to-indigo-500',
    githubLink:
      'https://github.com/freeappstore-online/teleprompter',
    liveLink: 'https://teleprompter.freeappstore.online',
  },
  {
    number: '06',
    title: 'Pathfolio',
    category: 'AI-Powered Full-Stack Application',
    description:
      'Built an AI-powered career portfolio tracker that helps developers manage skills and projects, visualise their growth and assess readiness for a target role. Features secure JWT authentication, skill and project management, interactive charts, a searchable public directory and an AI Skill Gap Analyzer powered by Groq and Llama 3.3.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Groq AI',
    ],
    icon: BrainCircuit,
    preview: 'pathfolio',
    gradient: 'from-fuchsia-500 to-violet-600',
    githubLink:
      'https://github.com/Keneesha-Perera/pathfolio',
    liveLink: '',
  },
]

function ProjectVisual({
  type,
  gradient,
}: {
  type: string
  gradient: string
}) {
  return (
    <div
      className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} p-5`}
    >
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-black/10 blur-2xl" />

      <div className="relative w-full max-w-sm">
        {type === 'maze' && (
          <div className="mx-auto max-w-[270px] rounded-2xl border border-white/20 bg-[#171525]/90 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">MAZE ENGINE</span>
              <span className="rounded-full bg-purple-400/20 px-2 py-1 text-[9px] text-purple-200">
                LEVEL 01
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: 24 }, (_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-sm ${
                    [0, 1, 4, 7, 8, 11, 14, 16, 19, 22].includes(i)
                      ? 'bg-purple-400/80'
                      : [5, 10, 15, 20].includes(i)
                        ? 'bg-pink-400'
                        : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-[9px] text-gray-300">
              <span>PLUGIN SYSTEM</span>
              <span className="text-pink-300">TELEPORT · REVEAL · PRIZE</span>
            </div>
          </div>
        )}

        {type === 'flight' && (
          <div className="rounded-2xl border border-white/20 bg-[#101d31]/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">AIR TRAFFIC CONTROL</span>
              <span className="flex items-center gap-1 text-[9px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                LIVE SIMULATION
              </span>
            </div>
            <div className="relative flex h-24 items-center justify-around">
              <div className="absolute left-10 right-10 top-1/2 h-px rotate-[-12deg] bg-cyan-300/70" />
              <div className="absolute left-20 right-14 top-1/2 h-px rotate-[16deg] bg-blue-300/60" />
              <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/60 bg-cyan-400/20">
                <Plane size={17} className="text-cyan-200" />
              </div>
              <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/60 bg-blue-400/20">
                <Plane size={17} className="rotate-45 text-blue-200" />
              </div>
              <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/60 bg-emerald-400/20">
                <Plane size={17} className="-rotate-12 text-emerald-200" />
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center">
              {['AIRCRAFT', 'AIRPORTS', 'FLIGHTS'].map((label, i) => (
                <div key={label} className="rounded-lg bg-white/5 p-2">
                  <p className="text-sm font-bold text-white">{[12, 4, 8][i]}</p>
                  <p className="text-[8px] text-gray-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'calorie' && (
          <div className="mx-auto max-w-[245px] rounded-3xl border border-white/30 bg-white/95 p-4 text-gray-800 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold">Daily Nutrition</span>
              <span className="text-[9px] text-gray-400">TODAY</span>
            </div>
            <div className="flex items-center gap-4">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
                style={{
                  background:
                    'conic-gradient(#f97316 0deg 250deg, #fce7d5 250deg 360deg)',
                }}
              >
                <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-lg font-bold">1,450</span>
                  <span className="text-[8px] text-gray-400">KCAL</span>
                </div>
              </div>
              <div className="space-y-2 text-[10px]">
                <p><span className="text-orange-500">●</span> Protein 65g</p>
                <p><span className="text-pink-500">●</span> Carbs 180g</p>
                <p><span className="text-yellow-500">●</span> Fat 45g</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-orange-50 p-2">
              <span className="text-xl">🥗</span>
              <div>
                <p className="text-[10px] font-semibold">Meal tracking</p>
                <p className="text-[8px] text-gray-500">Your daily food log</p>
              </div>
            </div>
          </div>
        )}

        {type === 'medical' && (
          <div className="rounded-2xl border border-white/20 bg-[#102a2a]/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">STUDENT DATABASE</span>
              <Database size={16} className="text-emerald-300" />
            </div>
            <div className="mb-3 grid grid-cols-3 gap-2">
              {[
                ['Students', '248'],
                ['Records', '512'],
                ['Courses', '18'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-white/10 p-2">
                  <p className="text-base font-bold text-white">{value}</p>
                  <p className="text-[8px] text-emerald-200">{label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {['Student records', 'Academic details', 'Placements'].map((label) => (
                <div key={label} className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                  <div className="h-5 w-5 rounded-md bg-emerald-400/20" />
                  <span className="text-[10px] text-gray-200">{label}</span>
                  <span className="ml-auto text-[9px] text-emerald-300">View</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'teleprompter' && (
          <div className="mx-auto max-w-[270px] rounded-2xl border border-white/20 bg-[#171525]/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">TELEPROMPTER</span>
              <span className="rounded-full bg-violet-400/20 px-2 py-1 text-[9px] text-violet-200">
                READY
              </span>
            </div>
            <div className="relative rounded-xl bg-white/[0.07] px-4 py-5">
              <div className="absolute left-0 right-0 top-1/2 border-t border-violet-400/60" />
              <div className="space-y-2 text-center">
                <div className="mx-auto h-1.5 w-4/5 rounded bg-white/20" />
                <div className="mx-auto h-1.5 w-full rounded bg-white/30" />
                <p className="py-1 text-sm font-semibold text-white">
                  Your words, your pace.
                </p>
                <div className="mx-auto h-1.5 w-3/4 rounded bg-white/20" />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[9px] text-gray-300">
              <span>TEXT SIZE 22</span>
              <span>SPEED 120</span>
              <span className="text-violet-300">▶ PLAY</span>
            </div>
          </div>
        )}

        {type === 'pathfolio' && (
          <div className="rounded-2xl border border-white/20 bg-[#19152e]/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">PATHFOLIO</p>
                <p className="text-[9px] text-violet-200">Your developer journey</p>
              </div>
              <BrainCircuit size={22} className="text-fuchsia-300" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[9px] text-gray-300">SKILLS TRACKED</p>
                <p className="mt-1 text-xl font-bold text-white">12</p>
                <div className="mt-2 flex h-7 items-end gap-1">
                  {[35, 55, 45, 75, 60, 90, 70].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-violet-500 to-fuchsia-300"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[9px] text-gray-300">ROLE READINESS</p>
                <p className="mt-1 text-xl font-bold text-white">82%</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400" />
                </div>
                <p className="mt-2 text-[8px] text-emerald-300">AI skill analysis</p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-fuchsia-400/10 p-2">
              <BrainCircuit size={14} className="text-fuchsia-300" />
              <span className="text-[9px] text-fuchsia-100">AI-powered career insights</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="relative bg-[#131221] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-pink-400">
            What I've built
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            A collection of academic and personal projects showcasing my
            experience in software engineering, full-stack development,
            mobile applications and AI-powered solutions.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-purple-400/40"
              >
                <ProjectVisual
                  type={project.preview}
                  gradient={project.gradient}
                />

                <div className="p-7">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">
                      {project.category}
                    </p>
                    <span className="text-xs font-medium text-gray-500">
                      {project.number} / 06
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-bold text-white md:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mb-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {(project.liveLink || project.githubLink) && (
                    <div className="flex flex-wrap gap-5 border-t border-white/10 pt-5">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-purple-400"
                        >
                          Live Demo <ExternalLink size={16} />
                        </a>
                      )}

                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-purple-400"
                        >
                          GitHub <ArrowUpRight size={17} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
