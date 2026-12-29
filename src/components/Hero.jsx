
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <section id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28">

      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d6ae65]/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>

          <p className="mb-6 flex items-center gap-3 text-sm tracking-[3px] text-[#d6ae65]">
            <span className="h-px w-10 bg-[#d6ae65]" />
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            I'm <span className="gold">{profile.name}</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-200 md:text-3xl">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
            I build scalable web applications and powerful business
            solutions with modern technologies. Specializing in ERP,
            HRMS, APIs and full-stack development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects"
              className="flex items-center gap-2 rounded-full bg-[#d6ae65] px-7 py-3 font-semibold text-black transition hover:bg-[#efc77d]">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="/resume.pdf" download
              className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 text-white transition hover:border-[#d6ae65] hover:text-[#d6ae65]">
              Resume <Download size={17} />
            </a>
          </div>

          <div className="mt-14 flex gap-12">
            <div>
              <h3 className="text-3xl font-bold gold">8+</h3>
              <p className="mt-1 text-sm text-gray-500">Years Experience</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold gold">Full Stack</h3>
              <p className="mt-1 text-sm text-gray-500">Development</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-md">

          <div className="absolute -inset-4 rounded-[40px] border border-[#d6ae65]/30 rotate-6" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[35px] border border-white/10 bg-[#171b25]">
            <img
              src="../../public/images/profile.jpeg"
              alt="Vishnu Narayanan - Full Stack Developer"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-8">
              <p className="text-xl font-bold">Vishnu Narayanan</p>
              <p className="mt-1 text-sm gold">Full Stack Developer</p>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-8 rounded-2xl border border-white/10 bg-[#171b25] p-4 shadow-xl">
            <p className="text-sm text-gray-400">Core Expertise</p>
            <p className="mt-1 font-semibold gold">Laravel • React • Node.js</p>
          </div>
        </motion.div>
      </div>

      <a href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-[#d6ae65]">
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  )
}
