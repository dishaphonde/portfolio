import React from 'react'
import { motion } from 'framer-motion'
import { Cpu, Zap, Code } from 'lucide-react'

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 flex justify-center"
                >
                    <span className="px-4 py-1.5 rounded-full glass text-accent text-sm font-medium flex items-center gap-2">
                        <Cpu size={16} className="animate-pulse" />
                        Software Engineer | AI/ML Engineer | Full Stack Developer
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight"
                >
                    Building the <span className="text-gradient">Future</span> <br />
                    with Code & Intelligence.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
                >
                    I am an MCA graduate passionate about solving real-world problems through technology, 
                    building AI-powered platforms, recommendation engines, and modern full-stack web applications.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a href="#projects" className="px-8 py-4 bg-accent text-black font-bold rounded-lg hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 group">
                        <Zap size={20} className="fill-current" />
                        View My Work
                    </a>
                    <a href="#contact" className="px-8 py-4 glass text-white font-bold rounded-lg hover:border-accent transition-all transform hover:scale-105 flex items-center gap-2">
                        <Code size={20} />
                        Connect
                    </a>
                </motion.div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
                    <div className="w-1 h-3 bg-white rounded-full"></div>
                </div>
            </div>
        </section>
    )
}

export default Hero
