"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ChevronRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";
import { Hero3D } from "@/components/ui/hero-3d";
import { RevealText } from "@/components/ui/reveal-text";

export function Hero() {
  return (
    <Section id="hero" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
      <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)]">
        
        {/* Left Column - Content */}
        <div className="space-y-8 relative z-10 pt-20 lg:pt-0">
          
          {/* Status Badge */}
          <RevealText delay={2.8}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>
          </RevealText>
          
          {/* Hero Headings */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
              <RevealText delay={2.9}>
                Hi, I&apos;m <span className="text-gradient font-display">{personalInfo.name.split(" ")[0]}</span>.
              </RevealText>
              <br />
              <RevealText delay={3.0}>
                I am a Software
              </RevealText>
              <br />
              <RevealText delay={3.1}>
                Engineer.
              </RevealText>
            </h1>
            <div className="text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed font-light">
              <RevealText delay={3.2}>
                Building scalable, beautiful, and accessible web experiences that blend logic with art.
              </RevealText>
            </div>
          </div>

          {/* Action Buttons */}
          <RevealText delay={3.4}>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button size="lg" asChild className="h-14 px-8 text-base shadow-[0_0_20px_rgba(216,195,165,0.3)]">
                <a href="#projects">
                  View My Work <ChevronRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 px-8 text-base">
                <a href={personalInfo.resume} download>
                  <FileText className="mr-2 h-5 w-5" /> Resume
                </a>
              </Button>
            </div>
          </RevealText>

          {/* Social Links */}
          <RevealText delay={3.6}>
            <div className="flex items-center gap-6 pt-4 text-muted-foreground">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors transform hover:scale-110">
                <FaGithub className="h-7 w-7" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors transform hover:scale-110">
                <FaLinkedin className="h-7 w-7" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={`mailto:${personalInfo.email}`} className="hover:text-primary transition-colors transform hover:scale-110">
                <Mail className="h-7 w-7" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </RevealText>
        </div>

        {/* Right Column - 3D Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 3.0 }}
          className="relative hidden lg:block perspective-1000"
        >
          {/* Decorative glowing backplate */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-xl blur-3xl opacity-10 animate-pulse"></div>
          
          <div className="relative lg:h-[600px] flex items-center justify-center w-full">
            <Hero3D />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
