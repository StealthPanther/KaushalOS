"use client";

import * as React from "react";
import { Section } from "@/components/ui/section";
import { H2, Lead } from "@/components/ui/typography";
import { experience, certifications } from "@/data/portfolio";
import { Award, Trophy } from "lucide-react";

export function Highlights() {
  const achievement = experience[0];
  const cert = certifications[0];

  return (
    <Section id="highlights" className="relative py-24">
      {/* Background glow */}
      <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4" />
      
      <div className="space-y-16 max-w-5xl mx-auto relative z-10">
        <div className="space-y-4 text-center">
          <h3 className="text-primary tracking-widest font-semibold uppercase text-sm">
            Milestones
          </h3>
          <H2 className="border-none pb-0 justify-center">Achievements & Certifications</H2>
          <Lead className="mx-auto max-w-2xl">
            Key highlights from my journey in software engineering.
          </Lead>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Achievement Card */}
          {achievement && (
            <div className="group relative rounded-3xl p-px bg-gradient-to-b from-primary/30 to-transparent overflow-hidden">
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              <div className="relative h-full bg-slate-950/80 backdrop-blur-sm rounded-[calc(1.5rem-1px)] p-8 flex flex-col justify-between overflow-hidden">
                <div className="absolute -right-6 -top-6 text-primary/10 group-hover:text-primary/20 transition-colors duration-500 transform group-hover:scale-110">
                  <Trophy size={120} />
                </div>
                
                <div className="relative z-10 space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]">
                    <Trophy className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-foreground mb-2">{achievement.title}</h3>
                    <p className="text-primary font-medium">{achievement.company} • {achievement.period}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {achievement.description[0]}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Certification Card */}
          {cert && (
            <div className="group relative rounded-3xl p-px bg-gradient-to-b from-blue-500/30 to-transparent overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              <div className="relative h-full bg-slate-950/80 backdrop-blur-sm rounded-[calc(1.5rem-1px)] p-8 flex flex-col justify-between overflow-hidden">
                <div className="absolute -right-6 -top-6 text-blue-500/10 group-hover:text-blue-500/20 transition-colors duration-500 transform group-hover:scale-110">
                  <Award size={120} />
                </div>
                
                <div className="relative z-10 space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    <Award className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-foreground mb-2">{cert.title}</h3>
                    <p className="text-blue-400 font-medium">{cert.issuer} • {cert.date}</p>
                  </div>
                  <a 
                    href={cert.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-foreground hover:text-blue-400 transition-colors"
                  >
                    View Credential &rarr;
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
