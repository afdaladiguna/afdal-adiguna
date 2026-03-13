"use client";

import { motion } from "framer-motion";
import { GraduationCap, User, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { education, organizations } from "@/data/content";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Education() {
    return (
        <section id="education" className="section-padding bg-secondary/30">
            <div className="container-custom">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Section Header */}
                    <motion.div variants={fadeInUp} className="text-center mb-12">
                        <div className="flex items-center justify-center gap-2 text-primary text-sm font-medium mb-3">
                            <GraduationCap className="w-4 h-4" />
                            <span>Background</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                            Education &
                            <span className="text-gradient"> Organization</span>
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Left Column: Education */}
                        <motion.div variants={fadeInUp}>
                            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-primary" />
                                Education
                            </h3>
                            <div className="space-y-6">
                                {education.map((edu) => (
                                    <motion.div
                                        key={edu.id}
                                        variants={staggerItem}
                                        whileHover={{ scale: 1.02 }}
                                        className="p-6 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                                    >
                                        <h4 className="text-lg font-semibold text-foreground mb-1">
                                            {edu.degree}
                                        </h4>
                                        <p className="text-primary font-medium mb-2">
                                            {edu.institution}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                {edu.location}
                                            </span>
                                            <span>•</span>
                                            <span>{edu.duration}</span>
                                            {edu.gpa && (
                                                <>
                                                    <span>•</span>
                                                    <Badge variant="secondary" className="text-xs">
                                                        GPA: {edu.gpa}
                                                    </Badge>
                                                </>
                                            )}
                                        </div>
                                        {edu.description && (
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {edu.description}
                                            </p>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Column: Organization */}
                        <motion.div variants={fadeInUp}>
                            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                                <User className="w-5 h-5 text-primary" />
                                Organizational Experience
                            </h3>
                            <div className="space-y-6">
                                {organizations.map((org) => (
                                    <motion.div
                                        key={org.id}
                                        variants={staggerItem}
                                        whileHover={{ scale: 1.02 }}
                                        className="p-6 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                                    >
                                        <h4 className="text-lg font-semibold text-foreground mb-1">
                                            {org.role}
                                        </h4>
                                        <p className="text-primary font-medium mb-2">
                                            {org.organization}
                                        </p>
                                        <div className="text-sm text-muted-foreground mb-3">
                                            {org.duration}
                                        </div>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                            {org.description.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}
