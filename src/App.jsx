import React, { Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scene from './components/Scene'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
// import VoiceAssistant from './components/VoiceAssistant'

function App() {
  return (
    <div className="relative">
      <Navbar />

      <main>
        <Hero />

        {/* About placeholder or small section */}
        <section id="about" className="py-24">
          <div className="container mx-auto px-6">
            <div className="glass p-12 rounded-3xl relative overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">About Me</span>
                  <h2 className="text-4xl font-display font-bold mb-6">Fusing <span className="text-gradient">Logic</span> with Creativity.</h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    I am an MCA graduate with a strong interest in Artificial Intelligence, Machine Learning, and Full Stack Development. I have experience building AI-powered applications, recommendation systems, and web applications using React, FastAPI, Python, and modern AI technologies.
                  </p>
                  <p className="text-gray-400 mb-8 leading-relaxed">
                    I enjoy solving real-world problems through technology and continuously learning new technologies to stay at the cutting edge.
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <div className="text-accent text-2xl font-bold">10+</div>
                        <div className="text-xs text-gray-500 uppercase">Projects Built</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <div className="text-accent text-2xl font-bold">8+</div>
                        <div className="text-xs text-gray-500 uppercase">Tech Stacks</div>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <div className="text-accent text-2xl font-bold">3+</div>
                        <div className="text-xs text-gray-500 uppercase">AI Models</div>
                    </div>
                  </div>
                </div>
                <div className="relative aspect-square glass rounded-2xl flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-accent/5 animate-pulse"></div>
                  <img src="/profile.jpg" alt="Disha Phonde" className="relative z-10 w-full h-full object-cover object-top" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-center bg-gradient-to-t from-black/80 to-transparent z-20">
                    <span className="text-sm font-mono text-accent block mt-4">Software Engineer // AI Enthusiast</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Experience />
        <Education />
        <Projects />
        <Skills />

        <footer id="contact" className="py-24 border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-12">Let's build something <span className="text-gradient">Legendary.</span></h2>
            <div className="flex flex-wrap justify-center gap-8 mb-16">
              <a href="mailto:phondedisha@gmail.com" className="text-2xl hover:text-accent transition-colors">phondedisha@gmail.com</a>
              <div className="flex gap-6 items-center">
                <a href="https://www.linkedin.com/in/disha-phonde-24108531b" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors underline decoration-accent/30 underline-offset-4">LinkedIn</a>
                <a href="https://github.com/dishaphonde" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors underline decoration-accent/30 underline-offset-4">GitHub</a>
              </div>
            </div>
            <p className="text-gray-600 text-sm">© 2026 Disha Phonde. Built with React & Tailwind</p>
          </div>
        </footer>
      </main>

      {/* 3D Background */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* Background Gradient Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-dark/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* <VoiceAssistant /> */}
    </div>
  )
}

export default App
