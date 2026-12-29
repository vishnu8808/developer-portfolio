
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#090b10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#home" className="text-2xl font-bold tracking-wider">
          VN<span className="gold">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map(([name, href]) => (
            <a key={name} href={href}
              className="text-sm text-gray-300 transition hover:text-[#d6ae65]">
              {name}
            </a>
          ))}
          <a href="#contact"
            className="rounded-full border border-[#d6ae65] px-5 py-2 text-sm text-[#d6ae65] hover:bg-[#d6ae65] hover:text-black">
            Hire Me
          </a>
        </div>

        <button className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#10131b] px-6 py-6 md:hidden">
          {links.map(([name, href]) => (
            <a key={name} href={href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-[#d6ae65]">
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
