"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { H1, H2, Large, Muted } from "@/components/ui/Typography";
import { ArrowRight, Calendar, Linkedin, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center w-full">
      {/* Hero */}
      <section className="relative flex flex-col items-center text-center py-32 px-6 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background blur-3xl" />
          <H1 className="text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500 mb-6">
            AI-Powered LinkedIn Automation
          </H1>
          <Large className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Generate, schedule, and publish LinkedIn posts — automatically.
            Built for creators, startups, and agencies who want to grow smarter.
          </Large>

          <div className="flex justify-center gap-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="rounded-full px-8 font-semibold shadow-lg"
              >
                Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Login
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="w-full py-28 bg-muted/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-primary mb-4" />}
            title="AI Writing Assistant"
            description="Transform your ideas into scroll-stopping LinkedIn posts in seconds."
          />
          <FeatureCard
            icon={<Calendar className="w-8 h-8 text-primary mb-4" />}
            title="Smart Scheduler"
            description="Drag, drop, and plan your entire week — we’ll handle the posting."
          />
          <FeatureCard
            icon={<Linkedin className="w-8 h-8 text-primary mb-4" />}
            title="Auto Publishing"
            description="Your posts go live automatically while you focus on your business."
          />
        </div>
      </section>

      {/* Preview */}
      <section className="w-full py-28 px-6 text-center max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <H2 className="text-3xl md:text-4xl font-bold mb-6">
            A clean, powerful dashboard
          </H2>
          <Muted className="mb-10">
            Manage AI content, track scheduled posts, and preview LinkedIn
            updates — all in one elegant interface.
          </Muted>

          <Card className="max-w-5xl w-full mx-auto border-none bg-background/70 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden">
            <CardContent className="p-6 md:p-10">
              <img
                src="/preview-dashboard.png"
                alt="Dashboard preview"
                className="rounded-xl border object-cover shadow-lg"
              />
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/30 to-blue-400/20 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <H2 className="text-4xl font-bold mb-4">
            Ready to grow your LinkedIn presence?
          </H2>
          <Large className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Start for free — no credit card required. Build your personal brand
            effortlessly with AI.
          </Large>
          <Link href="/signup">
            <Button
              size="lg"
              className="rounded-full px-8 font-semibold shadow-lg"
            >
              Start Free Today
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} SocmedApp. All rights reserved.
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Card className="p-8 bg-background/60 backdrop-blur-md border border-border/50 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 rounded-2xl">
        <CardContent className="flex flex-col items-center text-center">
          {icon}
          <H2 className="text-xl font-semibold mb-2">{title}</H2>
          <Muted>{description}</Muted>
        </CardContent>
      </Card>
    </motion.div>
  );
}
