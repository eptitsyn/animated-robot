import { Button } from "@/components/ui/button";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Mail, Github, Linkedin, ExternalLink, Code2, Brain, Zap } from "lucide-react";

/**
 * Home Page - AI Researcher & ML Engineer Portfolio
 * Design: Minimalist Computational Elegance
 * - Deep black background (#0a0a0a)
 * - Neon cyan (#00d9ff) and magenta (#ff00ff) accents
 * - Monospace typography (IBM Plex Mono)
 * - Animated particle network background
 * - Asymmetric layout with generous whitespace
 */

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated particle background */}
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-8">
        <div className="max-w-4xl mx-auto w-full">
          {/* Main content grid - asymmetric layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-center">
            {/* Left side - Name and Title */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-2">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter glow-text">
                  AI Researcher
                </h1>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#00d9ff] tracking-tighter">
                  & ML Engineer
                </h2>
              </div>

              {/* Subtitle with animated underline */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Exploring the intersection of deep learning, neural architectures, and practical machine learning systems. Passionate about building intelligent solutions that push the boundaries of what's possible.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  className="bg-[#00d9ff] text-[#0a0a0a] hover:bg-[#00b8d4] font-bold px-6 py-2 rounded-sm transition-all duration-300 glow-cyan"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  className="border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-[#0a0a0a] font-bold px-6 py-2 rounded-sm transition-all duration-300"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get in Touch
                </Button>
              </div>
            </div>

            {/* Right side - Code snippet visualization */}
            <div className="hidden lg:flex justify-end">
              <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 font-mono text-sm glow-cyan max-w-sm">
                <div className="space-y-2">
                  <div className="text-[#00d9ff]">{'>'} neural_network.py</div>
                  <div className="text-[#a8a8a8]">
                    <div>
                      <span className="text-[#ff00ff]">class</span>{' '}
                      <span className="text-[#00d9ff]">Researcher</span>:
                    </div>
                    <div className="ml-4">
                      <div>
                        <span className="text-[#ff00ff]">def</span>{' '}
                        <span className="text-[#00d9ff]">__init__</span>():
                      </div>
                      <div className="ml-4 text-[#ffb347]">
                        self.passion = <span className="text-[#00d9ff]">"AI/ML"</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-[#a8a8a8] mt-4">
                    <span className="text-[#00d9ff]">{'>'}</span> research()
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent" />

      {/* Expertise Section */}
      <section className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#00d9ff]">
            Core Expertise
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#00d9ff] transition-all duration-300 group glow-cyan">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-6 h-6 text-[#00d9ff]" />
                <h4 className="text-xl font-bold">Deep Learning</h4>
              </div>
              <p className="text-muted-foreground">
                Neural networks, transformers, and advanced architectures for solving complex problems.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#ff00ff] transition-all duration-300 group glow-magenta">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-[#ff00ff]" />
                <h4 className="text-xl font-bold">ML Engineering</h4>
              </div>
              <p className="text-muted-foreground">
                Production systems, optimization, and scalable machine learning infrastructure.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#00d9ff] transition-all duration-300 group glow-cyan">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-[#00d9ff]" />
                <h4 className="text-xl font-bold">Research</h4>
              </div>
              <p className="text-muted-foreground">
                Cutting-edge research, novel algorithms, and pushing the boundaries of AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent" />

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#ff00ff]">
            Featured Projects
          </h3>

          <div className="space-y-8">
            {/* Project 1 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-8 hover:border-[#00d9ff] transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl font-bold mb-2 group-hover:text-[#00d9ff] transition-colors">
                    Advanced Neural Architecture
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Developed a novel transformer-based architecture achieving state-of-the-art results on multiple benchmarks. Focused on efficiency and interpretability.
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-[#00d9ff] flex-shrink-0 mt-1" />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  PyTorch
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  Transformers
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#ff00ff] text-sm rounded-sm font-mono">
                  Research
                </span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-8 hover:border-[#ff00ff] transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl font-bold mb-2 group-hover:text-[#ff00ff] transition-colors">
                    Production ML Pipeline
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Built end-to-end machine learning infrastructure handling millions of predictions daily. Optimized for latency and reliability.
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-[#ff00ff] flex-shrink-0 mt-1" />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  Python
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  Kubernetes
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#ff00ff] text-sm rounded-sm font-mono">
                  Engineering
                </span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-8 hover:border-[#00d9ff] transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl font-bold mb-2 group-hover:text-[#00d9ff] transition-colors">
                    Interpretable AI Framework
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Open-source framework for building interpretable machine learning models. Enables researchers to understand model decisions.
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-[#00d9ff] flex-shrink-0 mt-1" />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  Open Source
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono">
                  Python
                </span>
                <span className="px-3 py-1 bg-[#2d2d2d] text-[#ff00ff] text-sm rounded-sm font-mono">
                  Interpretability
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent" />

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-[#00d9ff]">
            Let's Connect
          </h3>
          <p className="text-lg text-muted-foreground mb-12">
            Interested in collaboration, research partnerships, or just want to chat about AI and ML? Reach out!
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Button
              className="bg-[#00d9ff] text-[#0a0a0a] hover:bg-[#00b8d4] font-bold px-8 py-3 rounded-sm transition-all duration-300 glow-cyan flex items-center gap-2"
              onClick={() => window.location.href = 'mailto:your.email@example.com'}
            >
              <Mail className="w-5 h-5" />
              Email Me
            </Button>
            <Button
              variant="outline"
              className="border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-[#0a0a0a] font-bold px-8 py-3 rounded-sm transition-all duration-300 flex items-center gap-2"
              onClick={() => window.open('https://github.com', '_blank')}
            >
              <Github className="w-5 h-5" />
              GitHub
            </Button>
            <Button
              variant="outline"
              className="border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff] hover:text-[#0a0a0a] font-bold px-8 py-3 rounded-sm transition-all duration-300 flex items-center gap-2"
              onClick={() => window.open('https://linkedin.com', '_blank')}
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2d2d2d] py-8 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center text-muted-foreground text-sm">
          <p>
            © 2024 AI Researcher & ML Engineer. Built with React, Next.js, and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
