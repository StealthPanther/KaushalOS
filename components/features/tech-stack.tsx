"use client";

import React, { useEffect, useRef } from "react";
import { Section } from "@/components/ui/section";
import { H2, Lead } from "@/components/ui/typography";
import { techStack } from "@/data/portfolio";
import Matter from "matter-js";
import { FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGithub, FaFigma } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql, SiMongodb, SiRedis, SiVercel, SiJest, SiExpress, SiPrisma, SiGit } from 'react-icons/si';

const getSkillIcon = (skill: string) => {
  switch (skill.toLowerCase()) {
    case 'react': return <FaReact className="w-8 h-8 text-primary" />;
    case 'next.js': return <SiNextdotjs className="w-8 h-8 text-primary" />;
    case 'typescript': return <SiTypescript className="w-8 h-8 text-primary" />;
    case 'tailwind css': return <SiTailwindcss className="w-8 h-8 text-primary" />;
    case 'node.js': return <FaNodeJs className="w-8 h-8 text-primary" />;
    case 'express': return <SiExpress className="w-8 h-8 text-primary" />;
    case 'python': return <FaPython className="w-8 h-8 text-primary" />;
    case 'postgresql': return <SiPostgresql className="w-8 h-8 text-primary" />;
    case 'mongodb': return <SiMongodb className="w-8 h-8 text-primary" />;
    case 'redis': return <SiRedis className="w-8 h-8 text-primary" />;
    case 'prisma': return <SiPrisma className="w-8 h-8 text-primary" />;
    case 'docker': return <FaDocker className="w-8 h-8 text-primary" />;
    case 'aws': return <FaAws className="w-8 h-8 text-primary" />;
    case 'git': return <SiGit className="w-8 h-8 text-primary" />;
    case 'vercel': return <SiVercel className="w-8 h-8 text-primary" />;
    case 'figma': return <FaFigma className="w-8 h-8 text-primary" />;
    case 'jest': return <SiJest className="w-8 h-8 text-primary" />;
    case 'github': return <FaGithub className="w-8 h-8 text-primary" />;
    default: return <span className="text-xs font-bold text-primary uppercase tracking-wider">{skill.slice(0, 4)}</span>;
  }
};

export function TechStack() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const labelsRef = useRef<HTMLDivElement[]>([]);
  
  // Flatten all skills into one array
  const allSkills = React.useMemo(() => {
    return techStack.flatMap(category => category.skills);
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return;
    
    // Matter.js setup
    const Engine = Matter.Engine,
          Render = Matter.Render,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite,
          Mouse = Matter.Mouse,
          MouseConstraint = Matter.MouseConstraint;

    const engine = Engine.create();
    engineRef.current = engine;
    
    const width = sceneRef.current.clientWidth || window.innerWidth;
    const height = 600; // Fixed height for playground

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width,
        height,
        wireframes: false,
        background: 'transparent'
      }
    });

    // Create boundaries
    const ground = Bodies.rectangle(width / 2, height + 30, width, 60, { isStatic: true, render: { visible: false } });
    const leftWall = Bodies.rectangle(-30, height / 2, 60, height, { isStatic: true, render: { visible: false } });
    const rightWall = Bodies.rectangle(width + 30, height / 2, 60, height, { isStatic: true, render: { visible: false } });
    const ceiling = Bodies.rectangle(width / 2, -30, width, 60, { isStatic: true, render: { visible: false } });

    Composite.add(engine.world, [ground, leftWall, rightWall, ceiling]);

    // Create skill balls
    const bodies: Matter.Body[] = [];
    allSkills.forEach((skill) => {
      const radius = 40 + (skill.length * 2); // Dynamic radius based on text length
      const x = Math.random() * (width - radius * 2) + radius;
      const y = (Math.random() * 200) + radius; // Start inside the box
      
      const body = Bodies.circle(x, y, radius, {
        restitution: 0.8, // Bounciness
        friction: 0.1,
        frictionAir: 0.01,
        render: { visible: false } // We render HTML over it
      });
      
      bodies.push(body);
      Composite.add(engine.world, body);
    });

    // Add mouse interaction
    const mouse = Mouse.create(render.canvas);
    
    // BUG FIX: Prevent Matter.js from capturing scroll events
    render.canvas.removeEventListener('mousewheel', (mouse as any).mousewheel);
    render.canvas.removeEventListener('DOMMouseScroll', (mouse as any).mousewheel);
    // Matter.js also binds to 'wheel' in modern versions
    render.canvas.removeEventListener('wheel', (mouse as any).mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    
    Composite.add(engine.world, mouseConstraint);
    render.mouse = mouse; // Keep mouse in sync with render

    // Sync physics bodies with DOM elements directly (High Performance)
    Matter.Events.on(engine, 'afterUpdate', () => {
      bodies.forEach((body, i) => {
        const el = labelsRef.current[i];
        if (el) {
          // translate by center
          el.style.transform = `translate(${body.position.x - el.offsetWidth / 2}px, ${body.position.y - el.offsetHeight / 2}px) rotate(${body.angle}rad)`;
        }
      });
    });

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Handle resize
    const handleResize = () => {
      if (!sceneRef.current) return;
      const newWidth = sceneRef.current.clientWidth;
      render.canvas.width = newWidth;
      render.options.width = newWidth;
      Matter.Body.setPosition(ground, { x: newWidth / 2, y: height + 30 });
      Matter.Body.setPosition(rightWall, { x: newWidth + 30, y: height / 2 });
      Matter.Body.setPosition(ceiling, { x: newWidth / 2, y: -30 });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      if (render.canvas) {
        render.canvas.remove();
      }
      render.canvas = null as unknown as HTMLCanvasElement;
      render.context = null as unknown as CanvasRenderingContext2D;
      render.textures = {};
    };
  }, [allSkills]);

  return (
    <Section id="tech-stack" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        <div className="text-center space-y-4">
          <H2 className="border-none pb-0 justify-center">Engineering Arsenal</H2>
          <Lead className="mx-auto max-w-2xl">
            Grab, drag, and throw the skills around. A physics-based representation of my toolkit.
          </Lead>
        </div>

        {/* Physics Canvas Container */}
        <div 
          ref={sceneRef} 
          className="relative w-full h-[600px] rounded-3xl border border-primary/20 bg-primary/5 shadow-inner overflow-hidden cursor-grab active:cursor-grabbing"
        >
          {/* HTML Overlay for Text & Icons */}
          {allSkills.map((skill, i) => {
            const radius = 40 + (skill.length * 2);
            return (
              <div
                key={skill}
                ref={(el) => {
                  if (el) labelsRef.current[i] = el;
                }}
                className="absolute top-0 left-0 flex flex-col gap-1 items-center justify-center select-none pointer-events-none z-10"
                style={{
                  width: radius * 2,
                  height: radius * 2,
                  background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.05), rgba(216, 195, 165, 0.1) 40%, rgba(10, 10, 10, 0.95) 100%)',
                  boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.9), inset 5px 5px 15px rgba(229, 204, 175, 0.1), 0 10px 20px rgba(0,0,0,0.8)',
                  border: '1px solid rgba(216, 195, 165, 0.2)',
                  borderRadius: '50%',
                  backdropFilter: 'blur(8px)',
                  willChange: 'transform'
                }}
              >
                {getSkillIcon(skill)}
                <span className="text-[10px] font-medium text-white/80 tracking-wide text-center leading-tight max-w-[80%]">
                  {skill}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
