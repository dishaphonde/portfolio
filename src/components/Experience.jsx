import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

const experiences = [
    {
        title: "Software Engineer Intern",
        company: "FlairMinds Software Pvt. Ltd., Pune",
        period: "Feb 2026 – Jun 2026",
        description: [
            "Developed and integrated frontend components using React.",
            "Collaborated with backend teams, testing, deployment, and maintenance.",
            "Designed and implemented an AI/ML-powered recommendation engine for the Bridge Connect platform.",
            "Worked with Rule-Based Scoring, Collaborative Filtering, Random Forest, XGBoost, SHAP, and Neo4j Graph Recommendations.",
            "Built hybrid recommendation models and optimized recommendation scoring.",
            "Contributed to REST APIs, system architecture, debugging, performance optimization, and technical documentation."
        ]
    },
    {
        title: "Machine Learning Intern",
        company: "TCS iON",
        period: "Nov 2023 – Feb 2024",
        description: [
            "Developed an NLP-based emotion detection system with 85%+ accuracy.",
            "Performed text preprocessing and feature engineering using TF-IDF and Word Embeddings.",
            "Implemented Logistic Regression and Support Vector Machine models.",
            "Performed hyperparameter tuning and model evaluation."
        ]
    }
]

const Experience = () => {
    return (
        <section id="experience" className="py-24 relative overflow-hidden bg-secondary/20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:items-center text-center mb-16 gap-4">
                    <div>
                        <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">Career Path</span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold">Professional <span className="text-gradient">Experience</span></h2>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2"></div>

                    {experiences.map((exp, index) => (
                        <div key={index} className={`relative flex flex-col md:flex-row gap-8 mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            {/* Timeline node */}
                            <div className="absolute left-[-5px] md:left-1/2 top-0 w-3 h-3 bg-accent rounded-full md:-translate-x-1/2 z-10 shadow-[0_0_15px_rgba(var(--color-accent),0.5)]"></div>
                            
                            <div className="hidden md:block w-1/2"></div>
                            
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50, y: 20 }}
                                whileInView={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className="w-full md:w-1/2 pl-8 md:pl-0"
                            >
                                <div className={`glass p-8 rounded-2xl relative ${index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'}`}>
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <Briefcase size={60} />
                                    </div>
                                    <div className="relative z-10">
                                        <span className="text-accent font-mono text-sm block mb-2">{exp.period}</span>
                                        <h3 className="text-2xl font-display font-bold text-white mb-1">{exp.title}</h3>
                                        <h4 className="text-lg text-gray-300 mb-6 font-medium">{exp.company}</h4>
                                        <ul className="space-y-3">
                                            {exp.description.map((item, i) => (
                                                <li key={i} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                                                    <div className="w-1.5 h-1.5 bg-accent/50 rounded-full mt-1.5 shrink-0"></div>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
