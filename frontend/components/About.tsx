"use client";

import { motion } from "framer-motion";
import { User, MapPin, Code2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
    faReact, faNodeJs, faPython, faDocker, faGitAlt, faLinux, faGolang, faJs, faCss3, faPhp, faWordpress, faGoogle, faAws
} from "@fortawesome/free-brands-svg-icons";
import {
    faDatabase, faLeaf, faBolt, faN, faPlug, faProjectDiagram, faInfinity, faServer, faCloud, faCode, faChartBar, faMobileScreen
} from "@fortawesome/free-solid-svg-icons";
import { personalInfo, skillCategories } from "@/data/content";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import type { IconName, IconPrefix } from "@fortawesome/fontawesome-svg-core";

// Add icons to library
library.add(
    faReact, faNodeJs, faPython, faDocker, faGitAlt, faLinux, faGolang, faJs, faCss3, faPhp, faWordpress, faGoogle, faAws,
    faDatabase, faLeaf, faBolt, faN, faPlug, faProjectDiagram, faInfinity, faServer, faCloud, faCode, faChartBar, faMobileScreen
);

export default function About() {
    return (
        <section id="about" className="section-padding">
            <div className="container-custom">
                {/* Top section - About Me with photo */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 gap-12 items-center mb-16"
                >
                    {/* Profile Image */}
                    <motion.div variants={fadeInUp} className="order-2 md:order-1">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-400/20 rounded-2xl"
                                animate={{ rotate: [3, 6, 3] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-tr from-blue-400/10 to-primary/10 rounded-2xl"
                                animate={{ rotate: [-3, -6, -3] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <div className="relative w-full h-full bg-muted rounded-2xl flex items-center justify-center overflow-hidden border-2 border-border">
                                <div className="text-center">
                                    <User className="w-20 h-20 text-muted-foreground mx-auto mb-2" />
                                    <p className="text-xs text-muted-foreground">Your Photo</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* About Content */}
                    <motion.div variants={fadeInUp} className="order-1 md:order-2">
                        <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3">
                            <Code2 className="w-4 h-4" />
                            <span>About Me</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            Passionate about building
                            <span className="text-gradient"> data-driven</span> systems
                        </h2>

                        <p className="text-muted-foreground leading-relaxed mb-6">
                            {personalInfo.bio}
                        </p>

                        {/* Location */}
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-8">
                            <MapPin className="w-4 h-4" />
                            <span>Indonesia</span>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3">
                            {personalInfo.stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    className="text-center p-4 bg-secondary/50 rounded-xl border border-border hover:border-primary/30 transition-all"
                                >
                                    <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Skills Section - Below About */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h3
                        variants={fadeInUp}
                        className="text-xl font-semibold text-foreground mb-8 text-center"
                    >
                        Tech Stack
                    </motion.h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        {Object.entries(skillCategories).map(([key, category]) => (
                            <motion.div
                                key={key}
                                variants={staggerItem}
                            >
                                {/* Category Title */}
                                <h4 className="text-sm font-medium text-muted-foreground mb-3">
                                    {category.title}
                                </h4>

                                {/* Skill Badges */}
                                <div className="flex flex-wrap gap-2">
                                    {category.items.map((skill) => (
                                        <motion.div
                                            key={skill.name}
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            className="group"
                                        >
                                            <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 hover:bg-primary/10 border border-border hover:border-primary/30 rounded-full transition-all cursor-default">
                                                <FontAwesomeIcon
                                                    icon={[skill.icon[0] as IconPrefix, skill.icon[1] as IconName]}
                                                    className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors"
                                                />
                                                <span className="text-sm text-foreground">
                                                    {skill.name}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
