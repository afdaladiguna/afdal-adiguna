"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/content";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Experience() {
    return (
        <section id="experience" className="section-padding">
            <div className="container-custom">
                {/* Section header */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-12"
                >
                    <div className="flex items-center justify-center gap-2 text-primary text-sm font-medium mb-2">
                        <Briefcase className="w-4 h-4" />
                        <span>Career</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Work <span className="text-gradient">Experience</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        My professional journey in software development
                    </p>
                </motion.div>

                {/* Timeline */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative max-w-3xl mx-auto"
                >
                    {/* Timeline line */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-border" />

                    {experiences.map((exp) => (
                        <motion.div
                            key={exp.id}
                            variants={staggerItem}
                            className="relative pl-12 md:pl-20 pb-12 last:pb-0"
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-2 md:left-6 top-1 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-md" />

                            {/* Content card */}
                            <motion.div
                                whileHover={{ scale: 1.01 }}
                                className="bg-background p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                            >
                                {/* Header */}
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">
                                            {exp.position}
                                        </h3>
                                        <p className="text-primary font-medium text-sm">
                                            {exp.company}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1 text-muted-foreground text-sm sm:shrink-0">
                                        <Calendar className="w-4 h-4" />
                                        <span>{exp.duration}</span>
                                    </div>
                                </div>

                                {/* Company Description - Greyed out */}
                                <div className="flex items-start gap-2 mb-4 p-3 bg-muted/50 rounded-lg">
                                    <Building2 className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                                    <p className="text-xs text-muted-foreground italic leading-relaxed">
                                        {exp.companyDescription}
                                    </p>
                                </div>

                                {/* Responsibilities as bullet points */}
                                <div className="mb-4">
                                    <p className="text-xs font-medium text-foreground/70 uppercase tracking-wide mb-2">
                                        Responsibilities
                                    </p>
                                    <ul className="space-y-2">
                                        {exp.responsibilities.map((responsibility, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-2 text-sm text-muted-foreground"
                                            >
                                                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                <span>{responsibility}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Tech stack */}
                                <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                                    {exp.techStack.map((tech) => (
                                        <Badge
                                            key={tech}
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
