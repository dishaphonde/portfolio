import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Layers } from 'lucide-react'

const projects = [
    {
        title: "FinSight – AI Financial Advisor",
        description: "AI-powered financial recommendation system with an interactive chatbot for financial assistance, dynamic dashboards, and visualizations.",
        tags: ["Python", "XGBoost", "Random Forest", "SHAP", "Streamlit"],
        link: "#"
    },
    {
        title: "CareerPilot – AI Career Assistant",
        description: "Intelligent job matching system with resume analysis, skill extraction, and an AI chatbot for interview prep with personalized feedback.",
        tags: ["Python", "FastAPI", "React", "Gen AI", "RAG"],
        link: "#"
    },
    {
        title: "Bridge Connect – AI Matchmaking",
        description: "Tinder-like business networking platform with a hybrid recommendation engine using AI and graph-based recommendations.",
        tags: ["React", "FastAPI", "Neo4j", "Machine Learning"],
        link: "#"
    },
    {
        title: "Weather Chatbot – AI Agent",
        description: "AI-powered weather assistant that provides real-time weather forecasts and answers weather-related queries using natural language processing and external weather APIs.",
        tags: ["Python", "FastAPI", "React", "LangChain", "OpenWeather API", "Generative AI"],
        link: "#"
    },
    {
        title: "Digital Marketing Agency Website",
        description: "Modern responsive website for a digital marketing agency featuring service showcases, lead generation, contact forms, and SEO-optimized design.",
        tags: ["React", "JavaScript", "Tailwind CSS", "Node.js", "EmailJS", "Vercel"],
        link: "https://ksdigital-ecru.vercel.app/",
        github: "https://github.com/dishaphonde/ksdigital"
    }
]

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative glass p-6 rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-500"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <Layers size={80} />
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                        <Layers size={24} />
                    </div>
                    <div className="flex gap-4">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                        )}
                        {project.link && project.link !== "#" && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <ExternalLink size={20} />
                            </a>
                        )}
                    </div>
                </div>

                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Hover state gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </motion.div>
    )
}

const Projects = () => {
    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <div>
                        <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">My Work</span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold">Featured <span className="text-gradient">Projects</span></h2>
                    </div>
                    <p className="max-w-md text-gray-400 text-sm md:text-base leading-relaxed">
                        A selection of my best work in full stack development and generative AI integration.
                    </p>
                </div>

                <div className="flex flex-col gap-8">
                    {/* First Row: 3 cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.slice(0, 3).map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index} />
                        ))}
                    </div>
                    {/* Second Row: 2 cards centered */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:max-w-4xl mx-auto gap-8 w-full">
                        {projects.slice(3).map((project, index) => (
                            <ProjectCard key={project.title} project={project} index={index + 3} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects
