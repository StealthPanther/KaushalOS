"use client";

import * as React from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Section } from "@/components/ui/section";
import { H2, Lead } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { personalInfo } from "@/data/portfolio";

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
      // In a real app, you would handle errors and reset form
    }, 1500);
  };

  return (
    <Section id="contact">
      <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-primary tracking-widest font-semibold uppercase text-sm">
              Get in Touch
            </h3>
            <H2 className="border-none pb-0">Let&apos;s Build Something.</H2>
            <Lead>
              Whether you have a question, a project opportunity, or just want to say hi, 
              I&apos;ll try my best to get back to you!
            </Lead>
          </div>
          
          <div className="space-y-4 pt-4">
            <div className="flex flex-col space-y-1">
              <span className="text-sm text-muted-foreground font-medium">Email</span>
              <a href={`mailto:${personalInfo.email}`} className="text-lg font-medium hover:text-primary transition-colors">
                {personalInfo.email}
              </a>
            </div>
            <div className="flex flex-col space-y-1">
              <span className="text-sm text-muted-foreground font-medium">Location</span>
              <span className="text-lg font-medium">{personalInfo.location}</span>
            </div>
          </div>
        </div>

        <Card variant="elevated" className="bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
                <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-display font-semibold">Message Sent!</h4>
                <p className="text-muted-foreground">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <Button variant="outline" onClick={() => setStatus("idle")} className="mt-4">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    disabled={status === "loading"}
                    className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Your Name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={status === "loading"}
                    className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="hello@example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    disabled={status === "loading"}
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    placeholder="Hello Kaushal, I&apos;d like to discuss..."
                  />
                </div>

                {status === "error" && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Failed to send message. Please try again later.
                  </div>
                )}
                
                <Button type="submit" className="w-full" isLoading={status === "loading"}>
                  <Send className="w-4 h-4 mr-2" /> Send Message
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
