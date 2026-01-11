import { Button } from "@/components/ui/button";
import AnimatedBackground from "@/components/AnimatedBackground";
import { profileData } from "@/lib/profile";
import { Mail, Github, Linkedin, ExternalLink, Code2, Brain, Zap, Twitter, FileText } from "lucide-react";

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
        <div className="max-w-5xl mx-auto w-full">
          {/* Main content grid - asymmetric layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-center">
            {/* Left side - Name and Title */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-2">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter glow-text">
                  {profileData.firstName}
                </h1>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#00d9ff] tracking-tighter">
                  {profileData.lastName}
                </h2>
              </div>

              {/* Title and Bio */}
              <div className="space-y-4">
                <p className="text-xl sm:text-2xl text-[#ff00ff] font-semibold">
                  {profileData.title}
                </p>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  {profileData.bio}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  className="bg-[#00d9ff] text-[#0a0a0a] hover:bg-[#00b8d4] font-bold px-6 py-2 rounded-sm transition-all duration-300 glow-cyan"
                  onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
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

            {/* Right side - Profile Photo */}
            <div className="hidden lg:flex justify-end">
              <div className="relative">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.photoAlt}
                  className="w-80 h-80 object-cover border-2 border-[#00d9ff] rounded-sm glow-cyan"
                />
                <div className="absolute inset-0 border-2 border-[#ff00ff] rounded-sm opacity-50 transform translate-x-2 translate-y-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent" />

      {/* Quick Contact Info */}
      <section className="relative z-10 py-12 px-4 sm:px-8 bg-[#1a1a1a]/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Email */}
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-[#00d9ff] flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a
                  href={`mailto:${profileData.contacts.email}`}
                  className="text-[#00d9ff] hover:text-[#00b8d4] transition-colors underline-animated"
                >
                  {profileData.contacts.email}
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-4">
              <Github className="w-6 h-6 text-[#ff00ff] flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">GitHub</p>
                <a
                  href={profileData.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ff00ff] hover:text-[#ff0080] transition-colors underline-animated"
                >
                  {profileData.contacts.github.split('/').pop()}
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-4">
              <Linkedin className="w-6 h-6 text-[#00d9ff] flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">LinkedIn</p>
                <a
                  href={profileData.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00d9ff] hover:text-[#00b8d4] transition-colors underline-animated"
                >
                  View Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent" />

      {/* Experience Section */}
      <section id="experience" className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#00d9ff]">
            Work Experience
          </h3>

          <div className="space-y-8">
            {profileData.experience.map((job, index) => (
              <div
                key={job.id}
                className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-8 hover:border-[#00d9ff] transition-all duration-300 group relative"
              >
                {/* Timeline indicator */}
                <div className="absolute -left-4 top-8 w-3 h-3 bg-[#00d9ff] rounded-full border-2 border-[#0a0a0a]" />
                {index < profileData.experience.length - 1 && (
                  <div className="absolute -left-2 top-16 w-0.5 h-24 bg-gradient-to-b from-[#00d9ff] to-transparent" />
                )}

                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold mb-1 group-hover:text-[#00d9ff] transition-colors">
                      {job.title}
                    </h4>
                    <p className="text-[#ff00ff] font-semibold mb-2">{job.company}</p>
                    <p className="text-sm text-muted-foreground mb-4">{job.duration}</p>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 ml-4">
                  {job.highlights.map((highlight, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-3">
                      <span className="text-[#00d9ff] mt-1">▸</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent" />

      {/* Skills Section */}
      <section className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#ff00ff]">
            Skills & Expertise
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Technical Skills */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#00d9ff] transition-all duration-300 glow-cyan">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-6 h-6 text-[#00d9ff]" />
                <h4 className="text-xl font-bold">Technical</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.technical.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono hover:bg-[#00d9ff] hover:text-[#0a0a0a] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Skills */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#ff00ff] transition-all duration-300 glow-magenta">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-[#ff00ff]" />
                <h4 className="text-xl font-bold">Engineering</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.engineering.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#2d2d2d] text-[#ff00ff] text-sm rounded-sm font-mono hover:bg-[#ff00ff] hover:text-[#0a0a0a] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Research Skills */}
            <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#00d9ff] transition-all duration-300 glow-cyan">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-[#00d9ff]" />
                <h4 className="text-xl font-bold">Research</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.research.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono hover:bg-[#00d9ff] hover:text-[#0a0a0a] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent" />

      {/* Education Section */}
      <section className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#00d9ff]">
            Education
          </h3>

          <div className="space-y-6">
            {profileData.education.map((edu) => (
              <div
                key={edu.id}
                className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-6 hover:border-[#ff00ff] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                    <p className="text-[#ff00ff] font-semibold mb-2">{edu.institution}</p>
                    <p className="text-muted-foreground">{edu.focus}</p>
                  </div>
                  <span className="text-[#00d9ff] font-mono text-sm whitespace-nowrap">{edu.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent" />

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold mb-12 text-[#ff00ff]">
            Featured Projects
          </h3>

          <div className="space-y-8">
            {profileData.projects.map((project) => (
              <div
                key={project.id}
                className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-8 hover:border-[#00d9ff] transition-all duration-300 group"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-2xl font-bold mb-2 group-hover:text-[#00d9ff] transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-[#00d9ff] flex-shrink-0 mt-1" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#2d2d2d] text-[#00d9ff] text-sm rounded-sm font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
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

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              className="bg-[#00d9ff] text-[#0a0a0a] hover:bg-[#00b8d4] font-bold px-8 py-3 rounded-sm transition-all duration-300 glow-cyan flex items-center gap-2"
              onClick={() => window.location.href = `mailto:${profileData.contacts.email}`}
            >
              <Mail className="w-5 h-5" />
              Email
            </Button>
            <Button
              variant="outline"
              className="border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-[#0a0a0a] font-bold px-8 py-3 rounded-sm transition-all duration-300 flex items-center gap-2"
              onClick={() => window.open(profileData.contacts.github, '_blank')}
            >
              <Github className="w-5 h-5" />
              GitHub
            </Button>
            <Button
              variant="outline"
              className="border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff] hover:text-[#0a0a0a] font-bold px-8 py-3 rounded-sm transition-all duration-300 flex items-center gap-2"
              onClick={() => window.open(profileData.contacts.linkedin, '_blank')}
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#2d2d2d] py-8 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto text-center text-muted-foreground text-sm">
          <p>
            © 2024 {profileData.firstName} {profileData.lastName}. Built with React, Tailwind CSS, and computational elegance.
          </p>
        </div>
      </footer>
    </div>
  );
}
