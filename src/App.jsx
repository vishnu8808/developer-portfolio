
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { profile, skills } from './data/portfolioData'
import { Mail, MapPin, ExternalLink } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-[#090b10] text-white">
      <Navbar />

      <main>
        <Hero />

        {/* About */}
        <section id="about" className="section">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div>
              <p className="gold tracking-[3px] text-sm">ABOUT ME</p>
              <h2 className="mt-4 text-4xl font-bold">
                Turning Ideas Into <span className="gold">Digital Solutions</span>
              </h2>
            </div>

            <div className="leading-8 text-gray-400">
              I am a Full Stack Developer with over 8 years of
              experience building web applications, enterprise
              software, ERP and HRMS solutions.

              <p className="mt-5">
                My experience includes backend architecture,
                database design, REST API development,
                frontend development and system integrations.
                I enjoy creating reliable and scalable software
                that solves real business problems.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section bg-[#0e1118]">
          <div className="mx-auto max-w-7xl">
            <p className="gold text-sm tracking-[3px]">MY EXPERTISE</p>
            <h2 className="mt-3 text-4xl font-bold">
              Technical <span className="gold">Skills</span>
            </h2>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {skills.map(skill => (
                <div key={skill}
                  className="rounded-xl border border-white/10 bg-[#151923] p-5 text-center font-medium transition hover:border-[#d6ae65] hover:text-[#d6ae65]">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <Projects />

        {/* Experience */}
        <section id="experience" className="section">
          <div className="mx-auto max-w-7xl">
            <p className="gold text-sm tracking-[3px]">MY JOURNEY</p>
            <h2 className="mt-3 text-4xl font-bold">
              Professional <span className="gold">Experience</span>
            </h2>

            <div className="mt-10 max-w-3xl border-l-2 border-[#d6ae65]/40 pl-7">
              <h3 className="text-xl font-bold">Full Stack Software Development</h3>
              <p className="mt-2 gold">8+ Years of Experience</p>
              <p className="mt-4 leading-8 text-gray-400">
                Developing and maintaining enterprise applications,
                HRMS platforms, ERP systems, APIs, database-driven
                applications and business management solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section bg-[#0e1118]">
          <div className="mx-auto max-w-4xl text-center">
            <p className="gold text-sm tracking-[3px]">GET IN TOUCH</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Have a Project in <span className="gold">Mind?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-400">
              Looking for a developer for your next project?
              Let's connect and build something amazing together.
            </p>

            <a href={`mailto:${profile.email}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d6ae65] px-8 py-4 font-semibold text-black hover:bg-[#efc77d]">
              <Mail size={18} /> Contact Me
            </a>

            <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <MapPin size={16} /> {profile.location}
              </span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#d6ae65]">
                <ExternalLink  size={16} /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#d6ae65]">
                <ExternalLink  size={16} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  )
}

export default App
