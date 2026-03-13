"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, FolderOpen, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/content";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Projects() {
    return (
        <section id="projects" className="section-padding bg-secondary/30">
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
                        <FolderOpen className="w-4 h-4" />
                        <span>Portfolio</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A selection of projects showcasing my full-stack development experience
                    </p>
                </motion.div>

                {/* Projects grid - Bento style */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={staggerItem}
                            className={index === 0 ? "md:col-span-2" : ""}
                        >
                            <motion.div
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="h-full overflow-hidden hover:shadow-xl transition-all hover:border-primary/30 group">
                                    {/* Project image placeholder with gradient overlay */}
                                    <div className={`relative bg-gradient-to-br from-primary/5 via-blue-400/5 to-primary/10 ${index === 0 ? "h-48" : "h-36"
                                        } flex items-center justify-center overflow-hidden`}>
                                        {/* Animated background pattern */}
                                        <div className="absolute inset-0 opacity-30">
                                            <div className="absolute top-4 left-4 w-20 h-20 bg-primary/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                                            <div className="absolute bottom-4 right-4 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                                        </div>

                                        <div className="relative z-10 text-center">
                                            <div className="text-5xl md:text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                                                {project.title.charAt(0)}
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Project Preview</p>
                                        </div>
                                    </div>

                                    <CardContent className="p-6 space-y-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                                {project.title}
                                            </h3>
                                        </div>

                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {project.description}
                                        </p>

                                        {/* Key Features */}
                                        <div className="space-y-2">
                                            <p className="text-xs font-medium text-foreground/70 uppercase tracking-wide">Key Features</p>
                                            <ul className="space-y-1.5">
                                                {project.keyFeatures.slice(0, index === 0 ? 5 : 3).map((feature, featureIndex) => (
                                                    <li
                                                        key={featureIndex}
                                                        className="flex items-start gap-2 text-sm text-muted-foreground"
                                                    >
                                                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                                {project.keyFeatures.length > (index === 0 ? 5 : 3) && (
                                                    <li className="text-xs text-muted-foreground/70 pl-6">
                                                        +{project.keyFeatures.length - (index === 0 ? 5 : 3)} more features
                                                    </li>
                                                )}
                                            </ul>
                                        </div>

                                        {/* Tech stack badges */}
                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {project.techStack.map((tech) => (
                                                <Badge
                                                    key={tech}
                                                    variant="outline"
                                                    className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>

                                        {/* Links */}
                                        <div className="flex gap-3 pt-2">
                                            {project.githubUrl && project.githubUrl !== "#" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    asChild
                                                    className="text-muted-foreground hover:text-foreground"
                                                >
                                                    <a
                                                        href={project.githubUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Github className="w-4 h-4 mr-2" />
                                                        Code
                                                    </a>
                                                </Button>
                                            )}
                                            {project.liveUrl && project.liveUrl !== "#" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    asChild
                                                    className="text-muted-foreground hover:text-foreground"
                                                >
                                                    <a
                                                        href={project.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <ExternalLink className="w-4 h-4 mr-2" />
                                                        Live Demo
                                                    </a>
                                                </Button>
                                            )}
                                            {(!project.githubUrl || project.githubUrl === "#") && (!project.liveUrl || project.liveUrl === "#") && (
                                                <span className="text-xs text-muted-foreground italic">
                                                    Private project
                                                </span>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
