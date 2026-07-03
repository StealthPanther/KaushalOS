"use client";
import * as React from "react";
import { Section } from "@/components/ui/section";
import { H2, Lead } from "@/components/ui/typography";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/portfolio";
import { Projects3D } from "@/components/ui/projects-3d";

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <Section id="projects" className="py-24 bg-background relative z-10 overflow-hidden">
      <Projects3D />
      <div className="space-y-16 max-w-6xl mx-auto" ref={containerRef}>
        <div className="space-y-4 text-center">
          <H2 className="border-none pb-0 justify-center">Featured Works</H2>
          <Lead className="mx-auto max-w-2xl">
            A selection of my best projects, highlighting robust architecture and seamless user experiences.
          </Lead>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProjectShowcase({ project, index }: { project: typeof projects[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.3 1"]
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const xProgress = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? 100 : -100, 0]);

  const isEven = index % 2 === 0;

  return (
    <motion.div 
      ref={ref}
      style={{ opacity: opacityProgress, scale: scaleProgress }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}
    >
      {/* Project Image/Visuals */}
      <motion.div 
        style={{ x: xProgress }}
        className="w-full lg:w-3/5"
      >
        <div className="relative group rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-muted/20 aspect-video">
          <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none" />
          
          {project.title === "AI Career Navigator" ? (
            <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
              {/* Abstract skill nodes */}
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M20,80 L50,20 L80,50 L50,80 Z" stroke="currentColor" className="text-primary" strokeWidth="0.5" fill="none"/>
                  <circle cx="20" cy="80" r="2" className="fill-primary"/>
                  <circle cx="50" cy="20" r="2" className="fill-primary"/>
                  <circle cx="80" cy="50" r="2" className="fill-primary"/>
                  <circle cx="50" cy="80" r="2" className="fill-primary"/>
                </svg>
              </div>
              {/* Mock dashboard card */}
              <div className="w-4/5 h-3/5 bg-slate-900/80 backdrop-blur border border-slate-800 rounded-xl shadow-2xl flex flex-col p-4 gap-3 z-10">
                <div className="w-full h-8 bg-slate-800/80 rounded-lg flex items-center px-3 border border-slate-700/50">
                  <div className="w-4 h-4 rounded-full bg-primary/50 mr-2"/>
                  <div className="w-24 h-2 bg-slate-700 rounded"/>
                </div>
                <div className="flex-1 flex gap-3">
                  <div className="w-1/3 h-full bg-slate-800/50 rounded-lg border border-slate-700/30"/>
                  <div className="flex-1 h-full bg-slate-800/50 rounded-lg border border-slate-700/30 flex flex-col justify-end p-3 gap-2">
                    <div className="w-full h-2 bg-slate-700 rounded"/>
                    <div className="w-3/4 h-2 bg-slate-700 rounded"/>
                    <div className="w-5/6 h-2 bg-slate-700 rounded"/>
                  </div>
                </div>
              </div>
            </div>
          ) : project.title === "PLUGchat" ? (
            <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-slate-950 to-slate-950" />
              
              <div className="w-3/4 h-3/4 bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10">
                <div className="h-12 border-b border-slate-800 bg-slate-900/50 flex items-center px-4">
                  <div className="w-6 h-6 rounded-full bg-primary/50 mr-3"/>
                  <div className="w-20 h-3 bg-slate-700 rounded"/>
                </div>
                <div className="flex-1 p-4 flex flex-col gap-3 justify-end">
                  <div className="w-3/4 h-10 bg-slate-800 rounded-2xl rounded-tl-sm self-start border border-slate-700/50"/>
                  <div className="w-2/3 h-10 bg-primary/20 rounded-2xl rounded-tr-sm self-end border border-primary/30"/>
                  <div className="w-1/2 h-10 bg-slate-800 rounded-2xl rounded-tl-sm self-start border border-slate-700/50"/>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Fallback pattern if no image */}
              <div className="w-full h-full bg-gradient-mesh opacity-50 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <h3 className="text-4xl font-black text-white/30 tracking-widest uppercase rotate-[-5deg] group-hover:scale-110 transition-transform duration-500">
                  {project.title}
                </h3>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Project Details */}
      <div className="w-full lg:w-2/5 space-y-6">
        <h3 className="text-3xl font-display font-bold">{project.title}</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech: string) => (
            <span key={tech} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex gap-4 pt-4">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(225,29,72,0.4)]">
              View Source
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
