"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github } from "lucide-react";
import projects, { type Project } from "@/data/projects";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../ui/dialog";

const colors = {
  "AI & NLP": "#c4a4ff",
  "ML & Data": "#60dcff",
  "Full Stack": "#ffb678",
  Backend: "#62efbc",
  Mobile: "#ff829c",
};

const categories = ["All", ...Object.keys(colors)];
const featuredCount = 6;

export function ProjectGallery({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const collapsed = compact && filter === "All" && !expanded;
  const visible = collapsed ? filtered.slice(0, featuredCount) : filtered;

  useEffect(() => {
    if (compact) ScrollTrigger.refresh();
  }, [compact, filter, expanded]);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map(category => (
          <button
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className="rounded-full border border-foreground/20 bg-background px-4 py-2 text-sm hover:underline aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      {collapsed && (
        <button
          className="mx-auto mt-8 block rounded-full bg-foreground px-6 py-3 text-background hover:underline"
          onClick={() => setExpanded(true)}
        >
          Show all {projects.length} projects
        </button>
      )}
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const color = colors[project.category];
  return (
    <Dialog>
      <DialogTrigger className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 text-left text-white transition hover:border-white/50">
        <span className="relative grid aspect-[2/1] w-full place-items-center overflow-hidden">
          {Icon ? (
            <span className="grid h-full w-full place-items-center" style={{
              color,
              backgroundImage: `radial-gradient(ellipse at center, ${color}40, transparent 72%), repeating-radial-gradient(ellipse at 50% 100%, ${color}20 0 1px, transparent 2px 15px)`,
            }}>
              <Icon aria-hidden size={76} strokeWidth={1.25} className="transition-transform group-hover:scale-110" />
            </span>
          ) : (
            <Image src={project.src} alt="" fill className="object-cover object-top transition-transform group-hover:scale-105" />
          )}
        </span>
        <span className="w-full p-5">
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color }}>{project.category}</span>
          <span className="mt-2 flex justify-between gap-2 text-xl font-semibold">
            {project.title}<ArrowUpRight aria-hidden className="shrink-0" />
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-zinc-300">{project.summary}</span>
        </span>
      </DialogTrigger>
      <DialogContent data-lenis-prevent className="max-h-[85dvh] max-w-3xl overflow-y-auto bg-zinc-950 text-zinc-100">
        <DialogTitle className="pr-6 text-2xl">{project.title}</DialogTitle>
        <DialogDescription className="text-zinc-300">{project.summary}</DialogDescription>
        <ul className="flex flex-wrap gap-2">
          {project.skills.map(skill => (
            <li key={skill} className="rounded-full bg-white/10 px-3 py-1 text-sm">{skill}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4 text-sm">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline">
            <Github size={16} /> View source
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline">
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <div className="leading-relaxed text-zinc-300">{project.content}</div>
      </DialogContent>
    </Dialog>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 pointer-events-auto bg-slate-100 dark:bg-background">
      <div className="mx-auto max-w-7xl px-4 py-24">
        <h2 className="mb-10 text-center text-4xl font-bold md:text-7xl">Projects</h2>
        <ProjectGallery compact />
      </div>
    </section>
  );
}
