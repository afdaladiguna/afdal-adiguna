"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/content";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
    const handleScrollTo = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, -20, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 5, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-blue-400/5 rounded-full blur-3xl"
                />
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="container-custom text-center relative z-10"
            >
                {/* Status badge */}
                <motion.div
                    variants={fadeInUp}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Available for new opportunities
                </motion.div>

                {/* Greeting */}
                <motion.p
                    variants={fadeInUp}
                    className="text-muted-foreground text-lg mb-4"
                >
                    Hello, I&apos;m
                </motion.p>

                {/* Name */}
                <motion.h1
                    variants={fadeInUp}
                    className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-4"
                >
                    {personalInfo.name}
                </motion.h1>

                {/* Role */}
                <motion.h2
                    variants={fadeInUp}
                    className="text-2xl sm:text-3xl md:text-4xl font-medium text-gradient mb-6"
                >
                    {personalInfo.role}
                </motion.h2>

                {/* Tagline */}
                <motion.p
                    variants={fadeInUp}
                    className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    {personalInfo.tagline}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                >
                    <Button
                        size="lg"
                        onClick={() => handleScrollTo("#projects")}
                        className="group w-full sm:w-auto"
                    >
                        View Projects
                        <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => handleScrollTo("#contact")}
                        className="w-full sm:w-auto"
                    >
                        Get in Touch
                    </Button>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    variants={fadeInUp}
                    className="flex items-center justify-center gap-4"
                >
                    {[
                        { href: personalInfo.github, icon: Github, label: "GitHub" },
                        { href: personalInfo.linkedin, icon: Linkedin, label: "LinkedIn" },
                        { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
                    ].map(({ href, icon: Icon, label }) => (
                        <motion.a
                            key={label}
                            href={href}
                            target={label !== "Email" ? "_blank" : undefined}
                            rel={label !== "Email" ? "noopener noreferrer" : undefined}
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
                            aria-label={label}
                        >
                            <Icon size={22} />
                        </motion.a>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.button
                    onClick={() => handleScrollTo("#about")}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-muted-foreground hover:text-foreground transition-colors p-2"
                    aria-label="Scroll to next section"
                >
                    <ChevronDown size={28} />
                </motion.button>
            </motion.div>
        </section>
    );
}
