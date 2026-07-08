import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2, User, Mail, FileText, MessageSquare } from 'lucide-react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })
    const [status, setStatus] = useState('idle') // idle | sending | success | error
    const [errorMessage, setErrorMessage] = useState('')
    const [fieldErrors, setFieldErrors] = useState({})
    const lastSubmitTime = useRef(0)
    const formRef = useRef(null)

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }

    const validateForm = () => {
        const errors = {}
        if (!formData.name.trim()) errors.name = 'Full name is required'
        if (!formData.email.trim()) {
            errors.email = 'Email address is required'
        } else if (!validateEmail(formData.email)) {
            errors.email = 'Please enter a valid email address'
        }
        if (!formData.subject.trim()) errors.subject = 'Subject is required'
        if (!formData.message.trim()) errors.message = 'Message is required'

        setFieldErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        // Clear field error on change
        if (fieldErrors[name]) {
            setFieldErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        // Anti-spam: prevent multiple submissions within 5 seconds
        const now = Date.now()
        if (now - lastSubmitTime.current < 5000) {
            setErrorMessage('Please wait a few seconds before submitting again.')
            setStatus('error')
            return
        }

        setStatus('sending')
        setErrorMessage('')
        lastSubmitTime.current = now

        try {
            // Check honeypot — bots auto-fill this hidden field, humans don't
            const honeypotField = formRef.current?.querySelector('input[name="botcheck"]')
            if (honeypotField && honeypotField.value) {
                // Bot detected — silently pretend success
                setStatus('success')
                setFormData({ name: '', email: '', subject: '', message: '' })
                return
            }

            const payload = {
                access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
                name: formData.name.trim(),
                email: formData.email.trim(),
                subject: formData.subject.trim(),
                message: formData.message.trim(),
                from_name: 'Portfolio Contact Form',
            }

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(payload),
            })

            const result = await response.json()

            if (result.success) {
                setStatus('success')
                setFormData({ name: '', email: '', subject: '', message: '' })
                setFieldErrors({})
                // Reset status after 6 seconds
                setTimeout(() => setStatus('idle'), 6000)
            } else {
                throw new Error(result.message || 'Something went wrong. Please try again.')
            }
        } catch (err) {
            setStatus('error')
            setErrorMessage(err.message || 'Failed to send message. Please try again later.')
            // Reset error after 6 seconds
            setTimeout(() => setStatus('idle'), 6000)
        }
    }

    const inputFields = [
        {
            name: 'name',
            label: 'Full Name',
            type: 'text',
            placeholder: 'John Doe',
            icon: User,
        },
        {
            name: 'email',
            label: 'Email Address',
            type: 'email',
            placeholder: 'john@example.com',
            icon: Mail,
        },
        {
            name: 'subject',
            label: 'Subject',
            type: 'text',
            placeholder: 'Project Collaboration',
            icon: FileText,
        },
    ]

    return (
        <section id="contact" className="py-24 relative">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-32 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-accent-dark/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">
                        Get In Touch
                    </span>
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                        Let's build something{' '}
                        <span className="text-gradient">Legendary.</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Have a project in mind, a question, or just want to say hello? 
                        Drop me a message and I'll get back to you soon.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-2 flex flex-col justify-center gap-8"
                    >
                        <div className="glass p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-colors group">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                                    <Mail size={22} className="text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-display font-semibold text-white">Email</h3>
                                    <a href="mailto:phondedisha@gmail.com" className="text-sm text-gray-400 hover:text-accent transition-colors">
                                        phondedisha@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-colors group">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                                    <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-display font-semibold text-white">LinkedIn</h3>
                                    <a href="https://www.linkedin.com/in/disha-phonde-24108531b" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-accent transition-colors">
                                        Disha Phonde
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-white/5 hover:border-accent/20 transition-colors group">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                                    <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-display font-semibold text-white">GitHub</h3>
                                    <a href="https://github.com/dishaphonde" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-accent transition-colors">
                                        dishaphonde
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="lg:col-span-3"
                    >
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            className="glass p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden"
                        >
                            {/* Decorative corner glow */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/10 rounded-full blur-[60px] pointer-events-none" />
                            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent-dark/10 rounded-full blur-[60px] pointer-events-none" />

                            {/* Honeypot anti-spam field — invisible to humans, bots auto-fill it */}
                            <input
                                type="text"
                                name="botcheck"
                                className="hidden"
                                style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                                tabIndex={-1}
                                autoComplete="off"
                            />

                            <div className="relative z-10 space-y-6">
                                {/* Input Fields */}
                                {inputFields.map((field) => {
                                    const Icon = field.icon
                                    return (
                                        <div key={field.name}>
                                            <label
                                                htmlFor={`contact-${field.name}`}
                                                className="block text-sm font-medium text-gray-300 mb-2 font-mono uppercase tracking-wider"
                                            >
                                                {field.label}
                                            </label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-accent transition-colors">
                                                    <Icon size={18} />
                                                </div>
                                                <input
                                                    id={`contact-${field.name}`}
                                                    type={field.type}
                                                    name={field.name}
                                                    value={formData[field.name]}
                                                    onChange={handleChange}
                                                    placeholder={field.placeholder}
                                                    required
                                                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-gray-600 outline-none
                                                        ${fieldErrors[field.name]
                                                            ? 'border-red-500/50 focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                                                            : 'border-white/10 focus:border-accent focus:shadow-[0_0_20px_rgba(0,242,255,0.15)]'
                                                        }
                                                        hover:border-accent/30
                                                    `}
                                                />
                                            </div>
                                            <AnimatePresence>
                                                {fieldErrors[field.name] && (
                                                    <motion.p
                                                        initial={{ opacity: 0, y: -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -5 }}
                                                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                                                    >
                                                        <AlertCircle size={12} />
                                                        {fieldErrors[field.name]}
                                                    </motion.p>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )
                                })}

                                {/* Message Textarea */}
                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="block text-sm font-medium text-gray-300 mb-2 font-mono uppercase tracking-wider"
                                    >
                                        Message
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-4 text-gray-500 group-focus-within:text-accent transition-colors">
                                            <MessageSquare size={18} />
                                        </div>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your project or idea..."
                                            required
                                            rows={5}
                                            className={`w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/[0.03] border transition-all duration-300 text-white placeholder-gray-600 outline-none resize-none
                                                ${fieldErrors.message
                                                    ? 'border-red-500/50 focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                                                    : 'border-white/10 focus:border-accent focus:shadow-[0_0_20px_rgba(0,242,255,0.15)]'
                                                }
                                                hover:border-accent/30
                                            `}
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {fieldErrors.message && (
                                            <motion.p
                                                initial={{ opacity: 0, y: -5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -5 }}
                                                className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                                            >
                                                <AlertCircle size={12} />
                                                {fieldErrors.message}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                                    whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                                    className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden group
                                        ${status === 'sending'
                                            ? 'bg-accent/20 text-accent cursor-not-allowed'
                                            : 'bg-accent text-black hover:shadow-[0_0_30px_rgba(0,242,255,0.3)] contact-btn-glow'
                                        }
                                    `}
                                >
                                    {/* Animated background sweep */}
                                    {status !== 'sending' && (
                                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                                    )}

                                    <span className="relative z-10 flex items-center gap-2">
                                        {status === 'sending' ? (
                                            <>
                                                <Loader2 size={20} className="animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={20} />
                                                Send Message
                                            </>
                                        )}
                                    </span>
                                </motion.button>

                                {/* Status Messages */}
                                <AnimatePresence>
                                    {status === 'success' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                                        >
                                            <CheckCircle size={20} />
                                            <span className="text-sm">
                                                Message sent successfully! I'll get back to you soon.
                                            </span>
                                        </motion.div>
                                    )}

                                    {status === 'error' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400"
                                        >
                                            <AlertCircle size={20} />
                                            <span className="text-sm">
                                                {errorMessage || 'Something went wrong. Please try again.'}
                                            </span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
