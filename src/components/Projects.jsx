
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { projects } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="section bg-[#0e1118]">
      <div className="mx-auto max-w-7xl">
        <p className="gold text-sm tracking-[3px]">MY WORK</p>
        <h2 className="mt-3 text-4xl font-bold">
          Featured <span className="gold">Projects</span>
        </h2>
        <p className="mt-4 max-w-xl text-gray-400">
          Business applications and real-world software solutions
          developed using modern technologies.
        </p>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group rounded-2xl border border-white/10 bg-[#151923] p-7 transition hover:-translate-y-2 hover:border-[#d6ae65]/50">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d6ae65]/10 text-[#d6ae65]">
                <Code2 size={25} />
              </div>

              <p className="mt-7 text-xs uppercase tracking-widest text-[#d6ae65]">
                {project.category}
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                {project.name}
              </h3>

              <p className="mt-4 min-h-28 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span key={tech}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 hidden flex items-center gap-2 text-sm font-semibold text-[#d6ae65]">
                Project Overview <ArrowUpRight size={17} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
