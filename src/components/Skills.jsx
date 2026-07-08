import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, BrainCircuit, Globe2, DatabaseZap, Cpu, Lightbulb } from 'lucide-react'

const categories = [
    {
        id: 'languages',
        label: 'Languages',
        icon: <Code2 size={16} />,
        techs: [
            { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
            { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
            { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
            { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
            { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
        ]
    },
    {
        id: 'aiml',
        label: 'AI & ML',
        icon: <BrainCircuit size={16} />,
        techs: [
            { name: 'Machine Learning', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
            { name: 'Deep Learning', logo: 'https://cdn.simpleicons.org/nvidia/76B900' },
            { name: 'Generative AI', logo: 'https://cdn.simpleicons.org/googlegemini/8E75B2' },
            { name: 'RAG', logo: 'https://cdn.simpleicons.org/elasticsearch/00BFB3' },
            { name: 'Agentic AI', logo: 'https://cdn.simpleicons.org/openai/ffffff' },
            { name: 'AI Agents', logo: 'https://cdn.simpleicons.org/probot/00B0D8' },
            { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
            { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
            { name: 'Scikit-Learn', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
            { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
            { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
            { name: 'OpenAI', logo: 'https://cdn.simpleicons.org/openai/00E5FF' },
            { name: 'Hugging Face', logo: 'https://cdn.simpleicons.org/huggingface/FFD21E' },
        ]
    },
    {
        id: 'webdev',
        label: 'Web Dev',
        icon: <Globe2 size={16} />,
        techs: [
            { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
            { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
            { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
            { name: 'Tailwind CSS', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
            { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
            { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        ]
    },
    {
        id: 'databases',
        label: 'Databases',
        icon: <DatabaseZap size={16} />,
        techs: [
            { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
            { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
            { name: 'Neo4j', logo: 'https://cdn.simpleicons.org/neo4j/008CC1' },
            { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
        ]
    },
    {
        id: 'tools',
        label: 'Tools',
        icon: <Cpu size={16} />,
        techs: [
            { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
            { name: 'GitHub', logo: 'https://cdn.simpleicons.org/github/ffffff' },
            { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
            { name: 'Postman', logo: 'https://cdn.simpleicons.org/postman/FF6C37' },
            { name: 'Streamlit', logo: 'https://cdn.simpleicons.org/streamlit/FF4B4B' },
            { name: 'Vercel', logo: 'https://cdn.simpleicons.org/vercel/ffffff' },
            { name: 'IntelliJ IDEA', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg' },
        ]
    },
    {
        id: 'concepts',
        label: 'Core Concepts',
        icon: <Lightbulb size={16} />,
        techs: [
            { name: 'JWT Auth', logo: 'https://cdn.simpleicons.org/jsonwebtokens/FB015B' },
            { name: 'Microservices', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
            { name: 'UI/UX Design', logo: 'https://cdn.simpleicons.org/figma/F24E1E' },
            { name: 'REST APIs', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
            { name: 'System Design', logo: 'https://cdn.simpleicons.org/drawio/F08705' },
        ]
    }
]

const TechCard = ({ tech, index }) => {
    const [imgError, setImgError] = React.useState(false)
    const initials = tech.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    const colors = ['#00E5FF', '#7C3AED', '#00BFFF', '#F59E0B', '#10B981', '#F43F5E', '#8B5CF6', '#06B6D4']
    const color = colors[tech.name.length % colors.length]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/10 hover:border-[#7C3AED]/50 hover:shadow-[0_0_25px_rgba(124,58,237,0.2)] transition-all duration-300 cursor-default aspect-square"
        >
            {/* Glow on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#7C3AED]/10 to-[#00E5FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Icon background badge */}
            <div className="relative w-16 h-16 rounded-xl bg-white/8 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {!imgError ? (
                    <img
                        src={tech.logo}
                        alt={tech.name}
                        className="w-10 h-10 object-contain drop-shadow-lg"
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <span
                        className="text-lg font-bold font-display"
                        style={{ color, textShadow: `0 0 12px ${color}` }}
                    >
                        {initials}
                    </span>
                )}
            </div>

            {/* Tech Name */}
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center leading-tight">
                {tech.name}
            </span>
        </motion.div>
    )
}

const Skills = () => {
    const [activeTab, setActiveTab] = useState('languages')

    const activeCategory = categories.find(c => c.id === activeTab)

    return (
        <section id="skills" className="py-28 relative overflow-hidden bg-[#050505]">
            {/* Ambient glows */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[#7C3AED]/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#00E5FF]/8 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-14">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#00BFFF] mb-4"
                    >
                        Skills &amp; Technologies
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        Technologies I've been working with to build amazing products
                    </motion.p>
                </div>

                {/* Tab Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                activeTab === cat.id
                                    ? 'bg-[#7C3AED] border-[#7C3AED] text-white shadow-[0_0_20px_rgba(124,58,237,0.5)]'
                                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/8'
                            }`}
                        >
                            {cat.icon}
                            {cat.label}
                        </button>
                    ))}
                </motion.div>

                {/* Tech Grid */}
                <div className="relative rounded-3xl bg-white/3 border border-white/8 p-8 md:p-10 backdrop-blur-sm min-h-[320px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4"
                        >
                            {activeCategory.techs.map((tech, index) => (
                                <TechCard key={tech.name} tech={tech} index={index} />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}

export default Skills
