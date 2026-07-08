import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, Trophy } from 'lucide-react'

const education = [
    {
        degree: "Master of Computer Applications (MCA)",
        institution: "Bhartiya Vidya Bhavan Sardar Patel Institute of Technology, Andheri West",
        score: "CGPA: 7.83",
        icon: <GraduationCap className="text-accent" size={32} />
    },
    {
        degree: "Bachelor of Computer Applications (Data Science)",
        institution: "Chhatrapati Shivaji Maharaj University, Navi Mumbai",
        score: "CGPA: 8.81",
        icon: <GraduationCap className="text-accent" size={32} />
    }
]

const certifications = [
    "Cloud Computing (TCS iON)",
    "Information Security (TCS iON)",
    "Data Mining (TCS iON)",
    "Full Stack Web Development (Udemy)"
]

const achievements = [
    "State-level athlete in 200m sprint.",
    "Represented the zone in Athletics, Basketball, and Martial Arts.",
    "Event Head of Women in Engineering (WIE IEEE), leading technical events and workshops."
]

const Education = () => {
    return (
        <section id="education" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">Background</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold">Education & <span className="text-gradient">Achievements</span></h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Education Column */}
                    <div>
                        <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                            <GraduationCap className="text-accent" /> Academics
                        </h3>
                        <div className="space-y-6">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="glass p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors"
                                >
                                    <div className="flex gap-4">
                                        <div className="mt-1">{edu.icon}</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white mb-2">{edu.degree}</h4>
                                            <p className="text-gray-400 mb-2">{edu.institution}</p>
                                            <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-mono font-medium">
                                                {edu.score}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certs & Achievements Column */}
                    <div className="flex flex-col gap-12">
                        <div>
                            <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                                <Award className="text-accent" /> Certifications
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {certifications.map((cert, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="glass p-4 rounded-xl flex items-center gap-3"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                                        <span className="text-sm text-gray-300 font-medium">{cert}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                                <Trophy className="text-accent" /> Achievements
                            </h3>
                            <div className="space-y-4">
                                {achievements.map((achievement, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="glass p-5 rounded-xl border-l-4 border-l-accent"
                                    >
                                        <p className="text-gray-300 text-sm leading-relaxed">{achievement}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Education
