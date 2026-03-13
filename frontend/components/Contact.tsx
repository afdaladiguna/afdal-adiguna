"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { personalInfo } from "@/data/content";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            // Formspree endpoint - replace YOUR_FORM_ID with actual Formspree form ID
            const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json",
                },
            });

            if (response.ok) {
                setIsSubmitted(true);
                form.reset();
            }
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section-padding bg-secondary/30">
            <div className="container-custom">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Section header */}
                    <motion.div variants={fadeInUp} className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                            Get In Touch
                        </h2>
                        <div className="w-16 h-1 bg-primary rounded mx-auto mb-4" />
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Have a project in mind or want to discuss opportunities?
                            I&apos;d love to hear from you.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div variants={fadeInUp}>
                            {isSubmitted ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-background rounded-2xl border border-border">
                                    <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                                    <h3 className="text-xl font-semibold text-foreground mb-2">
                                        Message Sent!
                                    </h3>
                                    <p className="text-muted-foreground">
                                        Thank you for reaching out. I&apos;ll get back to you soon.
                                    </p>
                                    <Button
                                        variant="outline"
                                        className="mt-6"
                                        onClick={() => setIsSubmitted(false)}
                                    >
                                        Send Another Message
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <Input
                                            name="name"
                                            placeholder="Your Name"
                                            required
                                            disabled={isSubmitting}
                                            className="bg-background"
                                        />
                                    </div>
                                    <div>
                                        <Input
                                            name="email"
                                            type="email"
                                            placeholder="Your Email"
                                            required
                                            disabled={isSubmitting}
                                            className="bg-background"
                                        />
                                    </div>
                                    <div>
                                        <Textarea
                                            name="message"
                                            placeholder="Your Message"
                                            rows={5}
                                            required
                                            disabled={isSubmitting}
                                            className="bg-background resize-none"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4 mr-2" />
                                                Send Message
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div variants={fadeInUp} className="space-y-6">
                            <div className="bg-background p-6 rounded-2xl border border-border">
                                <h3 className="text-lg font-semibold text-foreground mb-4">
                                    Let&apos;s Connect
                                </h3>
                                <p className="text-muted-foreground text-sm mb-6">
                                    Feel free to reach out through any of these channels.
                                    I&apos;m always open to discussing new projects and opportunities.
                                </p>

                                <div className="space-y-4">
                                    <a
                                        href={`mailto:${personalInfo.email}`}
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm">{personalInfo.email}</span>
                                    </a>

                                    <a
                                        href={personalInfo.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Github className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm">github.com/afdaladiguna</span>
                                    </a>

                                    <a
                                        href={personalInfo.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                                    >
                                        <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Linkedin className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm">linkedin.com/in/afdaladiguna</span>
                                    </a>
                                </div>
                            </div>

                            {/* Quick response note */}
                            <div className="bg-primary/5 p-4 rounded-xl border border-primary/20">
                                <p className="text-sm text-muted-foreground">
                                    💡 <strong className="text-foreground">Quick Response:</strong>{" "}
                                    I typically respond within 24-48 hours during weekdays.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
