"use client";

import * as React from "react";
import { Section } from "@/components/ui/section";
import { H2, Text, Lead } from "@/components/ui/typography";
import { aboutMe } from "@/data/portfolio";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

// Magic 3D Tilt Card
function TiltCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className={`relative rounded-3xl bg-card/40 backdrop-blur-md border border-primary/20 p-8 shadow-2xl transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(216,195,165,0.15)] ${className}`}
    >
      <div style={{ transform: "translateZ(60px)" }}>{children}</div>
    </motion.div>
  );
}

// Spotlight Cursor Card
function SpotlightCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <div
      className={`relative group rounded-3xl border border-primary/30 bg-primary/5 overflow-hidden ${className}`}
      onMouseMove={(e) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
      }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(216,195,165,0.25), transparent 80%)`,
        }}
      />
      <div className="relative h-full p-8">{children}</div>
    </div>
  );
}

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <Section id="about" className="relative">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid lg:grid-cols-2 gap-16 items-center"
      >
        {/* Left Content */}
        <div className="space-y-8">
          <motion.div variants={itemVariants} className="space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-12 h-[1px] bg-primary"></span>
              <h3 className="text-primary tracking-widest font-semibold uppercase text-sm">About Me</h3>
            </div>
            <H2 className="border-none pb-0 text-5xl lg:text-6xl text-foreground font-display">{aboutMe.tagline}</H2>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Lead className="text-foreground/90">{aboutMe.intro}</Lead>
          </motion.div>
          <motion.div variants={itemVariants} className="space-y-4">
            {aboutMe.paragraphs.map((para, i) => (
              <Text key={i} className="text-muted-foreground text-lg leading-relaxed">{para}</Text>
            ))}
          </motion.div>
        </div>

        {/* Right Content - Interactive Bento Box */}
        <motion.div variants={itemVariants} className="grid gap-6 sm:grid-cols-2 perspective-[1000px]">
          
          <TiltCard>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
              </div>
              <h4 className="font-display font-semibold text-3xl">Education</h4>
              <div>
                <p className="text-sm text-primary font-medium">{aboutMe.education.degree}</p>
                <p className="text-xs text-muted-foreground mt-1">{aboutMe.education.year}</p>
              </div>
            </div>
          </TiltCard>
          
          <TiltCard>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-display font-semibold text-3xl">Focus</h4>
              <div>
                <p className="text-sm text-primary font-medium">{aboutMe.focus.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{aboutMe.focus.stack}</p>
              </div>
            </div>
          </TiltCard>
          
          <SpotlightCard className="sm:col-span-2">
            <h4 className="font-display font-semibold text-3xl mb-4 text-primary">My Goal</h4>
            <p className="text-lg leading-relaxed text-foreground/90">
              {aboutMe.goal}
            </p>
          </SpotlightCard>

        </motion.div>
      </motion.div>
    </Section>
  );
}
